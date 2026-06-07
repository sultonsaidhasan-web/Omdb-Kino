const API_KEY = "32be786a";
const API_URL = "http://www.omdbapi.com/?i=tt3896198&apikey=32be786a";



const elMovies = document.querySelector(".movies");
const elInput = document.querySelector(".search-input");
const elBtn = document.querySelector(".search-btn");
const elTheme = document.querySelector(".theme-btn");

const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close");

const modalImg = document.querySelector(".modal-img");
const modalTitle = document.querySelector(".modal-title");
const modalYear = document.querySelector(".modal-year");
const modalGenre = document.querySelector(".modal-genre");
const modalActors = document.querySelector(".modal-actors");
const modalPlot = document.querySelector(".modal-plot");

let fav = JSON.parse(localStorage.getItem("fav")) || [];

/* MOVIES */
async function getMovies(name = "Batman") {

    elMovies.innerHTML = skeleton();

    const res = await fetch(
        `https://www.omdbapi.com/?s=${name}&apikey=${API_KEY}`
    );

    const data = await res.json();

    if (data.Response === "False") {
        elMovies.innerHTML = "<h2>Movie not found 😢</h2>";
        return;
    }

    render(data.Search);
}

/* SKELETON */
function skeleton(){
    let html = "";
    for(let i=0;i<8;i++){
        html += `
        <div class="card">
            <div style="height:350px;background:#334155;animation:pulse 1s infinite;"></div>
        </div>`;
    }
    return html;
}

/* RENDER */
function render(arr){
    elMovies.innerHTML = "";

    arr.forEach(movie => {

        const liked = fav.includes(movie.imdbID);

        elMovies.innerHTML += `
        <div class="card">
            <img src="${movie.Poster}">
            <div class="info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>

                <div class="actions">
                    <button class="like" onclick="toggleFav('${movie.imdbID}')">
                        ${liked ? "❤️" : "🤍"}
                    </button>

                    <button class="details" onclick="openDetails('${movie.imdbID}')">
                        Details
                    </button>
                </div>
            </div>
        </div>`;
    });
}

/* DETAILS */
async function openDetails(id){

    const res = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
    );

    const data = await res.json();

    modal.classList.add("show");

    modalImg.src = data.Poster;
    modalTitle.textContent = data.Title;
    modalYear.textContent = data.Year;
    modalGenre.textContent = data.Genre;
    modalActors.textContent = data.Actors;
    modalPlot.textContent = data.Plot;
}

/* CLOSE */
closeBtn.onclick = () => modal.classList.remove("show");
modal.onclick = e => {
    if(e.target === modal) modal.classList.remove("show");
};

/* SEARCH */
elBtn.onclick = () => getMovies(elInput.value);

/* ENTER */
elInput.addEventListener("keydown", e => {
    if(e.key === "Enter") getMovies(elInput.value);
});

/* FAV */
function toggleFav(id){
    if(fav.includes(id)){
        fav = fav.filter(x => x !== id);
    } else {
        fav.push(id);
    }

    localStorage.setItem("fav", JSON.stringify(fav));
    getMovies(elInput.value || "Batman");
}

/* THEME */
elTheme.onclick = () => {
    document.body.classList.toggle("light");
};

/* START */
getMovies();