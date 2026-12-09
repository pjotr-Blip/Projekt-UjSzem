const { oldalHtml } = require("./layout");

function hibaOldal({ kod, uzenet }) {
  const tartalom = `<section class="hiba">
      <p class="hiba-kod">${kod}</p>
      <h1 class="hiba-cim">${uzenet}</h1>
      <a class="hiba-link" href="/">Vissza a főoldalra</a>
    </section>`;

  return oldalHtml({ cim: `${kod} – ${uzenet}`, tartalom });
}

module.exports = { hibaOldal };
