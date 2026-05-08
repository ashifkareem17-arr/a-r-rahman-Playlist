const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// ===============================
// 1️⃣ MongoDB Connection
// ===============================
mongoose.connect("mongodb://127.0.0.1:27017/moviesdb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ===============================
// 2️⃣ Schema
// ===============================
const movieSchema = new mongoose.Schema({
  name: String,
  industry: String,
  year: Number
  
});

const Movie = mongoose.model("Movie", movieSchema);

// ===============================
// 3️⃣ GET API (FILTER)
// ===============================
app.get("/api/movies", async (req, res) => {
  try {
    const { industry, year } = req.query;

    let filter = {};

    if (industry && industry !== "") {
      filter.industry = industry;
    }

    if (year && year !== "") {
      filter.year = Number(year);
    }

    const movies = await Movie.find(filter);

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// ===============================
// 4️⃣ SEED DATA
// ===============================
app.get("/api/seed", async (req, res) => {
  try {
    await Movie.deleteMany();

    
      const data = [
{ name: "Roja", industry: "Kollywood", year: 1992, image: 'public/images/Roja.jpg',},
{ name: "Thiruda Thiruda", industry: "Kollywood", year: 1993, image: 'public/images/Thiruda Thiruda.jpg'},
{ name: "Gentleman", industry: "Kollywood", year: 1993, image: 'public/images/Gentleman.jpg'},
{ name: "Kadhalan", industry: "Kollywood", year: 1994, image: 'public/images/kadhalan.jpg' },
{ name: "Bombay", industry: "Kollywood", year: 1995, image: 'public/images/Bombay.jpg'},
{ name: "Rangeela", industry: "Bollywood", year: 1995, image: 'public/images//Rangeela.jpg' },
{ name: "Indian", industry: "Kollywood", year: 1996, image: 'public/images/Indian.jpg' },
{ name: "Minsara Kanavu", industry: "Kollywood", year: 1997, image: 'public/images/Minsara kanavu.jpeg' },
{ name: "Dil Se", industry: "Bollywood", year: 1998, image: 'public/images//Dil se.jpg' },
{ name: "Taal", industry: "Bollywood", year: 1999,image: 'public/images/taal.jpg' },
{ name: "Alaipayuthey", industry: "Kollywood", year: 2000 ,image: 'public/images/Alaipayuthey.jpg' },
{ name: "Lagaan", industry: "Bollywood", year: 2001 ,image: 'public/images/Lagaan.jpg' },
{ name: "Kannathil Muthamittal", industry: "Kollywood", year: 2002 ,image: 'public/images/Km.jpg'},
{ name: "Boys", industry: "Kollywood", year: 2003 ,image: 'public/images/Boys.jpg'},
{ name: "Swades", industry: "Bollywood", year: 2004 ,image: 'public/images/Swades.jpg'},
{ name: "Guru", industry: "Bollywood", year: 2007 ,image: 'public/images/Guru.jpg'},
{ name: "Slumdog Millionaire", industry: "Bollywood", year: 2008,image: 'public/images/slumdog.jpg' },
{ name: "Couples Retreat", industry: "Hollywood", year: 2009, image: 'assets/images/Couples Retreat.jpg' },
{ name: "127 Hours", industry: "Hollywood", year: 2010, image: 'assets/images/127 Hours.jpg' },
{ name: "Enthiran", industry: "Kollywood", year: 2010,image: 'public/images/Robo.jpg'},
{ name: "Rockstar", industry: "Bollywood", year: 2011 ,image: 'public/images/Rockstar.jpg'},
{ name: "Ambikapathy", industry: "Kollywood", year: 2010,image: 'public/images/Robo.jpg'},
{ name: "Enthiran", industry: "Kollywood", year: 2010,image: 'public/images/Robo.jpg'},
{ name: "Kadal", industry: "Kollywood", year: 2013, image: 'assets/images/Kadal.jpg' },
{ name: "Highway", industry: "Bollywood", year: 2014, image: 'assets/images/Highway.jpg' },
{ name: "I", industry: "Kollywood", year: 2015, image: 'assets/images/I.jpg' },
{ name: "OK Kanmani", industry: "Kollywood", year: 2015, image: 'assets/images/OK Kanmani.jpg' },
{ name: "Tamasha", industry: "Bollywood", year: 2015, image: 'assets/images/Tamasha.jpg' },
{ name: "24", industry: "Kollywood", year: 2016, image: 'assets/images/24.jpg' },
{ name: "Kaatru Veliyidai", industry: "Kollywood", year: 2017, image: 'assets/images/kaatru Veliyidai.jpg' },
{ name: "Mersal", industry: "Kollywood", year: 2017, image: 'assets/images/ Mersal.jpg' },
{ name: "Chekka Chivantha Vaanam", industry: "Kollywood", year: 2018, image: 'assets/images/Chekka Chivantha Vaanam.jpg' },
{ name: "2.0", industry: "Kollywood", year: 2018, image: 'assets/images/Robo 2.jpg' },
{ name: "Bigil", industry: "Kollywood", year: 2019, image: 'public/images/Bigil.jpg' },
{ name: "99 Songs", industry: "Bollywood", year: 2021, image: 'assets/images/99 songs.jpg' },
{ name: "Ponniyin Selvan 1", industry: "Kollywood", year: 2022, image: 'assets/images/ps 1.jpg' },
{ name: "Ponniyin Selvan 2", industry: "Kollywood", year: 2023, image: 'assets/images/PS 2.jpg' },
{ name: "Thug Life", industry: "Kollywood", year: 2025, image: 'public/images/Thug Life.jpg' },
{ name: "Yodha", industry: "Mollywood", year: 1992, image: 'assets/images/Yodha.jpg' },
{ name: "Aadujeevitham (The Goat Life)", industry: "Mollywood", year: 2024, image: 'assets/images/Goat Life.jpg' },
{ name: "Vande Mataram", industry: "Album Song", year:1997, image: 'assets/images/vande mataram.jpg' },
{ name: "One Love", industry: "Album Song", year:2007 , image: 'assets/images/One Love.jpg' }
         
      ];
  
    await Movie.insertMany(data);

    res.send("✅ Data Inserted Successfully");

  } catch (error) {
    res.status(500).json({ message: "Seed Error" });
  }
});



// ===============================
// 5️⃣ SERVER
// ===============================
const PORT = 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});