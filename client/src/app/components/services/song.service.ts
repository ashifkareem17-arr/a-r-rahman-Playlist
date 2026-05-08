import { Injectable } from '@angular/core';
import { Movie } from '../models/movie.model';
import { Song } from '../models/song.model';

@Injectable({
  providedIn: 'root'
})
export class SongService {

  private movies: Movie[] = [
      { id: 1,name: "Yodha", industry: "Mollywood", year: 1992, image: 'assets/images/yoddha.jpg' },
      { id: 2, name: 'Roja', industry: 'Kollywood', year: 1992,image: 'assets/images/Roja.jpg'  },
      { id: 3, name: 'Thiruda Thiruda', industry: 'Kollywood', year: 1993, image: 'assets/images/Thiruda Thiruda.jpg' },
      { id: 4, name: 'Gentleman', industry: 'Kollywood', year: 1993 , image: 'assets/images/Gentleman.jpg'},
      { id: 5, name: 'Kadhalan', industry: 'Kollywood', year: 1994, image: 'assets/images/Kadhalan.jpg'},
      { id: 6, name: 'Bombay', industry: 'Kollywood', year: 1995, image: 'assets/images/Bombay.jpg'},
      { id: 7, name: 'Rangeela', industry: 'Bollywood', year: 1995,image: 'assets/images/Rangeela.jpg' },
      { id: 8, name: 'Indian', industry: 'Kollywood', year: 1996 ,image: 'assets/images/Indian.jpg'},
      { id: 9, name: 'Minsara Kanavu', industry: 'Kollywood', year: 1997, image: 'assets/images/Minsara kanavu.jpeg'},
      { id: 10,name: "Vande Mataram", industry: "Album Songs", year:1997, image: 'assets/images/Vande Mataram.jpg' },
      { id: 11, name: 'Dil Se', industry: 'Bollywood', year: 1998, image: 'assets/images/Dil se.jpg' },
      { id: 12, name: 'Taal', industry: 'Bollywood', year: 1999, image: 'assets/images/taal.jpg' },
      { id: 13, name: 'Alaipayuthey', industry: 'Kollywood', year: 2000, image: 'assets/images/Alaipayuthey.jpg'},
      { id: 14, name: 'Lagaan', industry: 'Bollywood', year: 2001, image: 'assets/images/Lagaan.jpg'},
      { id: 15, name: 'Kannathil Muthamittal', industry: 'Kollywood', year: 2002, image: 'assets/images/Km.jpg' },
      { id: 16, name: 'Boys', industry: 'Kollywood', year: 2003, image: 'assets/images/Boys.jpg'},
      { id: 17, name: 'Swades', industry: 'Bollywood', year: 2004, image: 'assets/images/Swades.jpg'},
      { id: 18, name: 'Guru', industry: 'Bollywood', year: 2007, image: 'assets/images/Guru.jpg' },
      { id: 19,name: "One Love", industry: "Album Songs", year:2007 , image: 'assets/images/One Love.jpg' },
      { id: 20, name: 'Slumdog Millionaire', industry: 'Bollywood', year: 2008, image: 'assets/images/slumdog.jpg'},
      { id: 21, name: "Couples Retreat", industry: "Hollywood", year: 2009, image: 'assets/images/Couples Retreat.jpg' },
      { id: 22, name: "127 Hours", industry: "Hollywood", year: 2010, image: 'assets/images/127 Hours.jpg' },  
      { id: 23, name: 'Enthiran', industry: 'Kollywood', year: 2010, image: 'assets/images/Robo.jpg' },
      { id: 24, name: 'Rockstar', industry: 'Bollywood', year: 2011, image: 'assets/images/Rockstar.jpg'},
      { id: 25, name: "Kadal", industry: "Kollywood", year: 2013, image: 'assets/images/Kadal.jpg' },
      { id: 26,name: "Highway", industry: "Bollywood", year: 2014, image: 'assets/images/Highway.jpg' },
      { id: 27, name: "I", industry: "Kollywood", year: 2015, image: 'assets/images/I.jpg' },
      { id: 28, name: "OK Kanmani", industry: "Kollywood", year: 2015, image: 'assets/images/OK Kanmani.jpg' },
      { id: 29, name: "Tamasha", industry: "Bollywood", year: 2015, image: 'assets/images/Tamasha.jpg' },
      { id: 30,name: "24", industry: "Kollywood", year: 2016, image: 'assets/images/24.jpg' },
      { id: 31,name: "Kaatru Veliyidai", industry: "Kollywood", year: 2017, image: 'assets/images/Kaatru Veliyidai.jpg' },
      { id: 32, name: "Mersal", industry: "Kollywood", year: 2017, image: 'assets/images/Mersal.jpg' },
      { id: 33,name: "Chekka Chivantha Vaanam", industry: "Kollywood", year: 2018, image: 'assets/images/Chekka Chivantha Vaanam.jpg' },
      { id: 34,name: "2.0", industry: "Kollywood", year: 2018, image: 'assets/images/Robo 2.jpg' },
      { id: 35,name: "Bigil", industry: "Kollywood", year: 2019, image: 'assets/images/Bigil.jpg' },
      { id: 36,name: "99 Songs", industry: "Bollywood", year: 2021, image: 'assets/images/99 songs.jpg' },
       {id: 37, name: "Ponniyin Selvan 1", industry: "Kollywood", year: 2022, image: 'assets/images/ps 1.jpg' }, 
      { id: 38,name: "Ponniyin Selvan 2", industry: "Kollywood", year: 2023, image: 'assets/images/PS 2.jpg' },
      { id: 39,name: "Aadujeevitham (The Goat Life)", industry: "Mollywood", year: 2024, image: 'assets/images/Goat Life.jpg' },
      { id: 40,name: "Thug Life", industry: "Kollywood", year: 2025, image: 'assets/images/Thug Life.jpg' },


    ];

