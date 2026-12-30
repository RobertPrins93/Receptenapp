# Receptenapp

Een statische website waarop recepten van verschillende websites in **één uniform formaat** worden opgeslagen en getoond. De site draait gratis op **GitHub Pages** — er is geen server, geen database en er worden geen API-sleutels in de client opgeslagen.

## Uniform receptformaat

Elk recept is een JSON-bestand in `recipes/` met deze vaste structuur:

```json
{
  "id": "pasta-carbonara",
  "titel": "Pasta carbonara",
  "bron": "https://voorbeeld.nl/recept",
  "porties": 4,
  "bereidingstijd_minuten": 20,
  "ingredienten": ["400 g spaghetti", "..."],
  "bereiding": ["Kook de pasta...", "..."],
  "toegevoegd_op": "2025-01-01"
}
```

De lijst met recepten staat in `recipes/index.json`.

## Website bekijken

Zet GitHub Pages aan via **Settings → Pages → Source: Deploy from a branch → main / (root)**. De site is daarna bereikbaar op `https://<jouw-github-naam>.github.io/Receptenapp/`.

## Recept toevoegen

1. Ga naar de pagina **Recept uploaden** op de site.
2. Vul het formulier in — de site genereert automatisch het uniforme JSON-bestand.
3. Download het bestand of maak direct een **pull request** aan op GitHub (je logt zelf in bij GitHub).
4. Na het mergen van de PR én het bijwerken van `recipes/index.json` verschijnt het recept automatisch op de site.

## Recept van een andere website importeren (via AI)

Stuur de URL of de tekst van het recept naar de AI-assistent. Die zet het om naar bovenstaand uniform JSON-formaat, waarna je het via de uploadpagina toevoegt.

## Beveiliging

- Alles is statisch: bezoekers kunnen alleen lezen.
- Uploads gaan via pull requests, dus met je eigen GitHub-account en -rechten.
- Geen secrets, tokens of database-credentials in de code.
