const express = require("express")
const router = require("./routes")
const cors = require("cors")
class App {
    constructor(){
        this.server = express()
        // PERMITINDO O ACESSO A ROTA APARTIR DESTA URL
        // this.server.use(cors({ origin: 'http://127.0.0.1:5500' }))
        // PERMITINDO O ACESSO A ROTA APARTIR DE QUALQUER URL
        this.server.use(cors())
        this.server.use(express.json())
        this.server.use(router)
    }
}

module.exports = new App().server