import { COURSES } from './courses.mjs';

const DEMO_LEARNERS = [
  { id: 'sam', name: 'Sam' },
  { id: 'alex', name: 'Alex' },
];
const learnerPrefix = 'my-pace:learner:';
const learnerIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
export const MAX_LEARNER_NAME_LENGTH = 32;

export function demoLearnerNickname(id) {
  return DEMO_LEARNERS.find((learner) => learner.id === id)?.name;
}

function savedLearners(local) {
  const learners = [];
  for (let index = 0; index < local.length; index++) {
    const key = local.key(index);
    if (!key?.startsWith(learnerPrefix)) continue;
    const learner = readLearner(key.slice(learnerPrefix.length), local);
    if (learner) learners.push(learner);
  }
  return learners;
}

export function readLearners(storage) {
  try {
    return [...DEMO_LEARNERS, ...savedLearners(storage ?? globalThis.localStorage)];
  } catch {
    return DEMO_LEARNERS;
  }
}

export function readLearner(id, storage) {
  const demo = DEMO_LEARNERS.find((learner) => learner.id === id);
  if (demo) return demo;
  if (!learnerIdPattern.test(id)) return null;
  try {
    const name = (storage ?? globalThis.localStorage).getItem(`${learnerPrefix}${id}`);
    return name ? { id, name } : null;
  } catch {
    return null;
  }
}

export function addLearner(input, storage) {
  const name = typeof input === 'string' ? input.trim().normalize('NFC').replace(/ +/g, ' ') : '';
  if (name.length > MAX_LEARNER_NAME_LENGTH || !/^[\p{L}\p{N}][\p{L}\p{M}\p{N} '’-]*$/u.test(name)) {
    return { error: 'Enter a fictional nickname using letters, numbers, spaces, apostrophes or hyphens.' };
  }
  try {
    const local = storage ?? globalThis.localStorage;
    if ([...DEMO_LEARNERS, ...savedLearners(local)].some((learner) => learner.name.toLowerCase() === name.toLowerCase())) {
      return { error: 'That nickname already exists. Choose a different one.' };
    }
    const learner = { id: globalThis.crypto.randomUUID(), name };
    local.setItem(`${learnerPrefix}${learner.id}`, learner.name);
    return { learner };
  } catch {
    return { error: 'This browser couldn’t save the learner. You can still use guest practice.' };
  }
}

function roundKey(learnerId, courseId, round) {
  return `my-pace:progress:${learnerId}:${courseId}:${round}`;
}

export function readProgress(learnerId, storage) {
  if (!readLearner(learnerId, storage)) return null;
  try {
    const local = storage ?? globalThis.localStorage;
    return COURSES.map((course) => ({
      course,
      completed: course.rounds.filter((_, index) => local.getItem(roundKey(learnerId, course.id, index)) === '1').length,
    }));
  } catch {
    return null;
  }
}

export function saveProgress(learnerId, lesson, storage) {
  if (!learnerId || !lesson.confirmed) return true;
  if (!readLearner(learnerId, storage) || !COURSES.includes(lesson.course) || !lesson.course.rounds[lesson.round]) return false;
  try {
    const local = storage ?? globalThis.localStorage;
    // Reaching this round required confirmation of each prior round. Retry any missed saves.
    for (let round = 0; round <= lesson.round; round++) local.setItem(roundKey(learnerId, lesson.course.id, round), '1');
    return true;
  } catch {
    return false;
  }
}
