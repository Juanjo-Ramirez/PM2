const axios = require('axios');

const formJs = () => {

    document.getElementById("clear-form").addEventListener("click", () => {
        const inputs = document.querySelectorAll("#movie-form input");
        inputs.forEach((input) => (input.value = ""));
    });

    document.getElementById("movie-form").addEventListener("submit", (event) => {
        event.preventDefault();

        const inputs = document.querySelectorAll("#movie-form input");
        let allFieldsFilled = true;
        const hours = document.getElementById('hours').value || '0';
        const minutes = document.getElementById('minutes').value || '0';
        const durationString = `${hours}h ${minutes}m`;

        document.getElementById('duration').value = durationString;

        inputs.forEach((input) => {
            if (input.type !== "checkbox" && input.value.trim() === "") {
                allFieldsFilled = false;
                input.style.border = "2px solid red";
                alert("Por favor, complete todos los campos.");
                return;
            } else {
                input.style.border = "";
            }
        });

        const genresChecked = document.querySelectorAll("#movie-form input[type='checkbox']:checked");
        if (genresChecked.length === 0) {
            allFieldsFilled = false;
            document.querySelectorAll("#movie-form input[type='checkbox']").forEach((checkbox) => {
                checkbox.style.border = "2px solid red";
            });
            return;
        } else {
            document.querySelectorAll("#movie-form input[type='checkbox']").forEach((checkbox) => {
                checkbox.style.border = "";
            });
        }
        if(allFieldsFilled) {
        const movieData = {
            poster: document.getElementById("poster").value,
            title: document.getElementById("title").value,
            rate: document.getElementById("rate").value,
            director: document.getElementById("director").value,
            year: document.getElementById("year").value,
            duration: document.getElementById("duration").value,
            genre: Array.from(genresChecked).map((checkbox) => checkbox.value)
        };

        axios.post("http://localhost:3000/movies", movieData)
            .then((response) => {
                alert("Película creada con éxito");
            })
            .catch((error) => {
                alert("Error al crear la película");
            });
        inputs.forEach((input) => (input.value = ""));
        }
    });
}

module.exports = {
    formJs
};