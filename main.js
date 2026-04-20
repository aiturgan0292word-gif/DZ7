const movies = [

  { title: "Breaking Bad", year: 2008, genre: "Crime", rating: 9.5, seasons: 5, duration: 47, finished: true, actors: ["Bryan Cranston", "Aaron Paul"], country: "USA" },

  { title: "Stranger Things", year: 2016, genre: "Sci-Fi", rating: 8.7, seasons: 4, duration: 50, finished: false, actors: ["Winona Ryder", "David Harbour"], country: "USA" },

  { title: "The Crown", year: 2016, genre: "Drama", rating: 8.6, seasons: 6, duration: 58, finished: true, actors: ["Claire Foy", "Olivia Colman"], country: "UK" },

  { title: "Dark", year: 2017, genre: "Thriller", rating: 8.7, seasons: 3, duration: 60, finished: true, actors: ["Louis Hofmann", "Lisa Vicari"], country: "Germany" },

  { title: "The Boys", year: 2019, genre: "Action", rating: 8.7, seasons: 3, duration: 60, finished: false, actors: ["Karl Urban", "Jack Quaid"], country: "USA" },

  { title: "Succession", year: 2018, genre: "Drama", rating: 8.9, seasons: 4, duration: 60, finished: true, actors: ["Brian Cox", "Jeremy Strong"], country: "USA" },

  { title: "The Bear", year: 2022, genre: "Comedy", rating: 8.6, seasons: 2, duration: 30, finished: false, actors: ["Jeremy Allen White", "Ayo Edebiri"], country: "USA" },

  { title: "Sopranos", year: 1999, genre: "Crime", rating: 9.2, seasons: 6, duration: 55, finished: true, actors: ["James Gandolfini", "Edie Falco"], country: "USA" },

  { title: "The Wire", year: 2002, genre: "Crime", rating: 9.3, seasons: 5, duration: 60, finished: true, actors: ["Dominic West", "Idris Elba"], country: "USA" },

  { title: "Chernobyl", year: 2019, genre: "History", rating: 9.4, seasons: 1, duration: 60, finished: true, actors: ["Jared Harris", "Stellan Skarsgård"], country: "UK" }

];




movies.forEach(item => {



  console.log(`${item.title} — рейтинг: ${item.rating}`);

});





const formattedList = movies.map(item => `${item.title} (${item.year}) — ${item.seasons} сезонов`);

console.log(formattedList);





const unfinishedMovies = movies.filter(item => !item.finished);

console.log(unfinishedMovies);





const longSeries = movies.find(item => item.seasons > 5);

console.log(longSeries);





const hasHighRating = movies.some(item => item.rating > 9);

console.log(hasHighRating);





const allAfter2000 = movies.every(item => item.year > 2000);

console.log(allAfter2000);




const averageRating = movies.reduce((acc, item) => acc + item.rating, 0) / movies.length;

console.log(averageRating);






const sortedByRating = [...movies].sort((a, b) => b.rating - a.rating);

console.log(sortedByRating);