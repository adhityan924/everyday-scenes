import { COURSES } from "./courses.mjs";
import { createLesson } from "./lesson.mjs";

export function readPracticeSetup(form) {
  const course = COURSES.find(({ id }) => id === form.get("setup-course"));
  const level = form.get("setup-level");
  if (!course || (level !== "guided" && level !== "independent")) return null;

  return { course, level, pictures: form.get("setup-pictures") === "on" };
}

export function lessonWithSetup(current, { course, level }) {
  // Supporting the same learner should leave their in-progress round intact.
  return current?.course === course && !current.finished ? { ...current, level } : createLesson(course, level);
}
