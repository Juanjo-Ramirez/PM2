export const htmlMovieCard = (movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("col", "movie-card", "m-5");
    movieCard.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title} Poster">
        <div class="movie-title">${movie.title}</div>
        <div class="movie-rating">Rating: ${movie.rate}</div>
        <div class="overlay">
        <div class="movie-info">
            <p><strong>Director:</strong> ${movie.director}</p>
            <p><strong>Año:</strong> ${movie.year}</p>
            <p><strong>Duración:</strong> ${movie.duration}</p>
            <p><strong>Género:</strong> ${movie.genre.join(", ")}</p>
            <button>Ver ahora</button>
        </div>
        </div>
    `;
    return movieCard;
};