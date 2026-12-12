# Moving & Running the Uday Enterprises Website on Another Laptop

This folder is a complete, self-contained copy of the website. Follow these
steps on the **new laptop** to get it running there.

---

## 1. Copy the folder over

Copy the entire `UDAYENTERPRISESIN` folder to the new laptop using a USB
drive, a zip file, cloud storage (OneDrive/Google Drive), or email — any
method works, as the folder has no external dependencies.

If you copied it as a `.zip` file: right-click it on the new laptop and
choose **Extract All...**, then open the extracted folder.

You should see files like `index.html`, `Start-Website.bat`, and folders
`css`, `js`, `devserver`.

## 2. Install Python (one-time, if not already installed)

The website needs Python installed on the laptop to run the local server
(this does **not** affect the website files themselves — it's just the
engine that serves the pages to a browser).

1. Check if it's already installed: open PowerShell and type `python --version`.
   If you see a version number (e.g. `Python 3.12.0`), skip to step 3.
2. If not installed, download it from **https://www.python.org/downloads/**
   and run the installer. **Important:** tick the box **"Add python.exe to
   PATH"** at the bottom of the first install screen before clicking Install.
3. An internet connection is also needed the *first* time you start the
   site, so it can install one small required package (`cryptography`,
   used to create the HTTPS certificate). After that, it works offline.

## 3. Start the website

Double-click **`Start-Website.bat`** in the project folder.

A window will open and:
- Check Python is available.
- Install the required package automatically.
- Generate a new HTTPS certificate for this specific laptop.
- Start the website on two addresses and print them on screen, e.g.:

```
On this PC:
  http://localhost:5500/
  https://localhost:5443/

On your phone / other devices (same Wi-Fi):
  http://192.168.1.25:5500/
  https://192.168.1.25:5443/
```

(The actual numbers will differ — use whatever is printed on your screen.)

## 4. Open the website

- **On this laptop:** open a browser and go to one of the `localhost`
  addresses shown.
- **On your phone or another device** (must be on the **same Wi-Fi**
  network): open the second set of addresses (the ones with the laptop's
  IP address instead of `localhost`).
  - The `https://` link will show a **"connection not private" / "not
    secure"** warning the first time — this is expected because it's a
    self-signed certificate for local testing, not a certificate from a
    public authority. Tap **Advanced → Proceed/Continue** to accept it once.
  - The `http://` link works without any warning but isn't encrypted — fine
    for local testing on a trusted home/office network.

## 5. If your phone can't connect

Windows Firewall sometimes blocks other devices from reaching the laptop,
especially on networks marked "Public". If the phone can't open the site:

1. Open **PowerShell as Administrator** on the laptop (right-click the
   Start button → *Windows PowerShell (Admin)* or *Terminal (Admin)*).
2. Run this command once:
   ```powershell
   New-NetFirewallRule -DisplayName "Uday Enterprises Dev" -Direction Inbound -Protocol TCP -LocalPort 5500,5443 -Action Allow -Profile Any
   ```
3. Try the phone again.

## 6. Stopping the website

Double-click **`Stop-Website.bat`**, or simply close the two small server
windows that opened when you started it.

## 7. Moving to yet another laptop later

Just repeat these same steps on the new machine — the HTTPS certificate is
automatically regenerated for whichever laptop it's running on, so there's
nothing to configure by hand.

---

### Folder reference

| Item | Purpose |
|---|---|
| `index.html`, `services.html`, `contact.html` | The website pages |
| `css/`, `js/` | Styling and scripts used by the pages |
| `Start-Website.bat` | Double-click to start the site |
| `Stop-Website.bat` | Double-click to stop the site |
| `devserver/` | Local server scripts and HTTPS certificate (not part of the public site content) |

---

## 8. Hosting the website publicly on GitHub Pages (free, real HTTPS)

This makes the site reachable by anyone on the internet, not just devices on
your Wi-Fi — and gives it a trusted `https://` address automatically (no
"not secure" warning). No Python or the `devserver` folder is needed for
this; GitHub does the hosting.

### Step 1 — Create a GitHub account

If you don't already have one, go to **https://github.com/** and sign up
(free).

### Step 2 — Create a new repository

1. Once logged in, click the **+** icon (top right) → **New repository**.
2. **Repository name:** e.g. `uday-enterprises-website` (any name is fine).
3. Set it to **Public**.
4. Leave "Add a README" unchecked.
5. Click **Create repository**.

### Step 3 — Upload the website files

1. On the new (empty) repository page, click **uploading an existing
   file** (or **Add file → Upload files**).
2. From the project folder, drag in:
   - `index.html`, `services.html`, `contact.html`
   - the whole `css` folder
   - the whole `js` folder
   - (Skip `devserver`, `Start-Website.bat`, `Stop-Website.bat`,
     `INSTRUCTIONS.md` — these are only for local testing and aren't needed
     for the live site.)
3. Scroll down and click **Commit changes**.

### Step 4 — Turn on GitHub Pages

1. In the repository, go to **Settings** (top menu) → **Pages** (left
   sidebar, under "Code and automation").
2. Under **Build and deployment → Source**, choose **Deploy from a
   branch**.
3. Under **Branch**, choose **main** and folder **/ (root)**, then click
   **Save**.
4. Wait about 1 minute, then refresh the page. GitHub will show a message
   like:
   > Your site is live at `https://<your-username>.github.io/<repository-name>/`

### Step 5 — Open and test the site

Open the URL from Step 4 in a browser (and on your phone — it now works
over the internet, not just the same Wi-Fi). Check the Home, Services, and
Contact pages, and confirm the padlock/HTTPS shows as secure with no
warnings.

### Step 6 — Making future changes

Whenever you edit a file (e.g. `index.html`) locally, go back to the
repository on GitHub, open that file, click the pencil (**Edit**) icon,
paste in the updated content, and **Commit changes** — the live site
updates automatically within a minute or two. For multiple files at once,
use **Add file → Upload files** again and overwrite them.

### Optional — Using your own domain (e.g. udayenterprises.in)

1. In **Settings → Pages**, under **Custom domain**, enter your domain and
   save.
2. At your domain registrar (wherever `udayenterprises.in` was purchased),
   add a **CNAME** record pointing to `<your-username>.github.io` (for a
   `www` subdomain), or the GitHub Pages **A records** (listed in GitHub's
   own Pages documentation) for the bare domain.
3. DNS changes can take anywhere from a few minutes to 24 hours to take
   effect.
