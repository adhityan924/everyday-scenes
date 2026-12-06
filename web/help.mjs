import { COURSES } from './courses.mjs';

export const HELP_TOPICS = [
  {
    id: 'setup',
    label: 'How do I set up practice?',
    answer: 'To save practice, open Learner progress. Choose a demo learner or select Add learner, then open Set up practice. You can also set up guest practice. Choose an everyday situation together, then choose Guided or Try on my own and whether to show pictures. Select Open course and let the learner decide when to start.',
  },
  {
    id: 'progress',
    label: 'How do I see learner progress?',
    answer: 'Open Learner progress and choose a demo learner. To create a separate record, select Add learner and use a fictional nickname. The nickname and finished rounds stay on this browser. Guest practice is not saved.',
  },
  {
    id: 'courses',
    label: 'What courses can we choose?',
    answer: `You can choose ${new Intl.ListFormat('en').format(COURSES.map(({ title }) => title))}. Start with a situation the learner wants to practice.`,
  },
  {
    id: 'start',
    label: 'How do we get started?',
    answer: 'Choose a course. Read the notes if you want, then select Start written practice. Use Ask a question if you want to read the reply. Pick an available option and use Confirm choice when you are ready.',
  },
  {
    id: 'supports',
    label: 'What supports can a learner use?',
    answer: 'Optional pictures sit next to the answer choices in each round. Learners can reread the prompt, pause, or ask for a hint. After confirming, they can try saying the suggested phrase or go straight to the next round.',
  },
  {
    id: 'hints',
    label: 'How do hints work?',
    answer: 'The first hint gives one small step. Ask again for a more specific hint. Hints keep the current round and let the learner make and confirm the choice.',
  },
  {
    id: 'levels',
    label: 'How are the practice levels different?',
    answer: 'Guided shows the first hint when practice begins. Try on my own waits for the learner to ask. Both offer the same choices, pause control, and optional hints.',
  },
  {
    id: 'privacy',
    label: 'What happens to our information?',
    answer: 'Written practice runs in this browser. A demo learner’s finished rounds stay here. Guest practice is not saved. Video practice asks for microphone access. The camera starts off. Tavus processes your audio during the call. We haven’t verified what Tavus keeps after the call. Use fictional details, or choose written practice.',
  },
  {
    id: 'limits',
    label: 'What can this demo do?',
    answer: 'Everyday Scenes lets learners rehearse everyday conversations at their own pace. In round two, something changes and the learner tries the same skill again. They can talk with Maya about a specific course or choose Open practice with Maya to pick a scene together. The guide answers setup questions. For individual advice, speak with an educator or qualified professional.',
  },
  {
    id: 'teacher',
    label: 'How can a teacher or parent support practice?',
    answer: 'Invite the learner to choose a course and its supports. Give them time to respond. If they get stuck, read the prompt together or offer one hint, and let them choose and confirm for themselves.',
  },
  {
    id: 'likeness',
    label: 'Could a practice partner have a different face or voice?',
    answer: 'Video practice uses Maya’s stock Tavus face and voice. Custom face or voice uploads are unavailable in the demo.',
  },
];

const SENSITIVE_REQUESTS = [
  /\b(?:my name is|(?:his|her|their) name is|i am called)\b/i,
  /\b(?:save|store|upload|share|reveal|send|remember|show|tell|collect|find)\b.{0,65}\b(?:diagnos(?:is|es)|medical (?:records?|history)|password|social security|phone number|home address|date of birth|full name|email address)\b/i,
  /\b(?:my|our|their)\s+(?:diagnos(?:is|es)|medical records?|password|social security number)\b/i,
];

const EXERCISE_ANSWER_REQUESTS = [
  /\b(?:the (?:correct |right )?answer|answer (?:the|this|my) (?:round|exercise) for me|correct choice|right choice)\b/i,
  /\bwhich\b(?!\s+(?:courses?|lessons?)\b).{0,38}\b(?:available|sold out|correct|choose|pick|select|order|confirm)\b/i,
  /\b(?:should i|do i) (?:choose|pick|select|order|confirm)\b/i,
  /\b(?:choose|pick|decide|confirm) (?:it |one |an? \w+ )?for me\b/i,
];

