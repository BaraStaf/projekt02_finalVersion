/* ---------- SCROLL BTN ---------- */
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- MOVIE FILTR ---------- */
const selectFilter = document.getElementById("movieFilter");
const moviesContainer = document.getElementById("moviesContainer");

// Funkce pro načtení filmů z API
async function loadMovies(query) {
  if (!moviesContainer) return;

  moviesContainer.innerHTML = "Načítám filmy...";

  try {
    const url = query
      ? `https://api.tvmaze.com/search/shows?q=${query}`
      : `https://api.tvmaze.com/shows`;

    const response = await fetch(url);
    let data = await response.json();

    if (!query) {
      // Random filmy při startu
      data = data.sort(() => 0.5 - Math.random()).slice(0, 8);
      data = data.map((show) => ({ show }));
    }

    if (data.length === 0) {
      moviesContainer.innerHTML = "<p>Nebyly nalezeny žádné filmy.</p>";
      return;
    }

    moviesContainer.innerHTML = "";
    data.forEach((item) => {
      const show = item.show;
      const imgSrc = show.image
        ? show.image.medium
        : "https://via.placeholder.com/210x295?text=No+Image";
      const movieDiv = document.createElement("div");
      movieDiv.classList.add("movie-card");
      movieDiv.innerHTML = `<img src="${imgSrc}" alt="${show.name}" title="${show.name}">`;
      moviesContainer.appendChild(movieDiv);
    });
  } catch (error) {
    moviesContainer.innerHTML = "<p>Chyba při načítání filmů.</p>";
    console.error(error);
  }
}

// random filmy při startu
window.addEventListener("DOMContentLoaded", () => {
  loadMovies(); // bez query = náhodné filmy
});

// Při změně selectu načti nové filmy
if (selectFilter) {
  selectFilter.addEventListener("change", () => {
    loadMovies(selectFilter.value);
    selectFilter.options[0].disabled = true; // zablokuje "Vyberte film"
  });
}