     // 🎵 SONGS
  private songs: Song[] = [

     // 🎬 1. Yodha (1992)
     { id: 1, title: 'Kunu kune', movieId: 1 },
     { id: 2, title: 'Mamboove', movieId: 1 },
     { id: 3, title: 'Padakali', movieId: 1 },
     { id: 4, title: 'Theme Music', movieId: 1 },


    // 🎬 2. Roja (1992)
    { id: 1, title: 'Chinna Chinna Aasai', movieId: 2 },
    { id: 2, title: 'Kadhal Rojave', movieId: 2 },
    { id: 3, title: 'Pudhu Vellai Mazhai', movieId: 2 },
    { id: 4, title: 'Rukmani Rukmani', movieId: 2 },
    { id: 5, title: 'Thamizha Thamizha', movieId: 2 },
 
    // 🎬 3. Thiruda Thiruda (1993)
    { id: 1, title: 'Veerapandi Kottayile', movieId: 3 },
    { id: 2, title: 'Thee Thee', movieId: 3 },
    { id: 3, title: 'Putham Pudhu Bhoomi', movieId: 3 },
    { id: 4, title: 'Konjam Nilavu', movieId: 3 },
    { id: 5, title: 'Kannum Kannum', movieId: 3 },
    { id: 6, title: 'Rasathi', movieId: 3 },
 
    // 🎬 4. Gentleman (1993)
    { id: 1, title: 'Chikku Bukku Rayile', movieId: 4 },
    { id: 2, title: 'En veetu Thotathil', movieId: 4 },
    { id: 3, title: 'Uslampatti Penkutti', movieId: 4 },
    { id: 4, title: 'Parkathey', movieId: 4 },
    { id: 5, title: 'Ottagathai kattiko', movieId: 4 },
 
    // 🎬 5. Kadhalan (1994)
    { id: 1, title: 'Urvasi Urvasi', movieId: 5 },
    { id: 2, title: 'Mukkala Muqabla', movieId: 5 },
    { id: 3, title: 'Pettai Rap', movieId: 5 },
    { id: 4, title: 'Kadhalikkum Pennin', movieId: 5 },
    { id: 5, title: 'Ennavale Adi Ennavale', movieId: 5 },
    { id: 6, title: 'Erani Kuradhani', movieId: 5 },
    { id: 7, title: 'Kollayile Thennai', movieId: 5 },

 
    // 🎬 6. Bombay (1995)
    { id: 1, title: 'Kannalanae', movieId: 6 },
    { id: 2, title: 'Antha Arabic Kadaloram (Hamma Hamma)', movieId: 6 },
    { id: 3, title: 'Kuchi Kuchi Rakamma', movieId: 6 },
    { id: 4, title: 'Poovukkenna Poottu (Halla Gulla)', movieId: 6 },
    { id: 5, title: 'Uyire Uyire', movieId: 6 },
    { id: 6, title: 'Malarodu Malaringu', movieId: 6 },
    { id: 7, title: 'Bombay Theme', movieId: 6 },
 
    // 🎬 7. Rangeela (1995)
    { id: 1, title: 'Rangeela Re', movieId: 7 },
    { id: 2, title: 'Pyaar Yeh Jaane Kaise', movieId:7 },
    { id: 3, title: 'Mangta Hai Kya', movieId: 7 },
    { id: 4, title: 'Tanha Tanha Yahan Pe Jeena', movieId: 7 },
    { id: 5, title: 'Hai Rama', movieId: 7 },
    { id: 6, title: 'Yaaron Sun Lo Zara', movieId: 7 },

 
    // 🎬 8. Indian (1996)
    { id: 1, title: 'Telephone Manipol', movieId: 8 },
    { id: 2, title: 'Akadanu Nanga', movieId: 8 },
    { id: 3, title: 'Maya Machindra', movieId: 8 },
    { id: 4, title: 'Pachai Kiligal', movieId: 8 },
    { id: 5, title: 'Kappaleri Poyaachu', movieId: 8 },
 
    // 🎬 9. Minsara Kanavu (1997)
    { id: 1, title: 'Vennilave Vennilave', movieId: 9 },
    { id: 2, title: 'Poo Pookum Oosai', movieId: 9 },
    { id: 3, title: 'Manna Madurai', movieId: 9 },
    { id: 4, title: 'Thanga Thamarai', movieId: 9 },
    { id: 5, title: 'Strawberry Kannae', movieId: 9 },
    { id: 6, title: 'Anbendra', movieId: 9 },

     // 🎬 10. Vande Mataram  (1997)
     { id: 1, title: 'Thai Manne Vanakkam(Tamil Version)', movieId: 10 },
     { id: 2, title: 'Maa Tujhe Salaam (Hindi Version)', movieId: 10 },
     { id: 3, title: 'Guru of peace', movieId: 10 },
     { id: 4, title: 'Masoom', movieId: 10 },
     { id: 5, title: 'Musafir', movieId: 10 },

 
    // 🎬 11. Dil Se (1998)
    { id: 1, title: 'Chaiyya Chaiyya', movieId: 11 },
    { id: 2, title: 'Dil Se Re', movieId: 11 },
    { id: 3, title: 'Jiya Jale', movieId: 11 },
    { id: 4, title: 'Satrangi Re', movieId: 11 },
    { id: 5, title: 'Ae Ajnabi', movieId: 11 },
 
    // 🎬 12. Taal (1999)
    { id: 1, title: 'Taal Se Taal Mila', movieId: 12 },
    { id: 2, title: 'Ishq Bina', movieId: 12 },
    { id: 3, title: 'Kahin Aag Lage Lag Jaaye', movieId: 12 },
    { id: 4, title: 'Ramta Jogi', movieId: 12 },
    { id: 5, title: 'Ni Main Kamli', movieId: 12 },
    { id: 6, title: 'Kariye Na', movieId: 12 },
 
    // 🎬 12. Alaipayuthey (2000)
    { id: 1, title: 'Alaipayuthey', movieId: 13 },
    { id: 2, title: 'Snehithane', movieId: 13 },
    { id: 3, title: 'Evano Oruvan', movieId: 13 },
    { id: 4, title: 'Kadhal Sadugudu', movieId: 13 },
    { id: 5, title: 'Endrendrum Punnagai', movieId: 13 },
    { id: 6, title: 'Pachai Nirame', movieId: 13 },
    { id: 7, title: 'September Madham', movieId: 13 },
    { id: 8, title: 'Yaro Yarodi', movieId: 13 },
    { id: 9, title: 'Maangalyam', movieId: 13 },
    
 
    // 🎬 14. Lagaan (2001)
    { id: 1, title: 'Ghanan Ghanan', movieId: 14 },
    { id: 2, title: 'Mitwa', movieId: 14 },
    { id: 3, title: 'Radha Kaise Na Jale', movieId: 14 },
    { id: 4, title: 'O Rey Chhori', movieId: 14 },
    { id: 5, title: 'Chale Chalo', movieId: 14 },
    { id: 6, title: 'O Paalanhaare', movieId: 14 },
 
    // 🎬 15. Kannathil Muthamittal (2002)
    { id: 1, title: 'Vellai Pookal', movieId: 15 },
    { id: 2, title: 'Kannathil Muthamittal', movieId: 15 },
    { id: 3, title: 'Sundari', movieId: 15 },
    { id: 4, title: 'Signore Signore', movieId: 15 },
    { id: 5, title: 'Vidai Kodu Engal Naade', movieId: 15 },
    { id: 6, title: 'Sattena Nenaindhadhu Nenjam', movieId: 15 },
 
    // 🎬 16. Boys (2003)
    { id: 1, title: 'Girl Friend', movieId: 16 },
    { id: 2, title: 'Boom Boom', movieId: 16 },
    { id: 3, title: 'Maro Maro', movieId: 16 },
    { id: 4, title: 'Ale Ale', movieId: 16 },
    { id: 5, title: 'Dating', movieId: 16 },
    { id: 6, title: 'Sarigame', movieId: 16 },
    { id: 7, title: 'Please Sir', movieId: 16 },
    { id: 8, title: 'Jail Song', movieId: 16 },
    { id: 9, title: 'Ayyappa Song', movieId: 16 },

 
    // 🎬 17. Swades (2004)
    { id: 1, title: 'Yeh Taara Woh Taara', movieId: 17 },
    { id: 2, title: 'Saanwariya Saanwariya', movieId: 17 },
    { id: 3, title: 'Yun Hi Chala Chal', movieId: 17 },
    { id: 4, title: 'Yeh Jo Des Hai Tera', movieId: 17 },
    { id: 5, title: 'Aahista Aahista', movieId: 17 },
    { id: 6, title: 'Pal Pal Hai Bhaari', movieId: 17 },
    { id: 7, title: 'Dekho Na', movieId: 17 },

    // 🎬 18. Guru (2007)
    { id: 1, title: 'Ek Lo Ek Muft', movieId: 18 },
    { id: 2, title: 'Tere Bina', movieId: 18 },
    { id: 3, title: 'Jaage Hain', movieId: 18 },
    { id: 4, title: 'Ey Hairathe', movieId: 18 },
    { id: 5, title: 'Mayya Mayya', movieId: 18 },
    { id: 6, title: 'Baazi Laga', movieId: 18 },
    { id: 7, title: 'Barso Re', movieId: 18 },
    { id: 8, title: 'Shaouk Hai', movieId: 18 },

      // 🎬 19. One Love (2007)
      { id: 1, title: ' Kaadal Ondrallava	(Tamil)', movieId: 19 },
      { id: 2, title: ' Sneham Eegamayam	(Malayalam)', movieId: 19 },
      { id: 3, title: ' Prema Okkatega	(Telugu)', movieId: 19 },
      { id: 4, title: ' Premavu Illi Onde	(Kannada)', movieId: 19 },
      { id: 5, title: ' Ek Mohabbat	(Hindi)', movieId: 19 },
      { id: 6, title: ' Bhalobasha Ek Hoye (Bengali)', movieId: 19 },

 
    // 🎬 20. Slumdog Millionaire (2008)
    { id: 1, title: 'Jai Ho', movieId: 20 },
    { id: 2, title: 'O Saya', movieId: 20 },
    { id: 3, title: 'Latika\'s Theme', movieId: 20 },
    { id: 4, title: 'Ringa Ringa', movieId: 20 },
    { id: 5, title: 'Liquid Dance', movieId: 20 },
    { id: 6, title: 'Mausam & Escape', movieId: 20 },
    { id: 7, title: 'Aaj Ki Raa', movieId: 20 },

 
    // 🎬 21. Couples Retreat (2009)
    { id: 1, title: 'Sajna', movieId: 21 },
    { id: 2, title: 'Kurukuru Kan', movieId: 21 },
    { id: 3, title: 'NaNa"', movieId: 21 },
    { id: 4, title: 'Sharks', movieId: 21 },
    { id: 5, title: 'Jason & Cynthia Suite', movieId: 21 },
 
    // 🎬 22. 127 Hours (2010)
    { id: 1, title: 'If I Rise', movieId: 22 },
    { id: 2, title: 'The Canyon', movieId: 22 },
    { id: 3, title: 'Touch of the Sun', movieId: 22 },
    { id: 4, title: 'Liberation in a Dream', movieId: 22 },
    { id: 4, title: 'Acid Darbari', movieId: 22 },
 
    // 🎬 23. Enthiran (2010)
    { id: 1, title: 'Kilimanjaro', movieId: 23 },
    { id: 2, title: 'Irumbile Oru Idhayam', movieId: 23 },
    { id: 3, title: 'Kadhal Anukkal', movieId: 23 },
    { id: 4, title: 'Puthiya Manidha', movieId: 23 },
    { id: 5, title: 'Boom Boom Robo', movieId: 23 },
    { id: 6, title: 'Chitti Dance Showcase', movieId: 23 },
    { id: 6, title: 'Arima Arima', movieId: 23 },

 
    // 🎬 24. Rockstar (2011)
    { id: 1, title: 'Sadda Haq', movieId: 24 },
    { id: 2, title: 'Nadaan Parindey', movieId: 24 },
    { id: 3, title: 'Kun Faya Kun', movieId: 24 },
    { id: 4, title: 'Phir Se Ud Chala', movieId: 24 },
    { id: 5, title: 'Jo Bhi Main', movieId: 24 },
    { id: 6, title: 'Tum Ho', movieId: 24 },
    { id: 7, title: 'Hawaa Hawaa', movieId: 24 },
    { id: 7, title: 'Aur Ho', movieId: 24 },
 
    // 🎬 25. Kadal (2013)
    { id: 1, title: 'Moongil Thottam', movieId: 25 },
    { id: 2, title: 'Nenjukulle', movieId: 25 },
    { id: 3, title: 'Adiye', movieId: 25 },
    { id: 4, title: 'Elay Keechan', movieId: 25 },
    { id: 5, title: 'Anbin Vaasale', movieId: 25 },
 
    // 🎬 26. Highway (2014)
    { id: 1, title: 'Patakha Guddi', movieId: 26 },
    { id: 2, title: 'Maahi Ve', movieId: 26 },
    { id: 3, title: 'Tu Kuja Mun Kuja', movieId: 26 },
    { id: 4, title: 'Sooha Saaha', movieId: 26 },
    { id: 5, title: 'Kahaan Hoon Main', movieId: 26 },
    { id: 6, title: 'Heera', movieId: 26 },

 
    // 🎬 27. I (2015)
    { id: 1, title: 'Pookkalae Saatru Oyivedungal', movieId: 27 },
    { id: 2, title: 'Alia Alia', movieId: 27 },
    { id: 3, title: 'Mersalaayitten', movieId: 27 },
    { id: 4, title: 'Ladio', movieId: 27 },
    { id: 5, title: 'Ennodu Nee Irundhaal', movieId: 27 },

 
    // 🎬 28. OK Kanmani (2015)
    { id: 1, title: 'Mental Manadhil', movieId: 28 },
    { id: 2, title: 'Naane Varugiren', movieId: 28 },
    { id: 3, title: 'Paradhu sella va', movieId: 28 },
    { id: 4, title: 'Aye sinamika', movieId: 28 },
    { id: 5, title: 'Kaara Aattakkara', movieId: 28 },
    { id: 6, title: 'Theera Ulaa', movieId: 28 },
    { id: 7, title: 'Malargal Kaettaen', movieId: 28 },
    { id: 8, title: 'Maula Wa salim', movieId: 28 },

 
    // 🎬 29. Tamasha (2015)
    { id: 1, title: 'Matargashti', movieId: 29 },
    { id: 2, title: 'Safarnama', movieId: 29 },
    { id: 3, title: 'Agar Tum Saath Ho', movieId: 29 },
    { id: 4, title: 'Wat Wat Wat', movieId: 29 },
    { id: 5, title: 'Tu Koi Aur Hai', movieId: 29 },
    { id: 6, title: 'Heer Toh Badi Sad Hai', movieId: 29 },
    { id: 7, title: 'Chali Kahani', movieId: 29 },
    { id: 8, title: 'Paradae Da La Bastille', movieId: 29 },

 
    // 🎬 30. 24 (2016)
    { id: 1, title: 'Naan Un', movieId: 30 },
    { id: 2, title: 'Mei Nigara', movieId: 30 },
    { id: 3, title: 'Punnagaye', movieId: 30 },
    { id: 4, title: 'My twin brother', movieId: 30 },
    { id: 5, title: 'Aararoo', movieId: 30 },
    { id: 6, title: 'Kaalam Yen Kadhali', movieId: 30 },
 
    // 🎬 31. Kaatru Veliyidai (2017)
    { id: 1, title: 'Vaan Varuvaan', movieId: 31 },
    { id: 2, title: 'Nallai Allai', movieId: 31 },
    { id: 3, title: 'Saarattu Vandiyila', movieId: 31 },
    { id: 4, title: 'Azhagiye', movieId: 31 },
    { id: 5, title: 'Tango Kelaayo', movieId: 31 },
    { id: 6, title: 'Jugni', movieId: 31 },

 
    // 🎬 32. Mersal (2017)
    { id: 1, title: 'Aalaporaan Tamizhan', movieId: 32 },
    { id: 2, title: 'Neethanae', movieId: 32 },
    { id: 3, title: 'Mersal Arasan', movieId: 32 },
    { id: 4, title: 'Macho', movieId: 32 },
    { id: 5, title: 'Maayon (Intro BGM)', movieId: 32 },
 
    // 🎬 33. Chekka Chivantha Vaanam (2018)
    { id: 1, title: 'Hayathi', movieId: 33 },
    { id: 2, title: 'Bhoomi Bhoomi', movieId: 33 },
    { id: 3, title: 'Sevandhu Pochu Nenju', movieId: 33 },
    { id: 4, title: 'Mazhai Kuruvi', movieId: 33 },
    { id: 5, title: 'Kalla Kalavani', movieId: 33 },
    { id: 6, title: 'Madura Marikozhundhae', movieId: 33 },
    { id: 7, title: 'Praaptham', movieId: 33 },

 
    // 🎬 34. 2.0 (2018)
    { id: 1, title: 'Endhira Logathu Sundariye', movieId: 34 },
    { id: 2, title: 'Pullinangal', movieId: 34 },
    { id: 3, title: 'Rajali', movieId: 34 },
 
    // 🎬 35. Bigil (2019)
    { id: 1, title: 'Singappenney', movieId: 35 },
    { id: 2, title: 'Verithanam', movieId: 35 },
    { id: 3, title: 'Bigil Bigil Bigiluma', movieId: 35 },
    { id: 4, title: 'Maathare', movieId: 35 },
    { id: 5, title: 'Unakaga', movieId: 35 },
    { id: 6, title: 'Kaalame', movieId: 35 },
    { id: 7, title: 'Idharkuthaan', movieId: 35 },

 
    // 🎬 36. 99 Songs (2021)
    { id: 1, title: 'O Aashiqa', movieId: 36 },
    { id: 2, title: 'Sofia', movieId: 36 },
    { id: 3, title: 'Jwalamukhi', movieId: 36 },
    { id: 4, title: 'Veere Kadh De', movieId: 36 },
    { id: 5, title: 'Humnawaa', movieId: 36 },
    { id: 6, title: 'Soja Soja', movieId: 36 },
    { id: 7, title: 'Sai Shirdi Sai', movieId: 36 },
    { id: 8, title: 'O Mera Chand', movieId: 36 },
    { id: 9, title: 'Nayi Nayi', movieId: 36 },
    { id: 10, title: 'Gori Godh Bhari', movieId: 36 },
    { id: 11, title: 'The Oracle (Instrumental)', movieId: 36 },

 
    // 🎬 37. Ponniyin Selvan 1 (2022)
    { id: 1, title: 'Ponni Nadhi', movieId: 37 },
    { id: 2, title: 'Ratchasa Maamaniye', movieId: 37 },
    { id: 3, title: 'Devaralan Aattam', movieId: 37 },
    { id: 4, title: 'Sol', movieId: 37 },
    { id: 5, title: 'Alaikadal', movieId: 37 },
    { id: 6, title: 'Chola Chola', movieId: 37 },
 
    // 🎬 38. Ponniyin Selvan 2 (2023)
    { id: 1, title: 'Veera Raja Veera', movieId: 38 },
    { id: 2, title: 'Aga Naga', movieId: 38 },
    { id: 3, title: 'Shivoham', movieId: 38 },
    { id: 4, title: 'Chinnanjiru Nilave', movieId: 38 },
    { id: 5, title: 'Ilaiyor Soodaar', movieId: 38 },
    { id: 6, title: 'PS Anthem', movieId: 38 },

     // 🎬 39. Goat Life (2024)
     { id: 1, title: 'Omane', movieId: 39 },
     { id: 2, title: 'Periyone', movieId: 39 },
     { id: 3, title: 'Ishighfar', movieId: 39 },
     { id: 4, title: 'Benevolent Breeze(Instrumental)', movieId: 39 },
     { id: 5, title: 'Badaweih — Palestinian Folk Song', movieId: 39 },

     // 🎬 40. Thug Life
     { id: 1, title: 'Muthatha Mazlai', movieId: 40 },
     { id: 2, title: 'Jinguchaa', movieId: 40 },
     { id: 3, title: 'Sugar Baby', movieId: 40 },
     { id: 4, title: 'Vinveli Nayaga', movieId: 40 },
     { id: 5, title: 'Oh Maraa', movieId: 40 },
     { id: 6, title: 'Anju Vanna Poove', movieId: 40 },
     { id: 7, title: 'Engeyo', movieId: 40 }









  ];

  // ✅ GET ALL MOVIES
  getMovies(): Movie[] {
    return this.movies;
  }

  // ⭐ IMPORTANT (ADDED)
  // GET SINGLE MOVIE BY ID (FOR ALBUM PAGE)
  getMovieById(id: number): Movie | undefined {
    return this.movies.find(movie => movie.id === id);
  }

  // ✅ GET SONGS BY MOVIE ID
  getSongsByMovie(movieId: number): Song[] {
    return this.songs.filter(song => song.movieId === movieId);
  }
}