const btn = document.getElementById("btn");
//console.log(btn);
const apiKey = "d94c084d";
const movieList = document.querySelector(".movieList");

//console.log(inputMovie);
async function getMovieData(movieName) {
  try {
    const response = await fetch(
      `http://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`
    );
    const data = await response.json(); //converts json format to JS object
    const movies = data.Search;

    movieList.innerHTML = "";

    // for (let i = 0; i < movies.length; i++) {
    //   console.log(movies[i]);
    //   const card = document.createElement("div");
    //   card.className = "card";
    //   const title = document.createElement("h1");
    //   title.textContent = movies[i].Title;
    //   card.appendChild(title);
    //   const moviePoster = document.createElement("img");
    //   moviePoster.src = movies[i].Poster;
    //   card.appendChild(moviePoster);
    //   const releaseYear = document.createElement("h6");
    //   releaseYear.textContent = movies[i].Year;
    //   card.appendChild(releaseYear);
    //   movieList.appendChild(card);
    // }

    movies.map((item) => {
      const card = document.createElement("div");
      const title = document.createElement("h1");
      title.textContent = item.Title;
      card.appendChild(title);
      const moviePoster = document.createElement("img");
      moviePoster.src = item.Poster;
      card.appendChild(moviePoster);
      const releaseYear = document.createElement("p");
      releaseYear.textContent = item.Year;
      card.appendChild(releaseYear);
      movieList.appendChild(card);
    });
  } catch (err) {
    console.log(err);
  }
}

btn.addEventListener("click", () => {
  const inputMovie = document.querySelector("#movieName").value;
  //console.log(inputMovie);
  if (inputMovie === "") {
    alert("Oie movie name patha");
  } else {
    getMovieData(inputMovie);
  }
});
