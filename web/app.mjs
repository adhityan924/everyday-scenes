import { COURSES } from "./courses.mjs";
import { answerHelp, HELP_TOPICS } from "./help.mjs";
import {
  askQuestion, confirmChoice, createLesson, getHint, nextRound, restartLesson, roundChoices, selectChoice, togglePause, visibleHint,
} from "./lesson.mjs";
import { lessonWithSetup, readPracticeSetup } from "./setup.mjs";
import { addLearner, demoLearnerNickname, MAX_LEARNER_NAME_LENGTH, readLearner, readLearners, readProgress, saveProgress } from "./progress.mjs";
import {
  bindPracticePal, canStartCourseCall, loadPracticeEmbed, observePracticeStart, practicePalContext, practicePalGreeting, practiceVideoFailureMessage,
} from "./tavus.mjs";
import { practiceCallLimitSeconds, practiceDeploymentId } from "./tavus-config.mjs";

const main = document.getElementById("main-content");
const page = document.getElementById("page-content");
const courseScreen = document.getElementById("course-screen");
const courseHeader = document.getElementById("course-header");
const courseActivity = document.getElementById("course-activity");
const video = document.getElementById("practice-video");
const videoStatus = document.getElementById("video-status");
const videoPlayer = document.getElementById("video-player");
const videoStageTimeout = 20000;
const defaultPreferences = { pictures: true, style: "warm" };
let preferences = defaultPreferences;
let lesson;
let activeLearner = null;
let storageWarning = false;
let startedPractice = false;
let moduleView = "ready";
let cardIndex = 0;
let guideReply = "";
let videoSession;
let videoNotice = "";

const html = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);

function announce(text) {
  document.getElementById("announcement").textContent = text;
}

function closeVideo() {
  if (!videoSession) return;
  const session = videoSession;
  videoSession = null;
  clearTimeout(session.timeout);
  session.listeners.abort();
  void session.bridge?.close().catch(() => {});
  // Removing the player immediately stops its local audio while the call ends.
  session.embed?.destroy?.();
  videoPlayer.replaceChildren();
  videoPlayer.hidden = true;
  video.hidden = true;
}

function leaveVideo(message = "") {
  if (!videoSession) return;
  const returnFocus = videoSession.returnFocus;
  closeVideo();
  videoNotice = message;
  render(returnFocus);
  announce(message);
}

