const API_KEY = "192e19b9";
const API_URL = "https://www.omdbapi.com/";

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const resultsSection = document.querySelector("#results-section");

const resultsTitle = document.querySelector("#results-title");
const resultCount = document.querySelector("#result-count");
const sortSelect = document.querySelector("#sort-select");
const searchResults = document.querySelector("#search-results");
const emptyState = document.querySelector("#empty-state");

const detailsDialog = document.querySelector("#details-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector("#dialog-close");

const pagination = document.querySelector("#pagination");
const prevPage = document.querySelector("#prev-page");
const nextPage = document.querySelector("#next-page");
const pageInfo = document.querySelector("#page-info");

const fallbackPoster = "./assets/default.png";

// application state
let currentMovies = [];
let currentSearchTerm = "";
let currentPage = 1;
let totalPages = 1;

// protect website from HTML injection and Cross-Site Scripting (XSS) attacks
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

// fetch movies from API
async function fetchMovies(searchTerm, page = 1) {
  try {
    const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${page}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.Response === "False") {
      currentMovies = [];
      currentPage = 1;
      totalPages = 1;

      displayResults([], searchTerm);
      updatePagination();
      return;
    }
    currentMovies = data.Search || [];
    currentSearchTerm = searchTerm;
    currentPage = page;

    totalPages = Math.ceil(Number(data.totalResults) / 10);

    displayResults(currentMovies, searchTerm, Number(data.totalResults));

    updatePagination();
  } catch (error) {
    console.error("Error fetching movies:", error);
  }

  //call renderMovies fuction
  // console.log(data.Search[0].Title);
  // renderMovies(currentMovies, moviesWrapper);
}
function moviesCard(movie) {
  const poster =
    movie.Poster && movie.Poster !== "N/A" ? movie.Poster : fallbackPoster;
  const title = escapeHTML(movie.Title);
  const year = escapeHTML(movie.Year || "Year unavailable");
  const type = escapeHTML(movie.Type || "Title");

  return `
    <article class="movie-card">
      <button class="poster-button" type="button" data-imdb-id="${movie.imdbID}" aria-label="View details for ${title}">
        <img src="${poster}" alt="${title} poster" 
             onerror="this.src='${fallbackPoster}'">
      </button>
      <h3 class="movie-title">${title}</h3>
      <p class="movie-meta">${year} · ${type}</p>
    </article>`;
}

function renderMovies(movies, target) {
  target.innerHTML = movies.map(moviesCard).join("");
}

// sorting function
function sortMovies(movies, sortType) {
  const sortedMovies = [...movies];

  switch (sortType) {
    case "az":
      return sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));

    case "za":
      return sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));

    case "newest":
      return sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));

    case "oldest":
      return sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));

    default:
      return sortedMovies;
  }
}
function filterMovies(event) {
  const sortType = event.target.value;
  // console.log(sortType);
  // console.log(currentMovies);
  const sortedMovies = sortMovies(currentMovies, sortType);

  renderMovies(sortedMovies, searchResults);
}
//Search form functionality
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchTerm = searchInput.value.trim();

  if (!searchTerm) {
    searchInput.focus();
    return;
  }

  fetchMovies(searchTerm, 1);
});

function displayResults(movies, searchTerm) {
  resultsSection.hidden = false;

  resultsTitle.textContent = searchTerm;

  resultCount.textContent = `${movies.length} movies found`;

  if (movies.length === 0) {
    emptyState.hidden = false;
    searchResults.innerHTML = "";
    return;
  }

  emptyState.hidden = true;

  renderMovies(movies, searchResults);
}
//dialog element
searchResults.addEventListener("click", function (event) {
  const poster = event.target.closest(".poster-button");

  if (!poster) return;

  const imdbID = poster.dataset.imdbId;
  // console.log(imdbID)
  fetchMovieDetails(imdbID);
});
//close button
dialogClose.addEventListener("click", function () {
  detailsDialog.close();
});
//close dialog by clicking outside also
detailsDialog.addEventListener("click", function (event) {
  if (event.target === detailsDialog) {
    detailsDialog.close();
  }
});
//fetch movie details
async function fetchMovieDetails(imdbID) {
  try {
    const response = await fetch(
      `${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`,
    );

    const movie = await response.json();

    dialogContent.innerHTML = `
      <div class="details-container">
        <img
          src="${movie.Poster !== "N/A" ? movie.Poster : "./assets/default.png"}"
          alt="${escapeHTML(movie.Title)}"
          onerror="this.src='${fallbackPoster}'"           
          class="details-poster"
        >

        <div class="details-info">
          <h2>${escapeHTML(movie.Title)}</h2>
          <p><strong>Year:</strong> ${escapeHTML(movie.Year)}</p>
          <p><strong>Rated:</strong> ${escapeHTML(movie.Rated)}</p>
          <p><strong>Released:</strong> ${escapeHTML(movie.Released)}</p>
          <p><strong>Runtime:</strong> ${escapeHTML(movie.Runtime)}</p>
          <p><strong>Genre:</strong> ${escapeHTML(movie.Genre)}</p>
          <p><strong>Director:</strong> ${escapeHTML(movie.Director)}</p>
          <p><strong>Actors:</strong> ${escapeHTML(movie.Actors)}</p>
          <p><strong>IMDb Rating:</strong> ${escapeHTML(movie.imdbRating)}</p>
          <p><strong>Plot:</strong> ${escapeHTML(movie.Plot)}</p>
        </div>
      </div>
    `;

    detailsDialog.showModal();
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
//paginationn
function updatePagination() {
  pagination.hidden = totalPages <= 1;

  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

  prevPage.disabled = currentPage === 1;

  nextPage.disabled = currentPage === totalPages;
}

//add pre and next functionality
prevPage.addEventListener("click", () => {
  if (currentPage > 1) {
    fetchMovies(currentSearchTerm, currentPage - 1);
  }
});

nextPage.addEventListener("click", () => {
  if (currentPage < totalPages) {
    fetchMovies(currentSearchTerm, currentPage + 1);
  }
});

fetchMovies();
