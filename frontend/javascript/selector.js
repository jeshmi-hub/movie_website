const apiKey = "d94c084d";

const btn = document.getElementById("btn");
const container = document.querySelector(".container");
//console.log(container);
async function getData(movieName) {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`
  );
  const data = await response.json(); //it converts json format to JavaScript Object
  const movies = data.Search;
  console.log(movies);

  for (let i = 0; i < movies.length; i++) {
    const card = document.createElement("div");
    const title = document.createElement("h1");
    title.textContent = movies[i].Title;
    card.appendChild(title);
    const year = document.createElement("p");
    year.textContent = movies[i].Year;
    card.appendChild(year);
    const poster = document.createElement("img");
    poster.src = movies[i].Poster;
    card.appendChild(poster);
    const genre = document.createElement("p");
    genre.textContent = movies[i].Type;
    card.appendChild(genre);
    container.appendChild(card);
  }
  //title.textContent =
}

btn.addEventListener("click", () => {
  const movieName = document.getElementById("movieName").value;
  getData(movieName);
});