async function openVideo(course) {
  if (!practiceDeploymentId || videoSession || (course && !canStartCourseCall(practiceDeploymentId, lesson, startedPractice))) return;
  const completed = Boolean(course && lesson.finished);
  const returnFocus = course ? "activity-title" : "page-title";
  const failed = (reason) => {
    if (videoSession !== session) return;
    if (reason === "ended") {
      const restart = course ? "Practice with Maya" : "Open practice with Maya";
      leaveVideo(`The call ended. Choose ${restart} to start a fresh call when one is available.`);
      return;
    }
    if (reason === "cancelled") {
      const nextStep = completed ? "Your written practice is complete." : "You can try again or choose written practice.";
      leaveVideo(`Video setup cancelled. ${nextStep}`);
      return;
    }
    leaveVideo(practiceVideoFailureMessage(reason === "unavailable" ? session.startFailure ?? reason : reason));
  };
  const session = { listeners: new AbortController(), timeout: setTimeout(failed, videoStageTimeout), returnFocus };
  videoSession = session;
  videoNotice = "";
  videoStatus.classList.remove("feedback");
  videoStatus.textContent = "Preparing video…";
  document.getElementById("video-time-limit").textContent =
    `Calls last up to ${practiceCallLimitSeconds / 60} minutes.`;
  document.getElementById("back-from-video").textContent = course ? (completed ? "Back to recap" : "Back to course") : "Back to home";
  document.getElementById("video-situation").textContent = course
    ? `${course.title}. You can ask Maya for a hint or more time.`
    : "Maya will ask which scene you want to practice. Pick one by speaking or ask to see the choices.";
  video.hidden = false;
  render("video-title");

  try {
    await loadPracticeEmbed();
    if (videoSession !== session) return;
    observePracticeStart(practiceDeploymentId, session.listeners.signal, (reason) => {
      session.startFailure = reason;
    });
    const embed = document.createElement("tavus-embed");
    session.embed = embed;
    embed.setAttribute("deployment-id", practiceDeploymentId);
    if (course) {
      embed.setAttribute("conversational-context", practicePalContext(course));
      embed.setAttribute("custom-greeting", practicePalGreeting(course, demoLearnerNickname(activeLearner)));
    }
    embed.setAttribute("camera-on-start", "off");
    embed.setAttribute("layout", "full-screen");
    embed.setAttribute("override-config", JSON.stringify({
      customization: { conversation: { closed_captions_on_by_default: true } },
    }));
    session.bridge = bindPracticePal(embed, failed, {
      onReady() {
        clearTimeout(session.timeout);
        videoStatus.textContent = "Start in the video player when you’re ready.";
        videoPlayer.hidden = false;
      },
      onStarting() {
        videoStatus.textContent = "Follow the microphone prompts in the video player.";
        navigator.permissions?.query({ name: "microphone" }).then((permission) => {
          if (videoSession !== session) return;
          const check = () => { if (permission.state === "denied") failed("microphone"); };
          permission.addEventListener("change", check, { signal: session.listeners.signal });
          check();
        }).catch(() => {});
      },
      onConnecting() {
        videoStatus.textContent = "Connecting to the video call…";
        session.timeout = setTimeout(failed, videoStageTimeout);
      },
      onJoined() {
        clearTimeout(session.timeout);
        videoStatus.textContent = "Waiting for Maya to join…";
        session.timeout = setTimeout(failed, videoStageTimeout);
      },
      onConnected() {
        clearTimeout(session.timeout);
        videoStatus.textContent = "";
      },
      onEndingSoon(text) {
        videoStatus.classList.add("feedback");
        videoStatus.textContent = text;
      },
    });
    videoPlayer.replaceChildren(embed);
  } catch {
    failed();
  }
}

function renderHome() {
  return `
    <section class="catalog" aria-labelledby="page-title">
      <header class="page-header welcome-header">
        <div class="welcome-copy">
          <h1 id="page-title" tabindex="-1">Practice everyday conversations</h1>
          <p>Try what to say when plans change, like ordering another drink when your first choice is sold out.</p>
        </div>
        <img src="./assets/cafe.webp" alt="" width="1200" height="800">
      </header>
      <div class="course-grid welcome-choices">
        <a class="course-card" href="#courses" aria-labelledby="welcome-practice" aria-describedby="welcome-practice-description">
          <div class="course-copy">
            <h2 id="welcome-practice">Start practicing</h2>
            <p id="welcome-practice-description">Pick a ready-made course and go at your own pace.</p>
          </div>
        </a>
        <a class="course-card" href="#help" aria-labelledby="welcome-setup" aria-describedby="welcome-setup-description">
          <div class="course-copy">
            <h2 id="welcome-setup">Set up for a learner</h2>
            <p id="welcome-setup-description">Parents and teachers can choose starting supports and view progress.</p>
          </div>
        </a>
      </div>
      ${videoNotice ? `<p class="feedback">${html(videoNotice)}</p>` : ""}
      ${practiceDeploymentId ? `
        <div class="actions spaced">
          <button class="button outline" type="button" data-action="open-maya" aria-describedby="open-maya-info">Open practice with Maya</button>
          <p class="small" id="open-maya-info">Choose a scene with Maya on a video call. Tavus uses your microphone. Use fictional details.</p>
        </div>` : ""}
    </section>`;
}

function renderCatalog() {
  return `
    <section class="catalog" aria-labelledby="page-title">
      <header class="page-header">
        <h1 id="page-title" tabindex="-1">Choose what to practice</h1>
        <p>Pick a situation. Take as much time as you need.</p>
      </header>
      <div class="course-grid">
        ${COURSES.map((course) => `
          <a class="course-card" href="#course/${html(course.id)}" aria-labelledby="title-${html(course.id)}" aria-describedby="description-${html(course.id)}">
            <img src="${html(course.image)}" alt="" width="1200" height="800">
            <div class="course-copy">
              <h2 id="title-${html(course.id)}">${html(course.title)}</h2>
              <p id="description-${html(course.id)}">${html(course.description)}</p>
            </div>
          </a>`).join("")}
      </div>
    </section>`;
}

