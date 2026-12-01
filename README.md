# Shivang Gupta | Portfolio

**Performance Engineering • Automation • Agentic AI**

A responsive, Jarvis-inspired professional portfolio showcasing my experience, engineering initiatives, technical capabilities, recognition and verified learning credentials.

Built using **HTML, CSS and vanilla JavaScript**, with public-facing content maintained in a single JSON file. Designed for free hosting on GitHub Pages, without a backend, API subscription or build tooling.

> **Live portfolio:** Add your GitHub Pages URL after deployment.

## Highlights

- Futuristic dark interface with cyan-blue accents, animated HUD and professional portrait
- Responsive desktop and mobile layouts, including SVG navigation icons
- Dynamic Skills, Projects, Experience, Recognition and Certifications sections
- JSON-driven Hero, About, statistics, HUD labels and contact information
- Clickable certificate verification links, custom SG favicon and accessible navigation
- Lightweight implementation without third-party JavaScript frameworks

## Technology

| Area | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3, responsive layouts, animations |
| Interactivity | Vanilla JavaScript, DOM APIs, Fetch API |
| Content | `data/portfolio.json` |
| Icons | Inline SVG and `assets/favicon.svg` |
| Hosting | GitHub Pages |

## Project structure

```text
shivang-portfolio/
├── index.html               # Page structure and dynamic section containers
├── styles.css               # Theme, cards, responsive layout, HUD animations
├── script.js                # JSON loading, rendering, navigation and interactions
├── assets/
│   ├── profile.jpg          # Public professional portrait
│   └── favicon.svg          # SG favicon
├── data/
│   └── portfolio.json       # Public portfolio content
└── README.md
```

## Run locally

This site fetches `data/portfolio.json`, so **use a local HTTP server**. Opening `index.html` directly with a `file://` URL may prevent the JSON from loading.

From the portfolio root in VS Code's terminal:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

If an approved Live Server extension is already available in VS Code, it can also serve the site. No installation is required if Python is already present.

## Update portfolio content

Edit `data/portfolio.json` to update:

- Hero headline, introduction, profile photo path and HUD labels
- Career statistics and About Me principles
- Skills and technology tags
- Experience and project details
- Awards, certifications and credential URLs
- Navigation labels and contact links

Save the JSON and refresh the browser. Keep JSON syntax valid, including commas and quotation marks. Use a public HTTPS verification URL for each credential.

Visual changes belong in `styles.css`; behavior and SVG icon mappings belong in `script.js`.

## Deploy with GitHub Pages

1. Create a **public** personal GitHub repository named `shivang-portfolio`.
2. Upload only the approved public website files. Keep `index.html` in the repository root.
3. Open **Settings → Pages → Build and deployment**.
4. Set **Source** to **Deploy from a branch**.
5. Select **`main`** and **`/ (root)`**, then save.
6. After publication, open the URL shown under GitHub Pages settings. The typical format is `https://YOUR-USERNAME.github.io/shivang-portfolio/`.
7. Verify the portrait, favicon, navigation, JSON-driven cards and external credential links on the live site.

Relative paths such as `data/portfolio.json` and `assets/profile.jpg` work with the project-site URL structure.

## Security and privacy

**This is a public static website, not a private data store.** The browser must download the HTML, CSS, JavaScript, images and `portfolio.json` to display the site. Visitors can inspect those responses in Developer Tools, and a public GitHub repository exposes committed source files.

Before publishing:

- Include **only public-safe** professional details in `portfolio.json` and the website.
- Never commit API keys, access tokens, passwords, `.env` files, private certificates, candidate records, client information, internal URLs or proprietary code.
- Do not publish company-owned material, logos or screenshots unless authorized.
- Review your contact email and remove private phone numbers or personal identifiers.
- Keep local backups, development artifacts, test datasets and private notes **outside** the public deployment/repository.
- Do not rely on `.gitignore`, minification, hidden buttons, or CSS/JavaScript obfuscation to protect a file that has already been published.

A `package.json` file is **not required** by this vanilla HTML/CSS/JS portfolio. If one exists for a separate development workflow, avoid uploading it to the Pages publishing directory unless needed. Package metadata is not generally secret, but any secrets inside it must be removed before publishing.

If private data or authenticated admin features are needed later, use a separate secured backend with access controls. GitHub Pages alone cannot keep fetched JSON private.

## Roadmap

- [x] Responsive Jarvis-inspired portfolio UI
- [x] Dynamic portfolio content from JSON
- [x] SVG navigation and project icons
- [x] Professional HUD portrait and favicon
- [ ] Publish and verify GitHub Pages site
- [ ] Add optional public-safe project case studies
- [ ] Link to a separate Jarvis multi-agent application when ready

## Contact

Use the **Contact** section on the portfolio for my current public professional links.

---

*Designed and developed by Shivang Gupta. Portfolio content is intended for public professional presentation.*
