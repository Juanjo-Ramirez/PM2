import { htmlMovieCard } from './htmlMovieCard.js';

export const refresh = (repository) => {
    const content = document.getElementById("content");
    content.innerHTML = "";
    repository.movies.forEach((movie) => {
    const movieCard = htmlMovieCard(movie);
    content?.appendChild(movieCard);
    });
};