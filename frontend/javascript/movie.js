/*const apiKey = "d94c084d";
const btn = document.getElementById("btn");
const movieList = document.getElementById("movieList");

async function fetchMovieData(movieName) {
  const response = await fetch(
    `http://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`
  );
  const data = await response.json();
  const movies = data.Search;
  for (let i = 0; i < movies.length; i++) {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h1");
    title.textContent = movies[i].Title;
    card.appendChild(title);
    const image = document.createElement("img");
    image.src = movies[i].Poster;
    card.appendChild(image);
    const year = document.createElement("h3");
    year.textContent = movies[i].Year;
    card.appendChild(year);
    movieList.appendChild(card);
  }

  movieList.innerHTML = "";

  movies.map((item) => {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h1");
    title.textContent = item.Title;
    card.appendChild(title);
    const image = document.createElement("img");
    image.src = item.Poster;
    card.appendChild(image);
    const year = document.createElement("h3");
    year.textContent = item.Year;
    card.appendChild(year);
    movieList.appendChild(card);
  });
}

btn.addEventListener("click", () => {
  const movieName = document.getElementById("inputMovie").value;
  if (movieName === "") {
    alert("Enter a movie name");
  }
  console.log(movieName);
  fetchMovieData(movieName);
});*/

const btn = document.getElementById("btn");
console.log(btn.innerHTML);
