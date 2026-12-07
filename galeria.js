const obrazyGalerii = [...document.querySelectorAll(".gallery .grupa img")];
const oknoPodgladu = document.querySelector("#myModal");
const obrazPodgladu = document.querySelector("#modalImage");
const przyciskZamknij = document.querySelector(".modal-close");
const przyciskPoprzednie = document.querySelector(".modal-prev");
const przyciskNastepne = document.querySelector(".modal-next");
let indeksObecnegoZdjecia = 0;

function pokazZdjecie(indeks) {
  indeksObecnegoZdjecia = (indeks + obrazyGalerii.length) % obrazyGalerii.length;
  const miniatura = obrazyGalerii[indeksObecnegoZdjecia];
  obrazPodgladu.src = miniatura.currentSrc || miniatura.src;
  obrazPodgladu.alt = miniatura.alt || "Powiększone zdjęcie z galerii";
}

function otworzPodglad(indeks) {
  pokazZdjecie(indeks);
  oknoPodgladu.classList.add("is-open");
  oknoPodgladu.setAttribute("aria-hidden", "false");
  document.body.classList.add("gallery-modal-open");
  przyciskZamknij.focus();
}

function zamknijPodglad() {
  oknoPodgladu.classList.remove("is-open");
  oknoPodgladu.setAttribute("aria-hidden", "true");
  document.body.classList.remove("gallery-modal-open");
  obrazPodgladu.removeAttribute("src");
  obrazyGalerii[indeksObecnegoZdjecia]?.focus();
}

obrazyGalerii.forEach((obraz, indeks) => {
  obraz.tabIndex = 0;
  obraz.addEventListener("click", () => otworzPodglad(indeks));
  obraz.addEventListener("keydown", zdarzenie => {
    if (zdarzenie.key === "Enter" || zdarzenie.key === " ") {
      zdarzenie.preventDefault();
      otworzPodglad(indeks);
    }
  });
});

przyciskZamknij.addEventListener("click", zamknijPodglad);
przyciskPoprzednie.addEventListener("click", () => pokazZdjecie(indeksObecnegoZdjecia - 1));
przyciskNastepne.addEventListener("click", () => pokazZdjecie(indeksObecnegoZdjecia + 1));

oknoPodgladu.addEventListener("click", zdarzenie => {
  if (zdarzenie.target === oknoPodgladu) zamknijPodglad();
});

document.addEventListener("keydown", zdarzenie => {
  if (!oknoPodgladu.classList.contains("is-open")) return;

  if (zdarzenie.key === "Escape") zamknijPodglad();
  if (zdarzenie.key === "ArrowLeft") pokazZdjecie(indeksObecnegoZdjecia - 1);
  if (zdarzenie.key === "ArrowRight") pokazZdjecie(indeksObecnegoZdjecia + 1);
});
