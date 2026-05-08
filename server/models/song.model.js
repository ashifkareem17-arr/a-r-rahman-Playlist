const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
  title: { type: String, required: true },
  singer: { type: String },
  duration: { type: String },

  // 🔗 Reference to Movie
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: true
  }
});

module.exports = mongoose.model("Song", songSchema);