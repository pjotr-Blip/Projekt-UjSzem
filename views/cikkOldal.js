const { oldalHtml } = require("./layout");
const { formazDatum } = require("../utils/datum");

const KEP_MAPPA = "/uploads/";
const TARTALEK_KEP = "placeholder.png";

// Sötét átmenet a fejlécen, hogy a fehér cím mindig olvasható legyen
const FEJLEC_GRADIENS =
  "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.95) 100%)";

// A cikk szövegét bekezdésekre bontja (üres sorok mentén)
function bekezdesekreBont(szoveg) {
  if (!szoveg) return [];
  return szoveg
    .split(/\r?\n\s*\r?\n/)
    .map(bekezdes => bekezdes.trim())
    .filter(bekezdes => bekezdes.length > 0);
}

function bekezdesHtml(bekezdes, index) {
  const osztaly = index === 0 ? "cikk-bekezdes cikk-bekezdes--elso" : "cikk-bekezdes";
  return `<p class="${osztaly}">${bekezdes}</p>`;
}

function cikkOldal(cikk) {
  const kepUtvonal = cikk.kep_utvonal ? KEP_MAPPA + cikk.kep_utvonal : KEP_MAPPA + TARTALEK_KEP;
  const datum = formazDatum(cikk.publikalasi_ido);
  const bekezdesek = bekezdesekreBont(cikk.szoveg)
    .map(bekezdesHtml)
    .join("\n        ");

  const tartalom = `<article class="cikk">
      <header class="cikk-fejlec" style="background-image: ${FEJLEC_GRADIENS}, url('${kepUtvonal}');">
        <div class="cikk-fejlec-tartalom">
          ${datum ? `<p class="cikk-datum">${datum}</p>` : ""}
          <h1 class="cikk-cim">${cikk.cim}</h1>
        </div>
      </header>
      <div class="cikk-tartalom">
        ${bekezdesek}
      </div>
    </article>`;

  return oldalHtml({ cim: cikk.cim, tartalom });
}

module.exports = { cikkOldal };
