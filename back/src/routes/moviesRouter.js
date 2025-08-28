const { Router } = require("express")
const { getMovieIdController, getMoviesController, createdMovieController } = require("../controllers/moviesController")
const { infoValidationMovieMid } = require("../middlewares")


const moviesRouter = Router()

moviesRouter.get("/", getMoviesController)
moviesRouter.get("/:id", getMovieIdController)
moviesRouter.post("/", infoValidationMovieMid ,createdMovieController)

module.exports = {
    moviesRouter
}