document.addEventListener("DOMContentLoaded", async () => {
  const track = document.getElementById("slidy-kartya"); // must be the .slider-track element
  const SPEED = 1; // px per frame

  // 1. load and render the cards (your original code)
  const adatok = await fetch("/api/cikkek");
  const cikkek = await adatok.json();

track.innerHTML = cikkek.map(cikk => `
    <div class="card" role="link" tabindex="0" data-href="/cikk/${cikk.id}" style="background-image: linear-gradient(to bottom, rgba(0,0,0,0) 20%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.95) 100%), url('../uploads/${cikk.kep_utvonal}');">
      <h2 class="slider-container">${cikk.cim}</h2>
    </div>
  `).join("");

  // A teljes kártya kattintható: írd be a kártya data-href="" attribútumába a célt
  function goToCardHref(card) {
    const href = card.dataset.href;
    if (href) window.location.href = href;
  }

  track.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (card) goToCardHref(card);
  });

  track.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".card");
    if (!card) return;
    event.preventDefault();
    goToCardHref(card);
  });

  if (cikkek.length === 0) return;

  // 2. wait for fonts so the card heights are measured correctly
  await document.fonts.ready;

  // 3. infinite loop setup
  const originals = [...track.children];

  // clone one set to measure the exact height of a set
  originals.forEach(c => track.appendChild(c.cloneNode(true)));
  const setHeight = track.children[originals.length].offsetTop - track.children[0].offsetTop;

  // add enough extra sets so there is always content below the view
  const extra = Math.ceil(track.clientHeight / setHeight);
  for (let i = 0; i < extra; i++) {
    originals.forEach(c => track.appendChild(c.cloneNode(true)));
  }

  let pos = track.scrollTop = setHeight; // start in the 2nd set

  // Állj meg, ha az egér a kártyák felett van, vagy fókusz van egy kártyán
  function isPaused() {
    return track.matches(":hover") || track.contains(document.activeElement);
  }

  function wrap() {
    if (track.scrollTop >= setHeight * 2) track.scrollTop -= setHeight;
    else if (track.scrollTop < setHeight) track.scrollTop += setHeight;
    pos = track.scrollTop;
  }

  // manual scrolling: keep position in sync and loop
  track.addEventListener("scroll", wrap);

  // auto scrolling
  function tick() {
    if (!isPaused()) {
      pos += SPEED;
      track.scrollTop = pos;
      wrap();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});
