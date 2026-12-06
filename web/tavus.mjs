import { practiceCallLimitSeconds } from './tavus-config.mjs';

const MICROPHONE_FAILURES = new Set([
  'MICROPHONE_BLOCKED_BY_PAGE',
  'NotAllowedError',
  'NotFoundError',
  'NotReadableError',
]);

const startFailureReasons = new Map([
  ['capacity_limit', 'busy'],
  ['rate_limited', 'busy'],
  ['deployment_limit', 'limit'],
  ['origin_forbidden', 'configuration'],
  ['deployment_not_found', 'configuration'],
]);

const videoFailureMessages = {
  credits: 'Maya is unavailable because the Tavus credits have run out.',
  billing: 'Maya is unavailable because Tavus reported a billing issue.',
  limit: 'Tavus has reached a call limit.',
  busy: 'Maya is busy right now. Please try again in a moment.',
  configuration: 'Maya is unavailable on this page.',
  microphone: 'Maya needs access to your microphone. Check the Chrome microphone settings and try again.',
  connection: 'Maya couldn’t connect. Check your connection and try again.',
  unavailable: 'Maya is unavailable right now. Please try again later.',
};

const callWarningDelay = (practiceCallLimitSeconds - 30) * 1000;
const callEndingNotice = 'This call will end soon. You can practice again another time.';

let scriptLoad;

export function loadPracticeEmbed() {
  if (customElements.get('tavus-embed')) return Promise.resolve();
  scriptLoad ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@tavus/embed@0.27.0/dist/index.iife.js';
    script.integrity = 'sha256-UF8cleCrMMD6IWG74m1PT99suLkdWG2JItznphnPPh8=';
    script.crossOrigin = 'anonymous';
    function failed() {
      script.remove();
      scriptLoad = undefined;
      reject(new Error('Tavus Embed did not load'));
    }
    script.addEventListener('error', failed, { once: true });
    script.addEventListener('load', () => {
      if (customElements.get('tavus-embed')) resolve();
      else failed();
    }, { once: true });
    document.head.append(script);
  });
  return scriptLoad;
}

export function canStartCourseCall(deploymentId, lesson, startedWrittenPractice) {
  return Boolean(deploymentId && lesson?.course.roleplay && (!startedWrittenPractice || lesson.finished));
}

export function practicePalContext(course) {
  return `${course.title}. The learner chose the ${course.roleplay.scene} scene. You play the ${course.role.toLowerCase()}. Use the scenario in Knowledge for the starting plan, what changed, and the available choices. Continue from the welcome.`;
}

export function practicePalGreeting(course, nickname) {
  const hello = nickname ? `Hi, ${nickname}.` : 'Hi.';
  return `${hello} I’m Maya, your Everyday Scenes AI practice partner. ${course.roleplay.greeting}`;
}

export function practiceVideoFailureMessage(reason) {
  return `${videoFailureMessages[reason] ?? videoFailureMessages.unavailable} Written practice is still available.`;
}

function practiceStartFailure(status, body) {
  if (body?.code === 'billing') {
    const description = typeof body.error === 'string' ? body.error : body.message;
    const creditShortage = /\b(?:insufficient|not enough|out of)\s+(?:(?:Tavus|trial|conversation|CVI)\s+)*(?:credits|minutes)\b|\b(?:credits|minutes)\s+(?:have run out|are exhausted)\b/i;
    return typeof description === 'string' && creditShortage.test(description) ? 'credits' : 'billing';
  }
  if (startFailureReasons.has(body?.code)) return startFailureReasons.get(body.code);
  return [409, 423, 429].includes(status) ? 'busy' : 'unavailable';
}

