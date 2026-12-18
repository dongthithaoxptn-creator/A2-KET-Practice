/* ===== Teacher settings =====
   sheetUrl: paste your Google Apps Script "Web app" URL here (it ends in /exec).
             Leave it empty ("") and students will be asked to screenshot their result instead.
   classes:  your class names, e.g. ["KET 1", "KET 2"]. Students then pick their class from a list.
             Leave it empty ([]) and students type their class instead.
   tests:    the practice tests shown under "Practice tests".
   training: the tests shown under "Training + Exam Practice" (training exercises first, then the exam part).
   ready:    the tests from "Ready for A2 Key for Schools" (Ready Test 1 = test 7 ... Ready Test 8 = test 14).
   maxPlays: how many times students may press play on each listening recording (the audio already repeats itself). */
window.KET_CONFIG = {
  sheetUrl: "https://script.google.com/macros/s/AKfycbw3MlJcjLteUzqSROVhIB0M1owquGMBvm7QXD0B8NkiuPD8BfzJwxGlk4ILIGg1oUDNog/exec",
  classes: [],
  maxPlays: 1,
  tests: [3, 4, 5, 6],
  training: [1, 2],
  ready: [7, 8, 9, 10, 11, 12, 13, 14],
  key1: [15, 16, 17, 18],
  key2: [19, 20, 21, 22],
  simply: [23, 24, 25, 26, 27, 28, 29, 30],
  succeed: [31, 32, 33, 34, 35, 36, 37, 38]
};
/* Test names shown to students and sent to the sheet */
window.KET_NAME = function (t) { t = +t; return (t >= 7 && t <= 14) ? 'Ready Test ' + (t - 6) : (t >= 15 && t <= 18) ? 'Key 1 Test ' + (t - 14) : (t >= 19 && t <= 22) ? 'Key 2 Test ' + (t - 18) : (t >= 23 && t <= 30) ? 'Simply Test ' + (t - 22) : (t >= 31 && t <= 38) ? 'Succeed Test ' + (t - 30) : 'Test ' + t; };
