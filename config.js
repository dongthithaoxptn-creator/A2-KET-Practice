/* ===== Teacher settings =====
   sheetUrl: paste your Google Apps Script "Web app" URL here (it ends in /exec).
             Leave it empty ("") and students will be asked to screenshot their result instead.
   classes:  your class names, e.g. ["KET 1", "KET 2"]. Students then pick their class from a list.
             Leave it empty ([]) and students type their class instead.
   maxPlays: how many times students may press play on each listening recording (the audio already repeats itself). */
window.KET_CONFIG = {
  sheetUrl: "https://script.google.com/macros/s/AKfycbw3MlJcjLteUzqSROVhIB0M1owquGMBvm7QXD0B8NkiuPD8BfzJwxGlk4ILIGg1oUDNog/exec",
  classes: [],
  maxPlays: 1,
  tests: [3, 4, 5, 6]
};