export function observePracticeStart(deploymentId, signal, onFailure) {
  const startUrl = `https://tavusapi.com/v2/deployments/${encodeURIComponent(deploymentId)}/start`;
  const originalFetch = globalThis.fetch;

  // The Embed's unavailable event omits the provider's reason.
  async function observeFetch(input, options) {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input?.url;
    const method = options?.method ?? input?.method;
    if (signal.aborted || url !== startUrl || method?.toUpperCase() !== 'POST') {
      return originalFetch.call(globalThis, input, options);
    }
    onFailure(undefined);
    let response;
    try {
      response = await originalFetch.call(globalThis, input, options);
    } catch (error) {
      if (!signal.aborted && error?.name !== 'AbortError') onFailure('connection');
      throw error;
    }
    if (!response.ok && !signal.aborted) {
      const body = await response.clone().json().catch(() => null);
      if (!signal.aborted) onFailure(practiceStartFailure(response.status, body));
    }
    return response;
  }

  globalThis.fetch = observeFetch;
  signal.addEventListener('abort', () => {
    if (globalThis.fetch === observeFetch) globalThis.fetch = originalFetch;
  }, { once: true });
}

export function bindPracticePal(embed, onFallback, {
  onReady, onStarting, onConnecting, onJoined, onConnected, onEndingSoon,
} = {}) {
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let state = 'loading';
  let embedMode;
  let warningTimer;

  function stopListening() {
    state = 'closed';
    clearTimeout(warningTimer);
    listeners.abort();
  }

  async function close() {
    const wasInCall = ['starting', 'connecting', 'waiting-for-pal', 'connected'].includes(state);
    stopListening();
    if (wasInCall) await embed.endConversation();
  }

  async function fallback(reason = 'unavailable') {
    if (state === 'closed') return;
    const cleanup = close();
    onFallback(reason);
    await cleanup;
  }

  function starting() {
    if (state !== 'ready') return;
    state = 'starting';
    onStarting?.();
  }

  embed.addEventListener('tavus:ready', () => {
    if (state !== 'loading') return;
    state = 'ready';
    onReady?.();
  }, options);
  embed.addEventListener('tavus:state-change', ({ detail }) => {
    if (detail?.state === 'initializing' || detail?.state === 'connecting') starting();
    if (detail?.state === 'connecting' && state === 'starting') {
      state = 'connecting';
      onConnecting?.();
    }
  }, options);
  // The visitor can join before Maya starts speaking.
  embed.addEventListener('tavus:conversation-started', () => {
    if (!['ready', 'starting', 'connecting'].includes(state)) return;
    state = 'waiting-for-pal';
    onJoined?.();
    if (onEndingSoon) {
      warningTimer = setTimeout(() => {
        if (state !== 'connected') return;
        onEndingSoon(callEndingNotice);
        try {
          embed.sendMessage({ event_type: 'conversation.echo', properties: { text: callEndingNotice } });
        } catch {
          // The visible notice still works if the call drops before Maya can speak.
        }
      }, callWarningDelay);
    }
  }, options);
  embed.addEventListener('tavus:protocol-message', ({ detail }) => {
    if (state !== 'waiting-for-pal') return;
    const { event_type: event, properties } = detail ?? {};
    const palSpeech = ['conversation.started_speaking', 'conversation.utterance'].includes(event)
      && ['pal', 'replica'].includes(properties?.role);
    if (event !== 'conversation.replica_started_speaking' && !palSpeech) return;
    state = 'connected';
    onConnected?.();
  }, options);
  embed.addEventListener('tavus:conversation-ended', () => {
    const joined = state === 'waiting-for-pal' || state === 'connected';
    stopListening();
    onFallback(joined ? 'ended' : 'unavailable');
  }, options);
  embed.addEventListener('tavus:mode-change', ({ detail }) => {
    const mode = detail?.mode;
    const cancelledDeviceCheck = state === 'starting' && embedMode === 'haircheck' && mode === 'idle';
    embedMode = mode;
    if (mode === 'haircheck') starting();
    if (mode === 'unavailable') void fallback().catch(() => {});
    if (cancelledDeviceCheck) void fallback('cancelled').catch(() => {});
  }, options);
  embed.addEventListener('tavus:error', ({ detail }) => {
    if (MICROPHONE_FAILURES.has(detail?.code)) void fallback('microphone').catch(() => {});
    if (detail?.code === 'CONVERSATION_ERROR') void fallback().catch(() => {});
  }, options);

  return { close };
}
