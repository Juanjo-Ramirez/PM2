const { Movie } = require("../models/Movies")

const getMovieService = async() => {
    // Transformar los objetos en instancias de la clase Movie
    return await Movie.find()
}

const getMovieById = async (id) => {
    return await Movie.findById(id)
}

const createdMovieService = async(info) => {
    return await Movie.create(info)
}

module.exports = {
    getMovieService,
    getMovieById,
    createdMovieService
};

