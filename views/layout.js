// A cikk oldal közös váza: ugyanaz a menü és stílus, mint a főoldalon
const { navHtml } = require("./nav");

function oldalHtml({ cim, tartalom }) {
  return `<!DOCTYPE html>
<html lang="hu">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${cim}</title>
  <link rel="icon" href="/uploads/logo.png">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/css/cikk.css">
</head>
<body class="cikk-oldal">
  ${navHtml({ backLink: "/" })}
  <main class="cikk-torzs">
    ${tartalom}
  </main>
  <script src="/js/menu.js"></script>
</body>
</html>`;
}

module.exports = { oldalHtml };
