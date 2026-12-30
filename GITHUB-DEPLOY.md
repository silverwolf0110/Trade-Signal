# Publishing to GitHub Pages (free web hosting)

GitHub Pages hosts this dashboard for free at a permanent HTTPS URL:

```
https://YOUR-USERNAME.github.io/REPO-NAME/
```

Because the site is then served over HTTP(S), its data-fetching features fully
activate: it reads `data.json` + `performance.json` and **auto-polls every 5
minutes** — visitors see a "New AI analysis available" toast whenever you publish
fresh results, without the site needing a rebuild.

---

## One-time setup (~5 minutes)

1. **GitHub account** — <https://github.com/signup>
2. **Install Git for Windows** — <https://git-scm.com/download/win>
   (default options are fine).
3. **Create an empty repository** on github.com: *New repository* → name it
   (e.g. `stock-signals`) → **Public** → do **not** initialize with a README.
4. **Double-click `deploy-github.bat`** in this folder and paste the repo URL
   (`https://github.com/USER/stock-signals.git`). A browser window may open to log
   you in — allow it.
5. **Turn on Pages** (one-time, in the browser): repo → *Settings* → *Pages* →
   Source: **Deploy from a branch** → Branch: **main**, Folder: **/ (root)** → Save.
6. Wait a minute → your dashboard is live at
   `https://YOUR-USERNAME.github.io/stock-signals/`.

## Daily workflow

**Automatic (active):** a DSH Automation task named *Daily stock data update and GitHub
publish* runs every day at **08:00 Asia/Shanghai** while DeepSeek Harness is running.
It fetches fresh market data, has the harness cloud model write the analysis through the
pipeline validator, pushes the updated data, and verifies the live site. Missed runs are
caught up when the app starts again. Manage it from *Automation tasks* in DeepSeek Harness.

**Manual:**

```
run-ai.bat            (AI analyzes the market, writes data.json + performance.json)
deploy-github.bat     (publishes the new data — one double-click)
```

That's it. The hosted site picks the update up automatically.

## Things to know

- **This is public.** Free Pages requires a public repository, so anyone with the
  link can see your picks and track record. Want it private? Use a private repo +
  GitHub Pro — the deploy script works identically; just enable Pages the same way.
- **Keep the AI pipeline out of this repository.** Its `config.json` will contain
  your API key. This repo should contain only the dashboard. (If you want the
  pipeline under version control too, put it in a separate *private* repo.)
- **Data updates are pushes.** The AI pipeline runs on your PC; GitHub Pages serves
  whatever you last published with `deploy-github.bat`.
- **Custom domain (optional):** repo → Settings → Pages → add your domain.

## Troubleshooting

| Symptom | Fix |
|---|---|
| 404 after first push | Wait 1–2 minutes; check Pages is enabled with Branch **main** / **(root)** |
| Push asks for login repeatedly | Allow the Git Credential Manager browser popup once; it remembers you |
| Push rejected / auth errors | Create a Personal Access Token (GitHub → Settings → Developer settings) and use it as the password |
| Site shows old data | Hard-refresh (Ctrl+F5); Pages caching is a few minutes at most |
| Changed the repo name? | Update the remote: `git remote set-url origin NEW-URL` |
