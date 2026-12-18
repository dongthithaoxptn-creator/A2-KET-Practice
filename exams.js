/* Test codes for the Test section.
   Each code mixes 3 books: Reading & Writing, Listening and Speaking each come from a different book.
   rw = test used for Reading & Writing, l = test used for Listening,
   sp = test used for Speaking (the teacher does the speaking test, see teacher.html).
   Books: 1-6 = A2 Key for Schools Trainer 1 Tests 1-6, 15-18 = A2 Key 1 Tests 1-4, 19-22 = A2 Key 2 Tests 1-4.
   Every R&W and every Listening is used in only one code. */
window.KET_EXAMS = {
  1:  { rw: 1,  l: 16, sp: 19 },
  2:  { rw: 15, l: 4,  sp: 22 },
  3:  { rw: 19, l: 1,  sp: 18 },
  4:  { rw: 2,  l: 21, sp: 15 },
  5:  { rw: 16, l: 6,  sp: 19 },
  6:  { rw: 20, l: 3,  sp: 15 },
  7:  { rw: 3,  l: 18, sp: 20 },
  8:  { rw: 17, l: 2,  sp: 20 },
  9:  { rw: 21, l: 5,  sp: 16 },
  10: { rw: 4,  l: 19, sp: 16 },
  11: { rw: 18, l: 20, sp: 1 },
  12: { rw: 22, l: 17, sp: 2 },
  13: { rw: 5,  l: 15, sp: 21 },
  14: { rw: 6,  l: 22, sp: 17 }
};
/* Book CD track numbers for each practice test's Listening Parts 1–5 (a list when they aren't in a row) */
window.KET_TRACKS = { 1: [5, 8, 11, 14, 17], 2: [32, 35, 38, 44, 46], 3: 55, 4: 60, 5: 65, 6: 70,
  /* Ready for A2 Key CD (A2 Key TK_1 ... TK_40) */
  7: 1, 8: 6, 9: 11, 10: 16, 11: 21, 12: 26, 13: 31, 14: 36,
  /* other books: audio file Part 1-5 */
  15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1, 24: 1, 25: 1, 26: 1, 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 32: 1, 33: 1, 34: 1, 35: 1, 36: 1, 37: 1, 38: 1 };
/* Names of the practice tests */
window.KET_TNAME = function (t) { t = +t; return t >= 31 ? 'Succeed Test ' + (t - 30) : t >= 23 ? 'Simply Test ' + (t - 22) : t >= 19 ? 'Key 2 Test ' + (t - 18) : t >= 15 ? 'Key 1 Test ' + (t - 14) : t >= 7 ? 'Ready Test ' + (t - 6) : 'Trainer Test ' + t; };
