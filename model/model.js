const mysql = require("mysql2/promise")

//adatbázis kapcsolat létrehozása:
const kapcsolat = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "ujszem_projekt"
})

module.exports = {
        cikkekListaz: async () =>{
        const [sorok] = await kapcsolat.query(
            `select id, cim, LEFT(szoveg, 350) as Leiras, kep_utvonal from cikkek;`
        )
        return sorok
    },

    // egy cikk teljes tartalma a cikk oldalhoz
    cikkById: async (id) =>{
        const [sorok] = await kapcsolat.query(
            `select id, cim, szoveg, kep_utvonal, publikalasi_ido
             from cikkek
             where id = ?;`,
            [id]
        )
        return sorok[0] || null
    },

    cikkByTema: async (tema) =>{
        const [sorok] = await kapcsolat.query(
            `
                select cikkek.id, cikkek.cim, cikkek.temaid, temak.tema_nev from cikkek, temak
                where cikkek.temaid like temak.id and temak.tema_nev like "?"
            `
        )
    }
}