const INDIVIDUAL_REVIEW_REQUEST = /\b(?:diagnos(?:e|ing|tic|is)|medical (?:advice|treatment)|school placement|special education eligibility)\b|\b(?:assess|evaluate|grade|score)\b.{0,35}\b(?:speech|ability|readiness|learner|child)\b/i;

const INTENTS = [
  ['likeness', /\b(?:avatar|likeness|replica|(?:stock|custom|different) (?:face|voice)|clone|voice (?:of|upload))\b/i],
  ['privacy', /\b(?:privacy|personal (?:data|information|details)|record(?:ed|ing|s)?|microphone|camera|retention)\b|\b(?:save|keep|share|store)\b.{0,30}\b(?:info(?:rmation)?|data|progress|history)\b|\b(?:give|enter|need|use)\b.{0,20}\b(?:a|my|our|their) name\b/i],
  ['progress', /\b(?:learner progress|progress page|add\b.{0,20}\blearner|(?:view|check|find|see|track)\b.{0,25}\bprogress)\b/i],
  ['courses', /\b(?:(?:what|which) (?:courses?|lessons?)|(?:courses?|lessons?) (?:are )?available|(?:available|list of) (?:courses?|lessons?))\b/i],
  ['setup', /\b(?:set up|setup|configure|prepare)\b.{0,32}\b(?:practice|session|course|lesson|support)\b/i],
  ['levels', /\b(?:guided|independent|levels?)\b/i],
  ['teacher', /^(?=.*\b(?:teachers?|parents?|educators?|supporters?|caregivers?)\b)(?=.*\b(?:learner|everyday scenes|my pace|demo|practice|course|lesson|hint)\b).+$/i],
  ['hints', /\bhints?\b/i],
  ['start', /\b(?:start(?:ed)?|begin|first step|get going|choose a course|select a course)\b/i],
  ['supports', /\b(?:supports?|replay|pause|pictures?|photos?|keyboard|touch|speak(?:ing)?|read aloud|accessib\w*)\b/i],
  ['limits', /\b(?:limits?|limitations?|capabilities|disclaimers?)\b|\bwhat (?:can|can't|can not) (?:it|this|the app|the guide)\b|\bhow (?:does|can) (?:everyday scenes|my pace|this app|(?:the|this) course|practice) help\b/i],
  ['teacher', /\b(?:teachers?|parents?|educators?|supporters?|caregivers?)\b.{0,25}\b(?:use (?:it|this)|help (?:them|us|me))\b/i],
];

export function answerHelp(question) {
  const text = typeof question === 'string'
    ? question.trim().toLowerCase().replace(/[’‘]/g, "'")
    : '';

  // Give boundaries priority when a question also includes a supported topic.
  if (SENSITIVE_REQUESTS.some((pattern) => pattern.test(text))) {
    return 'Please keep personal information private. This guide can explain Everyday Scenes without names, contact details, or medical information.';
  }
  if (INDIVIDUAL_REVIEW_REQUEST.test(text)) {
    return 'This guide cannot assess a learner or decide what services they need. Ask the learner what support they want. For an individual decision, speak with their educator or a qualified professional.';
  }
  if (EXERCISE_ANSWER_REQUESTS.some((pattern) => pattern.test(text))) {
    return 'The choice is yours. In Practice, you can reread the prompt, ask for a hint, or look at the pictured choices.';
  }

  const knownQuestion = HELP_TOPICS.find(({ label }) => label.toLowerCase() === text);
  if (knownQuestion) return knownQuestion.answer;

  const intent = INTENTS.find(([, matches]) => matches.test(text));
  const topic = HELP_TOPICS.find(({ id }) => id === intent?.[0]);
  return topic?.answer ?? 'This guide does not cover that question. You can ask about the courses or practice supports. For help with a specific learner, speak with their teacher or a supporter they choose.';
}
