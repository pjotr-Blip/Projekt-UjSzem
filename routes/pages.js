// A felhasználónak megjelenő oldalak útvonalai (nem az API)
const express = require("express")
const controller = require("../controller/controller")

const router = express.Router()

// Egy cikk teljes oldala
router.get("/cikk/:id", controller.cikkOldalMegjelenit)

module.exports = router
