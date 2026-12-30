async function laadtRecepten() {
  const grid = document.getElementById("recepten-grid");
  const aantal = document.getElementById("aantal-recepten");
  let recepten = [];

  try {
    const indexResponse = await fetch("recipes/index.json");
    if (!indexResponse.ok) throw new Error("index niet gevonden");
    const bestanden = await indexResponse.json();
    const geladen = await Promise.all(
      bestanden.map(async (bestand) => {
        const r = await fetch("recipes/" + bestand);
        if (!r.ok) return null;
        return await r.json();
      })
    );
    recepten = geladen.filter(Boolean);
  } catch (e) {
    grid.innerHTML = '<p class="fout">Kon recepten niet laden. Controleer of recipes/index.json bestaat.</p>';
    return;
  }

  function toonRecepten(lijst) {
    aantal.textContent = lijst.length + (lijst.length === 1 ? " recept" : " recepten");
    if (lijst.length === 0) {
      grid.innerHTML = '<p class="laden">Geen recepten gevonden.</p>';
      return;
    }
    grid.innerHTML = "";
    for (const recept of lijst) {
      const kaart = document.createElement("article");
      kaart.className = "recept-kaart";
      const ingredienten = (recept.ingredienten || []).join(", ");
      kaart.innerHTML =
        "<h2></h2>" +
        '<p class="meta">' +
          (recept.bereidingstijd_minuten ? recept.bereidingstijd_minuten + " min · " : "") +
          (recept.porties ? recept.porties + " porties" : "") +
        "</p>" +
        '<p class="ingredient-samenvatting"></p>';
      kaart.querySelector("h2").textContent = recept.titel || "Zonder titel";
      kaart.querySelector(".ingredient-samenvatting").textContent = ingredienten;
      kaart.addEventListener("click", () => toonModal(recept));
      grid.appendChild(kaart);
    }
  }

  toonRecepten(recepten);

  document.getElementById("zoekveld").addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase().trim();
    if (!term) { toonRecepten(recepten); return; }
    toonRecepten(recepten.filter((r) => {
      const inTitel = (r.titel || "").toLowerCase().includes(term);
      const inIngredient = (r.ingredienten || []).some((i) => i.toLowerCase().includes(term));
      return inTitel || inIngredient;
    }));
  });
}

function toonModal(recept) {
  const modal = document.getElementById("recept-modal");
  const body = document.getElementById("modal-body");

  const ingredienten = (recept.ingredienten || []).map((i) => "<li>" + escapeHtml(i) + "</li>").join("");
  const stappen = (recept.bereiding || []).map((s) => "<li>" + escapeHtml(s) + "</li>").join("");
  const bron = recept.bron
    ? '<p class="bron">Bron: <a href="' + escapeHtml(recept.bron) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(recept.bron) + "</a></p>"
    : "";

  body.innerHTML =
    "<h2>" + escapeHtml(recept.titel || "Zonder titel") + "</h2>" +
    '<p class="meta">' +
      (recept.bereidingstijd_minuten ? "⏱ " + recept.bereidingstijd_minuten + " minuten · " : "") +
      (recept.porties ? "🍽 " + recept.porties + " porties" : "") +
    "</p>" +
    "<h3>Ingrediënten</h3><ul>" + ingredienten + "</ul>" +
    "<h3>Bereiding</h3><ol>" + stappen + "</ol>" +
    bron;

  modal.hidden = false;
}

function escapeHtml(tekst) {
  const div = document.createElement("div");
  div.textContent = tekst == null ? "" : String(tekst);
  return div.innerHTML;
}

document.getElementById("sluit-modal").addEventListener("click", () => {
  document.getElementById("recept-modal").hidden = true;
});
document.getElementById("recept-modal").addEventListener("click", (e) => {
  if (e.target.id === "recept-modal") e.target.hidden = true;
});

laadtRecepten();
