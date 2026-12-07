// Ustaw false, aby wyłączyć śnieg i wszystkie ozdoby świąteczne.
const czyTrybSwiatecznyAktywny = true;

const naglowekStrony = document.querySelector(".site-header");

if (naglowekStrony) {
  const dopasujMiejscePodNaglowkiem = () => {
    document.body.style.paddingTop = `${naglowekStrony.getBoundingClientRect().height}px`;
  };

  dopasujMiejscePodNaglowkiem();

  if ("ResizeObserver" in window) {
    const obserwatorNaglowka = new ResizeObserver(dopasujMiejscePodNaglowkiem);
    obserwatorNaglowka.observe(naglowekStrony);
  } else {
    window.addEventListener("resize", dopasujMiejscePodNaglowkiem);
  }
}

const stronyGlowne = [
  "home-page",
  "download-page",
  "info-page",
  "gallery-page"
];

const czyStronaS6 = document.querySelector(".site-header") && document.querySelector(".site-footer-frame");

if (czyTrybSwiatecznyAktywny && czyStronaS6) {
  document.body.classList.add("tryb-swiateczny");

  const marka = naglowekStrony.querySelector(".brand");
  const nazwaMarki = marka && Array.from(marka.children).find(element => element.tagName === "SPAN");

  if (marka && nazwaMarki) {
    const tekstMarki = document.createElement("span");
    const napisSwiateczny = document.createElement("small");

    tekstMarki.className = "brand-copy";
    napisSwiateczny.className = "brand-holiday";
    napisSwiateczny.textContent = "Wesołych Świąt!";
    marka.replaceChild(tekstMarki, nazwaMarki);
    tekstMarki.append(nazwaMarki, napisSwiateczny);
  }

  const czyJednaZCzterechGlowych = stronyGlowne.some(klasa => document.body.classList.contains(klasa)) &&
    !document.body.classList.contains("old-changes-page");

  if (!czyJednaZCzterechGlowych) {
    document.body.classList.add("snieg-subtelny");
  }

  const ramkaStopki = document.querySelector(".site-footer-frame");

  if (ramkaStopki) {
    const wlaczOzdobeStopki = () => {
      ramkaStopki.contentWindow?.postMessage({ typ: "tryb-swiateczny", aktywny: true }, "*");
    };

    ramkaStopki.addEventListener("load", wlaczOzdobeStopki, { once: true });
    window.setTimeout(wlaczOzdobeStopki, 0);
  }

  const kontenerSniegu = document.createElement("div");
  kontenerSniegu.className = "snieg-kontener";
  kontenerSniegu.setAttribute("aria-hidden", "true");
  document.body.appendChild(kontenerSniegu);

  function utworzPlatekSniegu() {
    const platekSniegu = document.createElement("span");
    const grafikaSniegu = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const rozmiarEkranowy = Math.random() * 14 + 10;
    const czasLotu = Math.random() * 7 + 10;
    const czasObrotu = Math.random() * 5 + 4;
    const przesuniecieEkranowe = (Math.random() * 2 - 1) * 100;

    platekSniegu.className = "platek-sniegu";
    platekSniegu.style.left = `${Math.random() * 100}vw`;
    platekSniegu.style.setProperty("--czas-lotu", `${czasLotu}s`);
    platekSniegu.style.setProperty("--czas-obrotu", `${czasObrotu}s`);
    platekSniegu.dataset.rozmiarEkranowy = rozmiarEkranowy;
    platekSniegu.dataset.przesuniecieEkranowe = przesuniecieEkranowe;
    przeliczRozmiarPlatka(platekSniegu);

    grafikaSniegu.setAttribute("viewBox", "0 0 24 24");
    grafikaSniegu.setAttribute("focusable", "false");
    grafikaSniegu.innerHTML = `
      <path d="M12 1v22M2.5 6.5l19 11M21.5 6.5l-19 11" />
      <path d="m8.8 4.2 3.2 2 3.2-2M8.8 19.8l3.2-2 3.2 2M3.3 10.1l3.5-.2.5-3.5M20.7 13.9l-3.5.2-.5 3.5M17.2 6.4l.5 3.5 3.5.2M6.8 17.6l-.5-3.5-3.5-.2" />
    `;

    platekSniegu.appendChild(grafikaSniegu);
    platekSniegu.addEventListener("animationend", zdarzenie => {
      if (zdarzenie.target === platekSniegu) {
        platekSniegu.remove();
      }
    });
    kontenerSniegu.appendChild(platekSniegu);
  }

  function przeliczRozmiarPlatka(platekSniegu) {
    const skalaEkranu = window.devicePixelRatio || 1;
    const rozmiar = Number(platekSniegu.dataset.rozmiarEkranowy) / skalaEkranu;
    const przesuniecie = Number(platekSniegu.dataset.przesuniecieEkranowe) / skalaEkranu;

    platekSniegu.style.setProperty("--rozmiar-platka", `${rozmiar}px`);
    platekSniegu.style.setProperty("--poczatek-platka", `${-rozmiar}px`);
    platekSniegu.style.setProperty("--przesuniecie-platka", `${przesuniecie}px`);
  }

  function przeliczRozmiaryPlatkow() {
    kontenerSniegu.querySelectorAll(".platek-sniegu").forEach(przeliczRozmiarPlatka);
  }

  window.addEventListener("resize", przeliczRozmiaryPlatkow);
  window.visualViewport?.addEventListener("resize", przeliczRozmiaryPlatkow);

  function zaplanujPlatek() {
    utworzPlatekSniegu();
    window.setTimeout(zaplanujPlatek, 450);
  }

  zaplanujPlatek();
}
