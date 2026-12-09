// A felső menü minden oldalon ugyanaz (abszolút útvonalakkal, hogy bármelyik oldalon működjön).
// Ha backLink van megadva, a logó helyére "vissza a főoldalra" gomb kerül (nyíl ikonnal).
const MENU_LINKS = [
  { href: "/#film", cimke: "film", kep: "icons8-movie-projector-50.png" },
  { href: "/#praxis", cimke: "praxis", kep: "icons8-charity-50.png" },
  { href: "/#think", cimke: "think", kep: "icons8-think-48.png" },
  { href: "/#passion", cimke: "passion", kep: "icons8-flame-48.png" },
  { href: "/#programs", cimke: "programs", kep: "icons8-list-48.png" }
];

function menuLinkHtml({ href, cimke, kep }) {
  return `<li><a href="${href}" data-label="${cimke}"><img src="/uploads/${kep}" alt="${cimke}"></a></li>`;
}

function logoCubeHtml(hatsoTartalom) {
  return `<span class="logo-cube" aria-hidden="true">
        <span class="cube-face cube-face--front"><img src="/uploads/logo.png" alt=""></span>
        <span class="cube-face cube-face--back">${hatsoTartalom}</span>
      </span>`;
}

function navHtml({ backLink = null } = {}) {
  if (backLink) {
    return `<nav class="site-menu" aria-label="Main navigation">
    <a class="menu-toggle" href="${backLink}" aria-label="Vissza a fooldalra" aria-expanded="false" aria-controls="site-dropdown">
      ${logoCubeHtml('<img src="/uploads/icons8-arrow-left-64.png" alt="">')}
    </a>
    <ul class="dropdown" id="site-dropdown">
      ${MENU_LINKS.map(menuLinkHtml).join("\n      ")}
    </ul>
  </nav>`;
  }

  return `<nav class="site-menu" aria-label="Main navigation">
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-dropdown">
      ${logoCubeHtml('<img src="/uploads/hamburgerMenu.png" alt="Menu">')}
      <span class="sr-only">Open menu</span>
    </button>
    <ul class="dropdown" id="site-dropdown">
      ${MENU_LINKS.map(menuLinkHtml).join("\n      ")}
    </ul>
  </nav>`;
}

module.exports = { navHtml };
