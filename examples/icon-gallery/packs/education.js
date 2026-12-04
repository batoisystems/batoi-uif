import { definePack } from './define.js';

const pack = definePack("education", "Education and learning", "Industry", "domain", ["course","student","academy","Flex"], {
  "course-enrollment": "M4 5h12v14H4zm3 4h6m-6 4h3m8 2v6m-3-3h6",
  "curriculum-map": "M3 4h6v5H3zm12 0h6v5h-6zm-6 12h6v5H9zM6 9v4h12V9m-6 4v3",
  "learning-objective": "M5 5h14v14H5zm3 7 3 3 5-6m0-4v3",
  "lab-assessment": "M9 3h6m-5 0v6l-4 7h12l-4-7V3m-6 17h8m-4-8 1 1 2-2",
  "answer-rubric": "M4 4h16v16H4zm0 5h16m-10 0v11m-3-8h.1m-1 3 1 1 1-1m4-3h5m-5 4h4",
  "gradebook": "M3 5h18v14H3zm0 4h18M8 9v10m3-7h3m2 0h2m-7 4h2m3 0h2",
  "academic-transcript": "M5 3h14v18H5zm3 4h8m-8 4h8m-8 4h5m-5 3h3m5-4v4",
  "certification-expiry": "M4 4h14v13H4zm3 4h7m-7 4h5m6 1a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 1.5v2h1.5",
}, {
  'course-prerequisite': 'book/branch',
  'course-credits': 'cap/coins',
  'syllabus-unit': 'book/folder',
  'lesson-checkpoint': 'book/flag',
  'lesson-practice': 'book/pencil',
  'lab-environment': 'flask/window',
  'lab-submission': 'flask/up',
  'exam-accommodation': 'list/hand',
  'exam-proctor': 'eye/list',
  'exam-retake': 'list/rotate',
  'assignment-late': 'page/clock',
  'assignment-extension': 'page/plus',
  'grade-override': 'badge/sliders',
  'student-roster': 'cap/users',
  'cohort-advisor': 'users/cap',
  'academic-term': 'cap/calendar',
  'degree-progress': 'cap/trend',
  'apprentice-log': 'tool/book',
  'training-verification': 'book/check',
  'continuing-education': 'cap/arrow',
  'campus-pass': 'id/cap',
  'accessible-learning': 'book/focus',
  'parent-conference': 'users/chat',
  'library-reservation': 'book/calendar',
});

export const { icons } = pack;
export default pack;