function renderHelp() {
  return `
    <div class="page-header">
      <a class="back-link" href="#courses">← Back to courses</a>
      <h1 id="page-title" tabindex="-1">Parent and teacher help</h1>
      <p>Help a learner practice what to say when an everyday situation changes. Choose a course together and let the learner set the pace.</p>
    </div>
    <section class="support-intro" aria-labelledby="setup-intro-title">
      <div>
        <h2 id="setup-intro-title">Set up a practice session</h2>
        <p>Choose or add a demo learner to see progress and set up their next practice.</p>
        <div class="actions">
          <a class="button primary" href="#learners">Learner progress</a>
          <a class="text-link" href="#setup">Set up guest practice</a>
        </div>
      </div>
      <ol class="setup-overview">
        <li><strong>Choose a situation</strong><span>Pick an everyday conversation together.</span></li>
        <li><strong>Choose starting supports</strong><span>Decide whether to start with pictures and a hint.</span></li>
        <li><strong>Hand it to the learner</strong><span>Open the course and let them decide when to start.</span></li>
      </ol>
    </section>
    <div class="lesson-layout help-layout">
      <section class="panel guide" aria-labelledby="guide-heading">
        <h2 id="guide-heading" tabindex="-1">Ask the guide</h2>
        <p>Choose a topic or ask a short question about Everyday Scenes.</p>
        <div class="topics" aria-label="Guide topics">
          ${HELP_TOPICS.map(({ id, label }) => `<button type="button" class="topic" id="topic-${html(id)}" data-topic="${html(id)}">${html(label)}</button>`).join("")}
        </div>
        <form id="guide-form">
          <label for="guide-question">Your question</label>
          <div class="question-row">
            <input type="text" name="question" id="guide-question" maxlength="200" required pattern=".*\\S.*" autocomplete="off" placeholder="How can I offer a hint?" aria-describedby="guide-privacy">
            <button class="button primary" type="submit">Ask</button>
          </div>
          <p class="small" id="guide-privacy">Leave out personal and sensitive details.</p>
        </form>
        ${guideReply ? `<div class="guide-reply" id="guide-reply" tabindex="-1"><h3>Guide response</h3><p>${html(guideReply)}</p></div>` : ""}
      </section>
      <aside class="panel support">
        <h2>What the guide knows</h2>
        <p>The guide answers from Everyday Scenes’s written instructions. It can explain the courses, supports, privacy, and current limits.</p>
        <p>Ask the learner how they want help. For advice about a specific learner, speak with their teacher or a supporter they choose.</p>
        <details class="screen-guide">
          <summary>See the setup screen</summary>
          <img src="./assets/setup-walkthrough.jpg" width="1280" height="1396" loading="lazy" alt="Set up practice shows course choices, practice levels and a preview of the optional answer pictures.">
        </details>
      </aside>
    </div>`;
}

function renderProgress(learner) {
  if (!learner) return `
    <div class="page-header">
      <a class="back-link" href="#help">Parent and teacher help</a>
      <h1 id="page-title" tabindex="-1">Learner progress</h1>
      <p>Choose a demo learner. Progress is saved on this browser.</p>
      <div class="actions"><a class="button primary" href="#learners/add">Add learner</a></div>
    </div>
    <ul class="learner-list">
      ${readLearners().map(({ id, name }) => `<li><a class="panel learner-card" href="#learners/${id}"><strong>${html(name)}</strong><span>View progress</span></a></li>`).join("")}
    </ul>`;

  const progress = readProgress(learner.id);
  const finished = progress?.filter(({ course, completed }) => completed === course.rounds.length).length;
  return `
    <div class="page-header">
      <a class="back-link" href="#learners">All learners</a>
      <h1 id="page-title" tabindex="-1">${html(learner.name)}’s progress</h1>
      <p>${progress ? `${finished} of ${COURSES.length} courses finished on this browser` : "Progress is unavailable on this browser. You can still practice."}</p>
      <div class="actions"><a class="button primary" href="#setup/${learner.id}">Set up practice for ${html(learner.name)}</a></div>
    </div>
    ${progress ? `<ul class="learner-list courses-progress">
      ${progress.map(({ course, completed }) => `<li class="panel progress-row">
        <h2>${html(course.title)}</h2>
        <p>${completed ? `${completed} of ${course.rounds.length} rounds finished` : "No rounds yet"}</p>
      </li>`).join("")}
    </ul>` : ""}`;
}

