import { Movie } from './movie.js';

export class Repository {
    constructor() {
        this.movies = [];
    }

    createMovie({ title, year, director, duration, genre, rate, poster }) {
        const newMovie = new Movie(title, year, director, duration, genre, rate, poster);
        this.movies.push(newMovie);
    }
}