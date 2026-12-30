function maakSlug(titel) {
  return titel
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "recept";
}

function maakReceptJson() {
  const titel = document.getElementById("titel").value.trim();
  const bron = document.getElementById("bron").value.trim();
  const porties = parseInt(document.getElementById("porties").value, 10);
  const tijd = parseInt(document.getElementById("tijd").value, 10);
  const ingredienten = document.getElementById("ingredienten").value
    .split("\n").map((r) => r.trim()).filter(Boolean);
  const bereiding = document.getElementById("bereiding").value
    .split("\n").map((r) => r.trim()).filter(Boolean);

  const recept = {
    id: maakSlug(titel),
    titel: titel,
    bron: bron || null,
    porties: isNaN(porties) ? null : porties,
    bereidingstijd_minuten: isNaN(tijd) ? null : tijd,
    ingredienten: ingredienten,
    bereiding: bereiding,
    toegevoegd_op: new Date().toISOString().slice(0, 10)
  };
  return recept;
}

document.getElementById("recept-formulier").addEventListener("submit", (e) => {
  e.preventDefault();
  const recept = maakReceptJson();
  const json = JSON.stringify(recept, null, 2);
  const bestandsnaam = recept.id + ".json";

  document.getElementById("json-preview").textContent = json;
  document.getElementById("preview-blok").hidden = false;

  document.getElementById("kopieer-knop").onclick = async () => {
    await navigator.clipboard.writeText(json);
    document.getElementById("kopieer-knop").textContent = "✅ Gekopieerd!";
  };

  document.getElementById("download-knop").onclick = () => {
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = bestandsnaam;
    a.click();
    URL.revokeObjectURL(url);
  };

  const githubUrl =
    "https://github.com/RobertPrins93/Receptenapp/new/main/recipes" +
    "?filename=" + encodeURIComponent(bestandsnaam) +
    "&value=" + encodeURIComponent(json);
  document.getElementById("github-knop").href = githubUrl;

  document.getElementById("preview-blok").scrollIntoView({ behavior: "smooth" });
});
