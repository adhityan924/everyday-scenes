export function createLesson(course, level = 'guided') {
  return {
    course,
    level,
    round: 0,
    selected: null,
    confirmed: false,
    askedQuestion: false,
    paused: false,
    finished: false,
    hintIndex: 0,
    feedback: '',
    practicePhrase: '',
  };
}

export function askQuestion(lesson) {
  if (lesson.paused || lesson.finished || lesson.confirmed || lesson.askedQuestion) return lesson;
  return { ...lesson, askedQuestion: true };
}

export function roundChoices(lesson) {
  return lesson.course.rounds[lesson.round].choices ?? lesson.course.choices;
}

export function selectChoice(lesson, id) {
  if (lesson.paused || lesson.finished || lesson.confirmed) return lesson;
  if (!roundChoices(lesson).some((choice) => choice.id === id)) return lesson;

  return { ...lesson, selected: id, feedback: '' };
}

export function confirmChoice(lesson) {
  if (lesson.paused || lesson.finished || lesson.confirmed) return lesson;

  const selected = roundChoices(lesson).find((choice) => choice.id === lesson.selected);
  if (!selected) return { ...lesson, feedback: 'Choose an item before you confirm.' };

  const round = lesson.course.rounds[lesson.round];
  if (selected.id === round.unavailable) {
    return {
      ...lesson,
      feedback: round.retry ?? `${selected.label} is unavailable this round. You can choose another item.`,
    };
  }

  return {
    ...lesson,
    confirmed: true,
    feedback: round.success.replace('{choice}', selected.label.toLowerCase()),
    practicePhrase: selected.practicePhrase,
  };
}

export function getHint(lesson) {
  if (lesson.paused || lesson.finished || lesson.confirmed) return lesson;

  const { hints } = lesson.course.rounds[lesson.round];
  const hintIndex = Math.min(lesson.hintIndex, hints.length - 1);
  return { ...lesson, hintIndex: hintIndex + 1, feedback: hints[hintIndex] };
}

export function visibleHint(lesson) {
  if (lesson.confirmed || (lesson.level !== 'guided' && !lesson.hintIndex)) return '';
  return lesson.course.rounds[lesson.round].hints[Math.max(0, lesson.hintIndex - 1)];
}

export function togglePause(lesson) {
  if (lesson.finished) return lesson;
  return { ...lesson, paused: !lesson.paused };
}

export function nextRound(lesson) {
  if (lesson.paused || lesson.finished || !lesson.confirmed) return lesson;

  const round = lesson.round + 1;
  if (round === lesson.course.rounds.length) return { ...lesson, finished: true };

  return { ...createLesson(lesson.course, lesson.level), round };
}

export function restartLesson(lesson) {
  if (lesson.paused) return lesson;
  return createLesson(lesson.course, lesson.level);
}
