const { getMovies } = require("../modules/getMovies");
const { formJs } = require("../modules/form");


if(location.pathname.includes("form")){
    formJs();
} else if(location.pathname.includes("index")){
    getMovies();
}