import { refresh } from './refresh.js';
import { Repository } from './repository.js';
import { fakeMovies } from './fakeMovies.js';

const axios = require('axios');

export const getMovies = async (repository) => {
    repository = new Repository();
    try {
        const response = await axios.get("http://localhost:3000/movies");
        const data = response.data.data;
        console.log("Data:", data);
        data.forEach((movieData) => repository.createMovie(movieData));
        refresh(repository);
    } catch (error) {
        const data = fakeMovies;
        data.forEach((movieData) => repository.createMovie(movieData));
        refresh(repository);
        console.error("Error fetching movies:", error);
    }
};