function renderAddLearner() {
  return `
    <div class="narrow-page">
      <div class="page-header">
        <a class="back-link" href="#learners">All learners</a>
        <h1 id="page-title" tabindex="-1">Add a demo learner</h1>
        <p>The nickname and progress are saved on this browser.</p>
      </div>
      <form class="panel" id="add-learner-form">
        <label for="learner-nickname">Fictional nickname</label>
        <p class="small" id="learner-nickname-help">Make up a nickname, such as Noor. Use up to ${MAX_LEARNER_NAME_LENGTH} characters.</p>
        <div class="question-row">
          <input type="text" name="nickname" id="learner-nickname" maxlength="${MAX_LEARNER_NAME_LENGTH}" autocomplete="off" required aria-describedby="learner-nickname-help">
          <button class="button primary" type="submit">Add learner</button>
        </div>
        <p class="feedback" id="add-learner-error" role="alert" hidden></p>
      </form>
    </div>`;
}

function renderChoiceArt(symbol) {
  return `<span class="choice-art ${html(symbol)}" aria-hidden="true"><span></span></span>`;
}

function renderSetup(learner) {
  const currentLesson = activeLearner === (learner?.id ?? null) ? lesson : null;
  const settings = currentLesson ? preferences : defaultPreferences;
  const level = currentLesson?.level ?? "guided";
  const back = learner ? `#learners/${learner.id}` : "#help";
  const progressNote = learner ? "Finished rounds are saved on this browser when storage is available." : "Guest practice isn’t saved.";
  return `
    <div class="page-header">
      <a class="back-link" href="${back}">${learner ? `Back to ${html(learner.name)}’s progress` : "Parent and teacher help"}</a>
      <h1 id="page-title" tabindex="-1">${learner ? `Set up practice for ${html(learner.name)}` : "Set up guest practice"}</h1>
      <p>Choose the course and supports together. ${progressNote}</p>
    </div>
    <div class="lesson-layout setup-layout">
      <form id="setup-form" class="panel setup-panel" data-learner="${learner?.id ?? ""}">
        <details class="setup-explainer">
          <summary>How practice works</summary>
          <p>The learner tries a familiar conversation, such as ordering a drink. In round two, something changes and they try the same skill again. They can ask for a hint or take a break in either round.</p>
        </details>
        <fieldset>
          <legend>1. Choose a situation</legend>
          <div class="setup-choices">
            ${COURSES.map(({ id, title, image, description }) => `
              <label class="setup-choice">
                <img src="${html(image)}" alt="" width="1200" height="800">
                <span class="setup-choice-copy">
                  <input type="radio" name="setup-course" value="${html(id)}" required ${currentLesson?.course.id === id ? "checked" : ""}>
                  <span><strong>${html(title)}</strong><span>${html(description)}</span></span>
                </span>
              </label>`).join("")}
          </div>
        </fieldset>
        <fieldset>
          <legend>2. Choose starting supports</legend>
          <div class="setup-choices">
            <label class="setup-choice-copy support-choice">
              <input type="radio" name="setup-level" value="guided" ${level === "guided" ? "checked" : ""}>
              <span><strong>Guided</strong><span>Show the first hint when practice starts.</span></span>
            </label>
            <label class="setup-choice-copy support-choice">
              <input type="radio" name="setup-level" value="independent" ${level === "independent" ? "checked" : ""}>
              <span><strong>Try on my own</strong><span>Offer hints when the learner asks.</span></span>
            </label>
          </div>
          <label class="check-row setup-picture"><input type="checkbox" name="setup-pictures" aria-describedby="picture-help" ${settings.pictures ? "checked" : ""}> Show pictures with choices</label>
          <p class="small" id="picture-help">Pictures appear next to the answer choices in each round.</p>
          <div class="picture-example" aria-hidden="true">${renderChoiceArt("tea")}<span>Example choice<br><strong>Tea</strong></span></div>
        </fieldset>
        <details class="setup-audio">
          <summary>Wording</summary>
          <label for="companion-style">Wording</label>
          <select name="setup-style" id="companion-style">
            <option value="warm" ${settings.style === "warm" ? "selected" : ""}>Warm and conversational</option>
            <option value="concise" ${settings.style === "concise" ? "selected" : ""}>Direct and concise</option>
          </select>
        </details>
        <div class="actions setup-actions">
          <button class="button primary" type="submit">Open course <span aria-hidden="true">→</span></button>
          <a class="text-link" href="${back}">Cancel</a>
        </div>
        ${currentLesson ? '<p class="small setup-note">Opening a different course starts a fresh lesson.</p>' : ""}
        <p class="feedback" id="setup-error" role="alert" hidden>Choose a course and a practice level.</p>
      </form>
      <aside class="panel support setup-handoff">
        <h2>Let the learner take over</h2>
        <p>Open the course and give them the device. They decide when to start, take a break, or ask for help.</p>
        <p>Give them time to answer. If they ask for help, read the prompt together or offer one hint.</p>
        <details>
          <summary>Help with setup</summary>
          <p>Guided practice shows a hint at the start. In Try on my own, the learner can ask for one. Pick the option the learner prefers.</p>
        </details>
      </aside>
    </div>`;
}

