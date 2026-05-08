// controllers/movie.controller.js

const Movie = require("../models/movie.model");

const getMoviesByFilters = async (req, res) => {
  console.log("Query params:", req.query);

  try {
    const { industry, year } = req.query;

    let query = {};

    // Filter by industry
    if (industry && industry !== "") {
      query.industry = industry;
    }

    // Filter by year
    if (year && year !== "") {
      query.year = Number(year);
    }

    const movies = await Movie.find(query);

    if (movies.length > 0) {
      res.json({ success: true, data: movies });
    } else {
      res.json({ success: false, message: "No data found!" });
    }

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { getMoviesByFilters };