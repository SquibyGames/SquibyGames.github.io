# Squiby Games website

Static company website for `squibygames.com`, with a Discord bot feature page,
privacy policy, and terms. The site uses plain HTML, CSS, and JavaScript; there
is no dependency installation or build step.

## Local preview

From this repository directory, run:

```powershell
python preview.py
```

Open `http://localhost:8000`. Stop the server with Ctrl+C.
The preview server resolves paths like `/discord-bot` to `discord-bot.html`
just like GitHub Pages. Keep the source filenames and omit `.html` in page links.

Status links on localhost and 127.0.0.1 point to
`http://localhost:8001/status`. To use them, start the separate bot project's
sample status server in another terminal, with its Python dependencies installed:

```powershell
cd C:\MyProjects\DiscordBot
.\venv\Scripts\python.exe preview_status.py
```

Use the Python environment where you installed the bot dependencies if it is
elsewhere. This preview uses sample data and does not connect to Discord.
Published status links point to `https://dashboard.squibygames.com/status`.
Dashboard login links still open the hosted bot dashboard.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Company homepage and developer support overview |
| `studio.html` | Studio projects |
| `contact.html` | Bot support, partnership form and company LinkedIn |
| `discord-bot.html` | Installation, setup, features, dashboard tour and FAQ |
| `bot.css`, `bot.js` | Bot page layout, category filters and screenshot navigation |
| `assets/dashboard-*.jpg` | Dashboard screenshots using fictional server data |
| `assets/squiby-social.png` | Bot page sharing preview |
| `privacy.html`, `terms.html` | Bot legal pages |
| `styles.css` | Shared styling and responsive layouts |
| `bot-preview.js` | Bot example card carousel |
| `status-link.js` | Local status preview link override |
| `CNAME` | GitHub Pages custom domain: `squibygames.com` |

## Publishing and checks

The site is intended for GitHub Pages. Commit and push changes to the publishing
source configured in the repository's Pages settings. Keep `CNAME` when updating
the site. The bot dashboard runs separately on the VM; publishing these static
files does not deploy the bot or change its settings.

Before publishing, preview all six pages at desktop and mobile widths. Check
navigation, dashboard/status links, the bot example carousel, keyboard controls,
and reduced-motion behavior. Keep feature descriptions aligned with the bot's
README and implementation. This repository has no automated test runner.