function renderCourseHeader(course) {
  return `
    <div class="page-header">
      <a class="back-link" href="#courses">All courses</a>
      <h1 id="page-title" tabindex="-1">${html(course.title)}</h1>
      <p>${html(course.goal)}</p>
    </div>`;
}

function renderPreparation() {
  const notes = lesson.course.notes;
  const learner = readLearner(activeLearner);
  const offerMaya = canStartCourseCall(practiceDeploymentId, lesson, startedPractice);
  return `
    <h2 id="activity-title" tabindex="-1">Get ready</h2>
    <p class="small">${learner ? `Practicing as ${html(learner.name)}` : "Guest practice"}</p>
    <p>${offerMaya ? "Read a tip or choose how to practice." : "Read a tip or go straight to practice."}</p>
    <div class="note-card">
      <p class="eyebrow">Tip ${cardIndex + 1} of ${notes.length}</p>
      <p class="spoken">${html(notes[cardIndex])}</p>
    </div>
    <div class="actions spaced">
      <button class="button outline" type="button" data-action="previous-tip" id="previous-tip" ${cardIndex === 0 ? "disabled" : ""}>Previous tip</button>
      ${cardIndex < notes.length - 1 ? `<button class="button outline" type="button" data-action="next-tip" id="next-tip">Next tip</button>` : ""}
    </div>
    ${videoNotice ? `<p class="feedback">${html(videoNotice)}</p>` : ""}
    <div class="actions transition">
      <button class="button primary" id="start-roleplay" type="button" data-action="practice">${startedPractice ? "Back to practice" : "Start written practice"}</button>
      ${offerMaya ? '<button class="button outline" type="button" data-action="video" aria-describedby="video-privacy">Practice with Maya</button>' : ""}
    </div>
    ${offerMaya ? '<p class="small video-privacy" id="video-privacy">Tavus uses your microphone during video practice. Use fictional details.</p>' : ""}`;
}

