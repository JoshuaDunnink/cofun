# CoFun Spelend beter leren

Statische website voor CoFun, een organisatie die scholen helpt om slecht presterende hoogbegaafde leerlingen weer "aan" te krijgen. Gebouwd met [Astro 7](https://astro.build) en gewone CSS.

---

## Getting Started

### Vereisten

- **Node.js** ≥ 22 (aanbevolen: v22 LTS)
- **npm** ≥ 10

### Installatie

```bash
git clone <repository-url>
cd cofun
npm install
```

---

## Local Development

Start de ontwikkelserver:

```bash
npm run dev
# of
make dev
```

De site is beschikbaar op `http://localhost:4321`.

### Beschikbare scripts

| Commando          | Beschrijving                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start de lokale ontwikkelserver  |
| `npm run build`   | Bouw de site voor productie      |
| `npm run preview` | Preview de productiebuild lokaal |
| `npm run deploy:setup` | Sla FTP-credentials versleuteld op in je Windows-profiel |
| `npm run deploy`  | Zet een testversie online (PowerShell + WinSCP) |
| `npm run deploy:cmd` | Deploy via CMD wrapper          |
| `npm run format`  | Format code met Prettier         |
| `npm run lint`    | Controleer formatting            |

### Makefile

Je kunt ook `make` gebruiken:

```bash
make dev        # Ontwikkelserver
make build      # Productie-build
make preview    # Preview
make deploy     # Testversie naar Strato
make promote    # Back-up maken en live zetten
make clean      # Verwijder build-output
```

---

## Project Structure

```
cofun/
├── .copilot/             # AI system prompt
├── .github/workflows/    # GitHub Actions (FTP deploy)
├── docs/                 # Brand guidelines, content, assets
│   ├── assets/           # Logo's en iconen
│   ├── brand/            # Brand guidelines en kleurenpalet
│   └── content/          # Lesmateriaal (inspiratiebron)
├── public/               # Statische bestanden (images, favicon)
├── src/
│   ├── components/       # Herbruikbare Astro-componenten
│   ├── i18n/             # Vertalingen (NL/EN)
│   ├── layouts/          # Pagina-layouts
│   ├── pages/            # Pagina's (NL root, EN in /en/)
│   └── styles/           # CSS variabelen en global styles
├── astro.config.mjs      # Astro configuratie
├── package.json
├── tsconfig.json
├── Makefile
├── deploy.sh / .ps1      # Testversie online zetten
├── promote.sh / .ps1     # Back-up maken en live zetten
└── rollback.sh / .ps1    # Back-up terugzetten
```

---

## Building for Production

```bash
npm run build
```

De output verschijnt in `dist/`. Dit is de map die naar Strato wordt geüpload.

De webroot van cofun.nl is de map `/cofun/` op de server.

| Script     | Map op de server         | Adres                             |
| ---------- | ------------------------ | --------------------------------- |
| `deploy`   | `/cofun/__development/`  | https://cofun.nl/__development/   |
| `promote`  | `/cofun/`                | https://cofun.nl/                 |

De testversie wordt gebouwd met `DEPLOY_BASE=/__development/` en staat op `noindex`. Zie [PROMOTION_GUIDE.md](PROMOTION_GUIDE.md) voor live zetten en terugzetten.

---

## Deploying to Strato

### Automatisch (GitHub Actions)

De pipeline in `.github/workflows/deploy.yml` draait automatisch bij een push naar `main`.

**Secrets instellen in GitHub:**

1. Ga naar je repository → Settings → Secrets and variables → Actions
2. Voeg toe:
   - `FTP_HOST` je Strato FTP-hostnaam
   - `FTP_USER` je FTP-gebruikersnaam
   - `FTP_PASS` je FTP-wachtwoord

De workflow:

1. Checkout code
2. Installeert dependencies
3. Bouwt en test de site
4. Uploadt een testversie naar `/cofun/__development/` op Strato

### Handmatig op Windows (aanbevolen)

1. Installeer WinSCP als dat nog niet is gebeurd:

```powershell
winget install WinSCP.WinSCP
```

2. Sla de FTP-credentials versleuteld op in je Windows-profiel:

```powershell
npm run deploy:setup
```

3. Vul alleen de niet-gevoelige instellingen in `.env` in, bijvoorbeeld `FTP_HOST`.

4. Zet een testversie in `/cofun/__development/`:

```powershell
npm run deploy
```

`npm run deploy` bouwt de site altijd opnieuw voor de testmap. Bekijk een build lokaal met `npm run build` en `npm run preview`.

Of vanuit Command Prompt:

```cmd
npm run deploy:cmd
```

De credentials worden opgeslagen als een versleuteld CLIXML-bestand onder je Windows-profiel en niet in de repository.

### Handmatig met deploy.sh

```bash
cp .env.example .env
# Vul FTP_HOST in, en eventueel FTP_USER en FTP_PASS. Vereist: lftp en jq
# Staat je .env ergens anders? ENV_FILE=/pad/naar/.env ./deploy.sh
./deploy.sh
```

### Handmatig (FileZilla)

1. Open FileZilla
2. Verbind met je Strato FTP-server
3. Maak eerst een back-up van `/cofun/` en upload dan de inhoud van `dist/` naar `/cofun/`

---

## Environment Variables

Kopieer `.env.example` naar `.env` en vul je gegevens in:

```bash
cp .env.example .env
```

| Variabele        | Beschrijving                    |
| ---------------- | ------------------------------- |
| `FTP_HOST`       | Strato FTP-hostnaam             |
| `FTP_DEVELOPMENT_DIR` | Testmap (standaard: `/cofun/__development/`) |
| `FTP_PRODUCTION_DIR` | Webroot (standaard: `/cofun/`) |

**Let op:** `.env` staat in `.gitignore` en wordt nooit gecommit.

De Windows-scripts bewaren gebruikersnaam en wachtwoord in een versleuteld bestand in je profielmap. De scripts voor Mac en Linux lezen ze uit `.env` (`FTP_USER`, `FTP_PASS`) of vragen erom.

---

## Tweetaligheid (NL / EN)

- Hoofdtaal: **Nederlands** (root `/`), Engels onder `/en/`
- Alle teksten staan in `src/i18n/nl.ts` en `src/i18n/en.ts`. TypeScript geeft een fout als een Engelse tekst ontbreekt.

---

## Kwaliteitscontrole

| Commando        | Controleert                                                                  |
| --------------- | ---------------------------------------------------------------------------- |
| `npm run check` | Types in alle Astro- en TypeScript-bestanden                                 |
| `npm test`      | De build in `dist/`: links, metadata, hreflang, sitemap, structured data, alt |
| `npm run lint`  | Opmaak                                                                       |

Draai eerst `npm run build`; de tests lezen `dist/`. GitHub Actions voert `check` en `test` uit vóór elke deploy.

---

## Uitlegvideo

De bron staat in `media/cofun-aanpak/` (HyperFrames, HTML naar MP4). Opnieuw renderen, vanuit die map:

```bash
npx hyperframes render --quality delivery -o out.mp4
```

Plaats het resultaat als `public/video/cofun-aanpak.mp4`.

---

## HTTPS

De regel die HTTPS afdwingt staat klaar in `public/.htaccess`, maar is uitgeschakeld. Zet hem pas aan als het SSL-certificaat geldig is.

---

## Troubleshooting

| Probleem               | Oplossing                                            |
| ---------------------- | ---------------------------------------------------- |
| Port 4321 bezet        | `npx kill-port 4321` of gebruik `--port 3000`        |
| Build faalt            | Check `npm run build` output, verifieer imports      |
| FTP deploy mislukt     | Controleer credentials in `.env` of GitHub Secrets   |
| Styles niet zichtbaar  | Controleer of `global.css` is geïmporteerd in layout |
| Afbeeldingen ontbreken | Check of assets in `public/images/` staan            |

---

## Recommended Workflow

1. Ontwikkel lokaal met `make dev`
2. Check formatting: `make lint`
3. Preview productie: `make build && make preview`
4. Commit en push naar `main`
5. GitHub Actions deployt automatisch naar Strato

---

## Aanbevolen VS Code Extensies

- [Astro](https://marketplace.visualstudio.com/items?itemName=astro-build.astro-vscode)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=github.copilot)

---

## Gebruik van GitHub Copilot

Dit project bevat een AI system prompt in `.copilot/system.md`. Deze stuurt Copilot aan op basis van:

- Merkidentiteit en tone-of-voice
- Kleurenpalet en visuele stijl
- Componentbibliotheek en naamconventies
- Contentrichtlijnen

Copilot gebruikt deze context automatisch bij het genereren van code en teksten binnen dit project.

---

## Licentie

© 2026 CoFun. Alle rechten voorbehouden.
