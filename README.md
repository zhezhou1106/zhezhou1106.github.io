# Academic Homepage

A simple, static personal academic webpage designed for GitHub Pages.

## Preview locally

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Customize content

Edit **`js/data.js`** — all page content lives in the `SITE_DATA` object:

| Section | What to update |
|---------|----------------|
| `profile` | Name, role, affiliation, avatar URL |
| `about` | Bio paragraphs |
| `researchInterests` | Topic tags |
| `publications` | Papers with venue, year, and links |
| `projects` | Research or open-source projects |
| `education` | Degrees and institutions |
| `contact` | Email, GitHub, Google Scholar links |

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder.
5. Save — your site will be live at `https://zhezhou1106.github.io/my_academic_webpage/`.

## Structure

```
├── index.html       # Page shell
├── css/style.css    # Styles
├── js/
│   ├── data.js      # Your content (edit this)
│   └── main.js      # Rendering logic
└── README.md
```

## License

Content is yours. Code is MIT — use freely.