function renderRound() {
  const { course, round, selected, confirmed, paused, feedback, askedQuestion, hintIndex } = lesson;
  const scene = course.rounds[round];
  const opening = preferences.style === "warm" && round === 0 ? `Hi there! ${scene.opening}` : scene.opening;
  const hint = visibleHint(lesson);
  const hintLabel = hintIndex >= scene.hints.length ? "Repeat hint" : hint ? "Another hint" : "Get a hint";
  const choiceInstructions = !selected && !paused ? "Choose an answer, then select Confirm choice." : "";
  return `
    <div class="round-header">
      <div>
        <h2 id="activity-title" tabindex="-1">Round ${round + 1} of ${course.rounds.length}</h2>
        <div class="round-track" aria-hidden="true">${course.rounds.map((_, index) => `<span class="${index <= round ? "reached" : ""}"></span>`).join("")}</div>
      </div>
      <button class="button outline" type="button" id="see-tips" data-action="prepare">See tips</button>
    </div>
    <div class="roleplay-line">
      <span class="avatar" aria-hidden="true">${html(course.role[0])}</span>
      <div><strong>${html(course.role)}</strong><p>${html(opening)}</p></div>
    </div>
    <div class="actions roleplay-controls">
      <button type="button" class="button ${paused ? "primary" : "outline"}" data-action="pause" id="pause">${paused ? "Resume" : "Pause"} practice</button>
    </div>
    ${paused ? '<p class="feedback"><strong>Practice paused.</strong> Select Resume practice when you’re ready. Your place is kept. You can ask someone you trust for help.</p>' : ""}
    ${confirmed ? "" : askedQuestion ? `
      <div class="question-exchange">
        <div class="asked-line"><strong>You asked</strong><p>${html(course.question)}</p></div>
        <div class="roleplay-line" id="roleplay-reply" role="group" aria-labelledby="reply-speaker" aria-describedby="reply-text" tabindex="-1">
          <div>
            <strong id="reply-speaker">${html(course.role)} replies</strong><p id="reply-text">${html(scene.reply)}</p>
          </div>
        </div>
      </div>` : `
      <div class="question-exchange">
        <button class="button outline ask-phrase" type="button" data-action="ask" ${paused ? "disabled" : ""}>
          <span>Ask a question (optional)</span><span>${html(course.question)}</span>
        </button>
      </div>`}
    ${confirmed ? "" : `
    <fieldset class="choices" ${paused ? "disabled" : ""} ${choiceInstructions ? 'aria-describedby="choice-instructions"' : ""}>
      <legend>Choose your response</legend>
      ${choiceInstructions ? `<p class="small choice-instructions" id="choice-instructions">${html(choiceInstructions)}</p>` : ""}
      <div class="choice-grid">
        ${roundChoices(lesson).map((choice) => `
          <label class="choice">
            <input type="radio" name="choice" id="choice-${html(choice.id)}" value="${html(choice.id)}" ${selected === choice.id ? "checked" : ""}>
            ${preferences.pictures ? renderChoiceArt(choice.symbol) : ""}
            <span>${html(choice.label)}</span>
          </label>`).join("")}
      </div>
    </fieldset>`}
    ${(confirmed || !paused) && (feedback || hint) ? `<p class="feedback ${confirmed ? "confirmed" : ""}" id="round-feedback">${html(feedback || hint)}</p>` : ""}
    ${confirmed ? `<p><strong>Try saying this (optional)</strong><br>“${html(lesson.practicePhrase)}”</p>` : ""}
    <div class="actions spaced">
      ${confirmed
        ? `<button class="button primary" type="button" id="continue-round" data-action="advance" ${paused ? "disabled" : ""}>${round + 1 < course.rounds.length ? `Go to round ${round + 2}` : "See recap"}</button>`
        : `<button class="button primary" type="button" id="confirm" data-action="confirm" ${paused || !selected ? "disabled" : ""}>Confirm choice</button>
           <button class="button outline" type="button" id="hint" data-action="hint" ${paused ? "disabled" : ""}>${hintLabel}</button>`}
    </div>`;
}

