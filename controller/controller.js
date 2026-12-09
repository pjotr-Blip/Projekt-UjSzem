const model = require("../model/model")
const { cikkOldal } = require("../views/cikkOldal")
const { hibaOldal } = require("../views/hibaOldal")

exports.cikkekListaz = async (req, res)=>{
    try  {
        const cikkek = await model.cikkekListaz()
        res.json(cikkek)
    } catch (h) {
        res.status(404).json({
            hiba: h.message
        })
    }
}

// A cikk teljes oldala: /cikk/:id
exports.cikkOldalMegjelenit = async (req, res)=>{
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).send(hibaOldal({ kod: 400, uzenet: "Hibas cikk azonosito" }))
    }

    try {
        const cikk = await model.cikkById(id)

        if (!cikk) {
            return res.status(404).send(hibaOldal({ kod: 404, uzenet: "A cikk nem talalhato" }))
        }

        res.send(cikkOldal(cikk))
    } catch (h) {
        res.status(500).send(hibaOldal({ kod: 500, uzenet: "Szerverhiba" }))
    }
}
