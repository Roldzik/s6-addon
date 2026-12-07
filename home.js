const listaPostow = document.querySelector("#post-list");
const plikiPostow = ["post1.html", "post2.html", "post3.html", "post4.html", "post5.html"];

function tekstZHtml(html) {
  const dokument = new DOMParser().parseFromString(html, "text/html");
  return (dokument.body.textContent || "").replace(/\s+/g, " ").trim();
}

function dataDoISO(data) {
  const czesci = data.split(".").map(Number);
  if (czesci.length !== 3 || czesci.some(Number.isNaN)) return "";
  const [dzien, miesiac, rok] = czesci;
  return `${rok}-${String(miesiac).padStart(2, "0")}-${String(dzien).padStart(2, "0")}`;
}

async function odczytajPost(plik) {
  const odpowiedz = await fetch(`posty/${plik}`);
  if (!odpowiedz.ok) throw new Error(`Nie można odczytać pliku ${plik}`);

  const html = await odpowiedz.text();
  const dokument = new DOMParser().parseFromString(html, "text/html");
  const trescPosta = dokument.querySelector(".post-content, .post") || dokument.body;
  const elementDaty = trescPosta.querySelector(".post-date, h5");
  const elementTypu = trescPosta.querySelector(".post-type, h3");
  const akapit = trescPosta.querySelector(".post-description, p:not(.post-date):not(.post-type)");
  const pierwszeZdjecie = trescPosta.querySelector(".post-gallery img, img");
  const sciezkaZdjecia = pierwszeZdjecie?.getAttribute("src") || "../s6_add.jpg";
  const zdjecieNaGlownej = sciezkaZdjecia.replace(/^\.\.\//, "");

  return {
    plik,
    data: elementDaty?.textContent.trim() || "",
    typ: elementTypu?.textContent.trim() || "Ogólne",
    tytul: trescPosta.querySelector("h1")?.textContent.trim() || "",
    skrot: tekstZHtml(akapit?.innerHTML || "Otwórz wpis, aby przeczytać więcej."),
    zdjecie: zdjecieNaGlownej,
    opisZdjecia: pierwszeZdjecie?.getAttribute("alt") || "",
    dataISO: dataDoISO(elementDaty?.textContent.trim() || "")
  };
}

function utworzKartePosta(post) {
  const karta = document.createElement("article");
  karta.className = "post-card";

  const link = document.createElement("a");
  link.href = `posty/${post.plik}`;

  const obraz = document.createElement("img");
  obraz.src = post.zdjecie;
  obraz.alt = post.opisZdjecia;
  obraz.loading = "lazy";
  obraz.decoding = "async";

  const tresc = document.createElement("div");
  tresc.className = "post-card-body";

  const metadane = document.createElement("div");
  metadane.className = "post-meta";

  const typ = document.createElement("span");
  typ.className = "post-category";
  typ.textContent = post.typ;

  const data = document.createElement("time");
  data.dateTime = post.dataISO;
  data.textContent = post.data;
  metadane.append(typ, data);

  const tytul = document.createElement("h3");
  tytul.textContent = post.tytul;

  const skrot = document.createElement("p");
  skrot.textContent = post.skrot.length > 80
    ? `${post.skrot.slice(0, 77).trim()}…`
    : post.skrot;

  tresc.append(metadane, tytul, skrot);
  link.append(obraz, tresc);
  karta.append(link);
  return karta;
}

function utworzKarteArchiwum() {
  const karta = document.createElement("article");
  karta.className = "older-post-card";
  karta.innerHTML = `
    <a href="posty/postold.html">
      <span class="older-post-label">Archiwum aktualności</span>
      <div>
        <h3>Starsze wpisy</h3>
        <p>Zobacz wcześniejsze informacje o wydaniach i postępach prac.</p>
      </div>
      <span class="older-post-link">Przejdź do archiwum <span aria-hidden="true">↗</span></span>
    </a>
  `;
  return karta;
}

Promise.all(plikiPostow.map(odczytajPost))
  .then(posty => {
    posty.sort((pierwszy, drugi) => drugi.dataISO.localeCompare(pierwszy.dataISO));
    const kartyPostow = posty.slice(0, 5).map(utworzKartePosta);
    listaPostow.replaceChildren(...kartyPostow, utworzKarteArchiwum());
  })
  .catch(blad => {
    console.error("Nie udało się wygenerować listy wpisów:", blad);
    listaPostow.innerHTML = '<p class="loading-note">Nie udało się wczytać postów. Otwórz stronę przez GitHub Pages lub serwer WWW.</p>';
  });
