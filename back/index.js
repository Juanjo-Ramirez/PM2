const app = require("./src/server")
const { dbConnection } = require("./src/DBconfig/db")


dbConnection()
    .then(()=> {
        console.log("Conexión con la base de datos establecida")
        app.listen(3000, ()=> {
            console.log("Servidor escuchando en el puerto 3000")
        })
    })
    .catch((err)=> {
        console.log(err)
    })