function renderRecap() {
  const learner = readLearner(activeLearner);
  const offerMaya = canStartCourseCall(practiceDeploymentId, lesson, startedPractice);
  return `
    <h2 id="activity-title" tabindex="-1">You finished the practice</h2>
    <div class="note-card recap">
      <h3>What you practiced</h3><p>${html(lesson.course.recap)}</p>
      <h3>A question to try next time</h3><p class="spoken">${html(lesson.course.question)}</p>
    </div>
    ${videoNotice ? `<p class="feedback">${html(videoNotice)}</p>` : ""}
    ${offerMaya ? '<p class="small" id="video-privacy">Try this scene out loud with Maya. Tavus uses your microphone. Use fictional details.</p>' : ""}
    <div class="actions spaced">
      ${offerMaya ? '<button class="button primary" type="button" data-action="video" aria-describedby="video-privacy">Practice with Maya</button>' : ""}
      <button class="button ${offerMaya ? "outline" : "primary"}" type="button" data-action="restart" id="restart">Practice again</button>
      <a class="button outline" href="#courses">All courses</a>
      ${learner ? `<a class="text-link" href="#learners/${learner.id}">View ${html(learner.name)}’s progress</a>` : ""}
    </div>`;
}

function render(focusId) {
  if (videoSession) {
    page.hidden = true;
    courseScreen.hidden = true;
    document.getElementById(focusId)?.focus();
    return;
  }
  const route = location.hash.slice(1);
  const home = route === "" || route === "home";
  const [path, slug] = route.split("/");
  const learner = readLearner(slug);
  const course = COURSES.find(({ id }) => route === `course/${id}` || (learner && route === `practice/${learner.id}/${id}`));
  const learningAs = path === "practice" ? learner?.id : null;
  const setup = route === "setup" || (learner && route === `setup/${learner.id}`);
  const progress = route === "learners" || (learner && route === `learners/${learner.id}`);
  const add = route === "learners/add";
  const help = route === "help" || route === "help/guide";
  const supporter = setup || progress || add || help;
  const needsSetup = course && learningAs && (lesson?.course !== course || activeLearner !== learningAs);
  const showCourse = Boolean(course && !needsSetup);
  if (course && !needsSetup && (lesson?.course !== course || activeLearner !== learningAs)) {
    lesson = createLesson(course);
    activeLearner = learningAs;
    preferences = defaultPreferences;
    storageWarning = false;
    startedPractice = false;
    moduleView = "ready";
    cardIndex = 0;
  }
  page.hidden = showCourse;
  courseScreen.hidden = !showCourse;
  if (showCourse) {
    page.replaceChildren();
    courseHeader.innerHTML = renderCourseHeader(course);
    const content = moduleView === "ready" ? renderPreparation() : lesson.finished ? renderRecap() : renderRound();
    courseActivity.innerHTML = content + (storageWarning ? '<p class="feedback" role="status">This browser couldn’t save your progress. You can keep practicing.</p>' : "");
  } else {
    courseHeader.replaceChildren();
    courseActivity.replaceChildren();
    if (setup) page.innerHTML = renderSetup(learner);
    else if (progress) page.innerHTML = `<div class="narrow-page">${renderProgress(learner)}</div>`;
    else if (add) page.innerHTML = renderAddLearner();
    else if (help) page.innerHTML = renderHelp();
    else if (needsSetup) page.innerHTML = `
    <div class="narrow-page page-header">
      <h1 id="page-title" tabindex="-1">Set up ${html(learner.name)}’s practice</h1>
      <p>Open this course from setup to save finished rounds for ${html(learner.name)}.</p>
      <div class="actions">
        <a class="button primary" href="#setup/${learner.id}">Go to setup</a>
        <a class="text-link" href="#course/${course.id}">Practice as a guest</a>
      </div>
    </div>`;
    else page.innerHTML = home ? renderHome() : renderCatalog();
  }
  const activeNav = document.getElementById(supporter ? "help-nav" : "courses-nav");
  if (home) activeNav.removeAttribute("aria-current");
  else activeNav.setAttribute("aria-current", "page");
  document.getElementById(supporter ? "courses-nav" : "help-nav").removeAttribute("aria-current");
  if (focusId) document.getElementById(focusId)?.focus();
}

