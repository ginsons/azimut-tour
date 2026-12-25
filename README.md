# Azimut Tour — Modernizācijas piedāvājums (3 varianti + Admin panelis + Netlify Free)

Šajā projektā ir viss gatavs, lai:
1. **Uzliktu demo piedāvājumu uz sava GitHub Pages** un nosūtītu klientam vienu saiti ar 3 dizaina variantiem + strādājošu Admin paneļa demo.
2. **Kad klients apstiprina izvēlēto variantu**, uzstādītu lapu uz **Netlify bezmaksas servera (€0/mēn.)** ar pilnvērtīgu **Decap CMS Admin paneli (`/cms/`)** un automātiskajām **Netlify Forms** pieteikumu formām.

---

## Projekta struktūra

* `index.html` — Piedāvājuma sākumlapa (3 variantu izvēle, salīdzinājums ar Mozello, nākotnes automatizācija).
* `variant-1.html` — **1. variants: "Vidusjūras Saule"** (silts kūrorta redakcionālais stils).
* `variant-2.html` — **2. variants: "Ziemeļu Minimālisms"** (tīrs, strukturēts skandināvu stils).
* `variant-3.html` — **3. variants: "Boutique Escape"** (tumšais premium konsjerža stils).
* `admin.html` — **Vizuālais Klienta Admin Panelis (Live Demo)** — darbojas uzreiz arī uz GitHub Pages (saglabā izmaiņas pārlūkā + eksportē `site-content.json`).
* `cms/index.html` un `cms/config.yml` — **Reāls produkcijas Admin Panelis (Decap CMS)** darbam uz Netlify bezmaksas servera.
* `data/site-content.json` — Vienotais satura fails (LV + RU teksti, kontakti, cenas, galamērķi, pakalpojumi).
* `docs/audits-un-salidzinajums.md` — Detalizēts pamatojums, kāpēc esošā Mozello lapa ir sliktāka.
* `docs/piedavajuma-vestule.md` — Gatavas piedāvājuma vēstules (LV e-pasts, WhatsApp/Messenger un RU e-pasts).

---

## 1. solis: Kā uzlikt piedāvājumu uz sava GitHub (2 minūtes)

1. Izveidojiet jaunu repozitoriju GitHub (piem., `azimuttour-demo`, Public).
2. Projekta mapē izpildiet:
   ```bash
   git init
   git add .
   git commit -m "Azimut Tour 3 variants + Admin Panel proposal"
   git branch -M main
   git remote add origin https://github.com/JUSU-LIETOTAJVARDS/azimuttour-demo.git
   git push -u origin main
   ```
3. GitHub repozitorijā atveriet **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Pēc ~1 minūtes piedāvājums būs pieejams adresē:
   `https://JUSU-LIETOTAJVARDS.github.io/azimuttour-demo/`

---

## 2. solis: Kā palaist izvēlēto variantu uz Netlify bezmaksas servera + Admin Panelis

Kad klients izvēlas, piemēram, **1. variantu**:

1. Nokopējiet izvēlēto failu (piem., `variant-1.html`) par galveno `index.html`.
2. Failā `data/site-content.json` nomainiet `"showDemoBar": false`, lai paslēptu augšējo piedāvājuma pārslēdzēja joslu.
3. Ielogojieties [netlify.com](https://www.netlify.com/) (Starter — bezmaksas plāns) → **Add new site → Import an existing project → GitHub** un izvēlieties repozitoriju.
4. **Build command:** atstājiet tukšu, **Publish directory:** `.` → **Deploy site**.
5. **Admin Paneļa ieslēgšana (`/cms/`):**
   * Netlify panelī atveriet **Site configuration → Identity → Enable Identity**.
   * Sadaļā **Registration preferences** izvēlieties **Invite only** (lai sveši nevar reģistrēties).
   * Sadaļā **Services → Git Gateway** nospiediet **Enable Git Gateway**.
   * Sadaļā **Identity → Invite users** uzaiciniet klienta e-pastu (piem., `nataljad.travel@gmail.com`).
   * Klients apstiprina ielūgumu, ielogojas `https://azimuttour.lv/cms/`, labo tekstus/cenas/attēlus un spiež **Publish** — lapa atjaunojas automātiski!
6. **Pieteikumu formas saņemšana e-pastā:**
   * Netlify panelī atveriet **Forms → Notifications → Add notification → Email notification**, izvēlieties formu `azimut-inquiry` un ievadiet klienta e-pastu.
7. **Domēna pieslēgšana:**
   * **Domain management → Add custom domain** (`azimuttour.lv` / `azimuttour.com`), DNS iestatījumos norādiet Netlify DNS un bezmaksas HTTPS ieslēgsies automātiski.
