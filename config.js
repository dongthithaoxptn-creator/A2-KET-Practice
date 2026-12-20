/* ===== Teacher settings =====
   sheetUrl: paste your Google Apps Script "Web app" URL here (it ends in /exec).
             Leave it empty ("") and students will be asked to screenshot their result instead.
   classes:  your class names, e.g. ["KET 1", "KET 2"]. Students then pick their class from a list.
             Leave it empty ([]) and students type their class instead.
   Practice section (students choose freely):
     ready:   "Ready for A2 Key for Schools" (Ready Test 1 = test 7 ... Ready Test 8 = test 14)
     simply:  "SiMPLY A2 Key" Tests 1-4 (tests 23-26)
     succeed: "Succeed in A2 Key" Tests 1-4 (tests 31-34)
   Progress tests (codes 101-402) use Simply Tests 5-8 (27-30) and Succeed Tests 5-8 (35-38). These are NOT shown in Practice.
   Test section (codes only, see tests/exams.js): Trainer Tests 1-6 = tests 1-6,
     Key 1 Tests 1-4 = tests 15-18, Key 2 Tests 1-4 = tests 19-22. These are NOT shown in Practice.
   maxPlays: how many times students may press play on each listening recording (the audio already repeats itself). */
window.KET_CONFIG = {
  sheetUrl: "https://script.google.com/macros/s/AKfycbw3MlJcjLteUzqSROVhIB0M1owquGMBvm7QXD0B8NkiuPD8BfzJwxGlk4ILIGg1oUDNog/exec",
  classes: [],
  maxPlays: 1,
  ready: [7, 8, 9, 10, 11, 12, 13, 14],
  simply: [23, 24, 25, 26],
  succeed: [31, 32, 33, 34]
};
/* All tests students may open in Practice */
window.KET_PRACTICE = function () { var c = window.KET_CONFIG; return [].concat(c.ready || [], c.simply || [], c.succeed || []); };
/* Test names shown to students and sent to the sheet */
window.KET_NAME = function (t) { t = +t; return (t >= 7 && t <= 14) ? 'Ready Test ' + (t - 6) : (t >= 15 && t <= 18) ? 'Key 1 Test ' + (t - 14) : (t >= 19 && t <= 22) ? 'Key 2 Test ' + (t - 18) : (t >= 23 && t <= 30) ? 'Simply Test ' + (t - 22) : (t >= 31 && t <= 38) ? 'Succeed Test ' + (t - 30) : (t >= 1 && t <= 6) ? 'Trainer Test ' + t : 'Test ' + t; };
