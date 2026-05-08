const Song = require("../models/song.model");

// ✅ Get songs by movieId
const getSongsByMovieId = async (req, res) => {
  try {
    const { movieId } = req.params;

    const songs = await Song.find({ movieId });

    // Always return array
    res.json(songs);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ (Optional) Add new song
const addSong = async (req, res) => {
  try {
    const newSong = new Song(req.body);
    const savedSong = await newSong.save();

    res.status(201).json(savedSong);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getSongsByMovieId, addSong };