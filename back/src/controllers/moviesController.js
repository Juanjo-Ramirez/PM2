const { getMovieService, getMovieById, createdMovieService } = require("../services")

const getMoviesController = async (req,res) => {
    try {
        const response = await getMovieService();
        res.status(200).json({
            message: "Aquí van todas las películas",
            data: response,
        })
    } catch (error) {
        res.status(400).json({
            message: error.message,
        })
    }
}

const getMovieIdController = async(req,res) => {
    const { id } = req.params

    try {
        const response = await getMovieById(id)
        res.status(200).json({
            message: "Película encontrada",
            data: response
        })
    } catch (error) {
        res.status(400).json({
            message: error.message,
        })
    }
}

const createdMovieController = async (req,res) => {
    try {
        const response = await createdMovieService(req.body)
        res.status(201).json({
            message: "Película creada con éxito",
            data: response,
        })
    } catch (error) {
        res.status(400).json({
            message: error.message,
        })
    }
}

module.exports = {
    getMoviesController,
    getMovieIdController,
    createdMovieController
}