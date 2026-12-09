// Dátum megjelenítése magyar formában: "2026. szeptember 1."
const datumFormaz = new Intl.DateTimeFormat("hu-HU", {
  year: "numeric",
  month: "long",
  day: "numeric"
});

function formazDatum(ertek) {
  if (!ertek) return "";
  const datum = ertek instanceof Date ? ertek : new Date(ertek);
  if (Number.isNaN(datum.getTime())) return "";
  return datumFormaz.format(datum);
}

module.exports = { formazDatum };
