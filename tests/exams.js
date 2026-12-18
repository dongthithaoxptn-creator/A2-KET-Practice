/* Test codes for the exam section.
   Each test mixes Reading & Writing from one practice test with Listening from another.
   rw = practice test used for Reading & Writing, l = practice test used for Listening,
   sp = practice test used for Speaking (the teacher does the speaking test, see teacher.html).
   You can change these or add more codes (practice tests 1 to 6 from Trainer 1, and 7 to 14 = Ready Tests 1 to 8). */
window.KET_EXAMS = {
  1:  { rw: 5, l: 3, sp: 6 },
  2:  { rw: 3, l: 6, sp: 4 },
  3:  { rw: 6, l: 4, sp: 5 },
  4:  { rw: 4, l: 5, sp: 3 },
  5:  { rw: 3, l: 4, sp: 6 },
  6:  { rw: 6, l: 3, sp: 5 },
  7:  { rw: 5, l: 6, sp: 4 },
  8:  { rw: 4, l: 3, sp: 5 },
  9:  { rw: 6, l: 5, sp: 3 },
  10: { rw: 3, l: 5, sp: 6 },
  11: { rw: 4, l: 6, sp: 3 },
  12: { rw: 5, l: 4, sp: 6 },
  /* codes 13-20 also use the Exam Practice parts of Tests 1 and 2 */
  13: { rw: 1, l: 2, sp: 3 },
  14: { rw: 2, l: 1, sp: 4 },
  15: { rw: 1, l: 3, sp: 2 },
  16: { rw: 2, l: 4, sp: 1 },
  17: { rw: 3, l: 1, sp: 2 },
  18: { rw: 4, l: 2, sp: 1 },
  19: { rw: 5, l: 1, sp: 6 },
  20: { rw: 6, l: 2, sp: 5 },
  /* codes 21-28 use Ready for A2 Key for Schools: 7 = Ready Test 1 ... 14 = Ready Test 8 */
  21: { rw: 7, l: 8, sp: 9 },
  22: { rw: 8, l: 9, sp: 10 },
  23: { rw: 9, l: 10, sp: 11 },
  24: { rw: 10, l: 11, sp: 12 },
  25: { rw: 11, l: 12, sp: 13 },
  26: { rw: 12, l: 13, sp: 14 },
  27: { rw: 13, l: 14, sp: 7 },
  28: { rw: 14, l: 7, sp: 8 },
  /* codes 29-52: 15-18 = Key 1 Tests 1-4, 19-22 = Key 2 Tests 1-4, 23-30 = Simply Tests 1-8, 31-38 = Succeed Tests 1-8 */
  29: { rw: 15, l: 16, sp: 17 },
  30: { rw: 16, l: 17, sp: 18 },
  31: { rw: 17, l: 18, sp: 15 },
  32: { rw: 18, l: 15, sp: 16 },
  33: { rw: 19, l: 20, sp: 21 },
  34: { rw: 20, l: 21, sp: 22 },
  35: { rw: 21, l: 22, sp: 19 },
  36: { rw: 22, l: 19, sp: 20 },
  37: { rw: 23, l: 24, sp: 25 },
  38: { rw: 24, l: 25, sp: 26 },
  39: { rw: 25, l: 26, sp: 27 },
  40: { rw: 26, l: 27, sp: 28 },
  41: { rw: 27, l: 28, sp: 29 },
  42: { rw: 28, l: 29, sp: 30 },
  43: { rw: 29, l: 30, sp: 23 },
  44: { rw: 30, l: 23, sp: 24 },
  45: { rw: 31, l: 32, sp: 33 },
  46: { rw: 32, l: 33, sp: 34 },
  47: { rw: 33, l: 34, sp: 35 },
  48: { rw: 34, l: 35, sp: 36 },
  49: { rw: 35, l: 36, sp: 37 },
  50: { rw: 36, l: 37, sp: 38 },
  51: { rw: 37, l: 38, sp: 31 },
  52: { rw: 38, l: 31, sp: 32 }
};
/* Book CD track numbers for each practice test's Listening Parts 1–5 (a list when they aren't in a row) */
window.KET_TRACKS = { 1: [5, 8, 11, 14, 17], 2: [32, 35, 38, 44, 46], 3: 55, 4: 60, 5: 65, 6: 70,
  /* Ready for A2 Key CD (A2 Key TK_1 ... TK_40) */
  7: 1, 8: 6, 9: 11, 10: 16, 11: 21, 12: 26, 13: 31, 14: 36,
  /* other books: audio file Part 1-5 */
  15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1, 24: 1, 25: 1, 26: 1, 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 32: 1, 33: 1, 34: 1, 35: 1, 36: 1, 37: 1, 38: 1 };
/* Names of the practice tests */
window.KET_TNAME = function (t) { t = +t; return t >= 31 ? 'Succeed Test ' + (t - 30) : t >= 23 ? 'Simply Test ' + (t - 22) : t >= 19 ? 'Key 2 Test ' + (t - 18) : t >= 15 ? 'Key 1 Test ' + (t - 14) : t >= 7 ? 'Ready Test ' + (t - 6) : 'Practice test ' + t; };