function runCourseAction(action, buttonId) {
  announce("");
  let focusId = buttonId;
  switch (action) {
    case "video":
      void openVideo(lesson.course);
      return;
    case "open-maya":
      void openVideo();
      return;
    case "back-from-video":
      leaveVideo();
      return;
    case "prepare":
      moduleView = "ready";
      focusId = "activity-title";
      break;
    case "practice":
      startedPractice = true;
      moduleView = "activity";
      videoNotice = "";
      focusId = "activity-title";
      break;
    case "previous-tip":
      cardIndex -= 1;
      focusId = cardIndex === 0 ? "next-tip" : buttonId;
      announce(lesson.course.notes[cardIndex]);
      break;
    case "next-tip":
      cardIndex += 1;
      focusId = cardIndex === lesson.course.notes.length - 1 ? "start-roleplay" : buttonId;
      announce(lesson.course.notes[cardIndex]);
      break;
    case "pause":
      lesson = togglePause(lesson);
      announce(lesson.paused ? "Practice paused." : "Practice resumed.");
      break;
    case "ask":
      lesson = askQuestion(lesson);
      focusId = "roleplay-reply";
      break;
    case "hint":
      // Guided learners already see the first hint before they ask for help.
      if (lesson.level === "guided" && lesson.hintIndex === 0) lesson = getHint(lesson);
      lesson = getHint(lesson);
      announce(lesson.feedback);
      break;
    case "confirm":
      lesson = confirmChoice(lesson);
      if (lesson.confirmed) {
        focusId = "continue-round";
        storageWarning = activeLearner ? !saveProgress(activeLearner, lesson) : false;
      }
      announce(lesson.feedback);
      break;
    case "advance":
      lesson = nextRound(lesson);
      focusId = "activity-title";
      break;
    case "restart":
      lesson = restartLesson(lesson);
      startedPractice = false;
      videoNotice = "";
      cardIndex = 0;
      moduleView = "ready";
      focusId = "activity-title";
      break;
  }
  render(focusId);
}

main.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.topic) {
    guideReply = HELP_TOPICS.find(({ id }) => id === button.dataset.topic)?.answer ?? "";
    render("guide-reply");
  } else if (button.dataset.action) {
    runCourseAction(button.dataset.action, button.id);
  }
});

main.addEventListener("change", ({ target }) => {
  if (target.name !== "choice") return;
  lesson = selectChoice(lesson, target.value);
  announce("");
  render(target.id);
});

main.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.target);
  if (event.target.id === "guide-form") {
    if (!form.get("question")?.trim()) return;
    guideReply = answerHelp(form.get("question"));
    render("guide-reply");
  } else if (event.target.id === "add-learner-form") {
    const { learner, error } = addLearner(form.get("nickname"));
    if (learner) {
      location.hash = `learners/${learner.id}`;
    } else {
      const message = document.getElementById("add-learner-error");
      message.hidden = false;
      message.textContent = error;
    }
  } else if (event.target.id === "setup-form") {
    const setup = readPracticeSetup(form);
    const learnerId = event.target.dataset.learner || null;
    if (!setup || (learnerId && !readLearner(learnerId))) {
      document.getElementById("setup-error").hidden = false;
      return;
    }
    const sameLearner = activeLearner === learnerId;
    if (!sameLearner || lesson?.course !== setup.course || lesson.finished) {
      moduleView = "ready";
      cardIndex = 0;
      startedPractice = false;
      storageWarning = false;
    }
    lesson = lessonWithSetup(sameLearner ? lesson : null, setup);
    activeLearner = learnerId;
    preferences = {
      pictures: setup.pictures,
      style: form.get("setup-style") === "concise" ? "concise" : "warm",
    };
    location.hash = learnerId ? `practice/${learnerId}/${setup.course.id}` : `course/${setup.course.id}`;
  }
});

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView({ block: "start" });
});

window.addEventListener("hashchange", () => {
  closeVideo();
  videoNotice = "";
  announce("");
  window.scrollTo(0, 0);
  const focusId = location.hash === "#help/guide" ? "guide-heading" : "page-title";
  render(focusId);
});
window.addEventListener("pagehide", closeVideo);
window.addEventListener("pageshow", ({ persisted }) => { if (persisted) render(); });
render();
