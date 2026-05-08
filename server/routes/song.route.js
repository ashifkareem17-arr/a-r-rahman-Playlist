const express = require("express");
const router = express.Router();

const {
  getSongsByMovieId,
  addSong
} = require("../controllers/song.controller");

// ✅ Get songs for a movie
router.get("/:movieId", getSongsByMovieId);

// ✅ Add song (optional)
router.post("/", addSong);

module.exports = router;