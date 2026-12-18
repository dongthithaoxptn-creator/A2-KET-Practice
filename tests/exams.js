/* The test codes (which books each code uses), their answers and their PINs are kept in the Google Sheet script,
   so students cannot see them. Teachers see them on teacher.html after logging in. */
/* Book CD track numbers for each practice test's Listening Parts 1–5 (a list when they aren't in a row) */
window.KET_TRACKS = { 1: [5, 8, 11, 14, 17], 2: [32, 35, 38, 44, 46], 3: 55, 4: 60, 5: 65, 6: 70,
  /* Ready for A2 Key CD (A2 Key TK_1 ... TK_40) */
  7: 1, 8: 6, 9: 11, 10: 16, 11: 21, 12: 26, 13: 31, 14: 36,
  /* other books: audio file Part 1-5 */
  15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1, 24: 1, 25: 1, 26: 1, 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 32: 1, 33: 1, 34: 1, 35: 1, 36: 1, 37: 1, 38: 1 };
/* Names of the practice tests */
window.KET_TNAME = function (t) { t = +t; return t >= 31 ? 'Succeed Test ' + (t - 30) : t >= 23 ? 'Simply Test ' + (t - 22) : t >= 19 ? 'Key 2 Test ' + (t - 18) : t >= 15 ? 'Key 1 Test ' + (t - 14) : t >= 7 ? 'Ready Test ' + (t - 6) : 'Trainer Test ' + t; };
