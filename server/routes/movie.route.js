// routes/movie.route.js

const express = require("express");
const router = express.Router();

const { getMoviesByFilters } =
  require("../controllers/movie.controller");

// ✅ Use GET (because we use query params)
router.get("/movies", getMoviesByFilters);

module.exports = router;