(function () {
  'use strict';

  const { STORAGE_KEY, loadContent, mountDemoBar, escapeHtml } = window.AzimutEngine;

  const TAB_META = {
    contacts: {
      title: '1. Kontakti un rekvizīti',
      subtitle: 'Tālruņi, WhatsApp, e-pasts, adrese, licence, IBAN un galvenais banera foto.'
    },
    hero: {
      title: '2. Galvenais baneris (Hero)',
      subtitle: 'Pirmais iespaids mājaslapas augšpusē — virsraksts, apraksts un galvenās pogas.'
    },
    destinations: {
      title: '3. Galamērķi un piedāvājumi',
      subtitle: 'Pievienojiet, labojiet vai dzēsiet aktuālos ceļojumu piedāvājumus, cenas un attēlus.'
    },
    services: {
      title: '4. Pakalpojumi',
      subtitle: 'Pārvaldiet aģentūras pakalpojumu sarakstu (čarterreisi, biļetes, sanatorijas, BALTA u.c.).'
    },
    about: {
      title: '5. Par mums un tūroperatori',
      subtitle: 'Uzņēmuma apraksts, priekšrocības un sadarbības partneru saraksts.'
    },
    publish: {
      title: '6. Publicēšana uz Netlify bezmaksas servera',
      subtitle: 'Kā darbojas bezmaksas Netlify Decap CMS (/cms/), JSON eksports un nākotnes automatizācija.'
    }
  };

  let state = null;
  let baseState = null;
  let activeTab = 'contacts';
  let editLang = 'lv';

  const root = document.getElementById('admin-editor-root');
  const titleEl = document.getElementById('active-section-title');
  const subtitleEl = document.getElementById('active-section-subtitle');
  const toastEl = document.getElementById('admin-toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function saveState(silent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      mountDemoBar('admin', state, true);
      if (!silent) {
        showToast('Izmaiņas saglabātas! Atveriet Variant 1, 2 vai 3, lai redzētu rezultātu.');
      }
    } catch (e) {
      showToast('Neizdevās saglabāt pārlūka atmiņā: ' + e.message);
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-content.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Fails data/site-content.json lejupielādēts!');
  }

  function render() {
    const meta = TAB_META[activeTab];
    titleEl.textContent = meta.title + (['hero', 'destinations', 'services', 'about'].includes(activeTab) ? ` (${editLang.toUpperCase()})` : '');
    subtitleEl.textContent = meta.subtitle;

    const s = state.settings;
    const t = state[editLang];

    if (activeTab === 'contacts') {
      root.innerHTML = `
        <div class="card">
          <div class="card-header"><h3>Uzņēmuma pamatdati un kontakti (kopīgi LV un RU)</h3></div>
          <div class="field-grid">
            <div class="field">
              <label>Zīmola nosaukums</label>
              <input type="text" data-path="settings.companyName" value="${escapeHtml(s.companyName)}">
            </div>
            <div class="field">
              <label>Juridiskais nosaukums</label>
              <input type="text" data-path="settings.legalName" value="${escapeHtml(s.legalName)}">
            </div>
            <div class="field">
              <label>Galvenais tālrunis</label>
              <input type="text" data-path="settings.phonePrimary" value="${escapeHtml(s.phonePrimary)}">
            </div>
            <div class="field">
              <label>Otrais tālrunis</label>
              <input type="text" data-path="settings.phoneSecondary" value="${escapeHtml(s.phoneSecondary)}">
            </div>
            <div class="field">
              <label>WhatsApp numurs (tikai cipari, ar 371)</label>
              <input type="text" data-path="settings.whatsappNumber" value="${escapeHtml(s.whatsappNumber)}">
            </div>
            <div class="field">
              <label>E-pasts</label>
              <input type="email" data-path="settings.email" value="${escapeHtml(s.email)}">
            </div>
            <div class="field">
              <label>PTAC Tūrisma aģenta licence</label>
              <input type="text" data-path="settings.licenseNumber" value="${escapeHtml(s.licenseNumber)}">
            </div>
            <div class="field">
              <label>Reģistrācijas numurs</label>
              <input type="text" data-path="settings.regNumber" value="${escapeHtml(s.regNumber)}">
            </div>
            <div class="field">
              <label>Bankas konts (IBAN)</label>
              <input type="text" data-path="settings.iban" value="${escapeHtml(s.iban)}">
            </div>
            <div class="field">
              <label>Facebook saite</label>
              <input type="url" data-path="settings.facebookUrl" value="${escapeHtml(s.facebookUrl)}">
            </div>
            <div class="field field-full">
              <label>Galvenā banera fona foto URL</label>
              <div class="img-preview-row">
                <img class="img-thumb" src="${escapeHtml(s.heroImage)}" alt="Hero priekšskatījums" id="hero-thumb">
                <input type="url" data-path="settings.heroImage" value="${escapeHtml(s.heroImage)}">
              </div>
              <span class="field-hint">Netlify Decap CMS (/cms/) ļauj arī tieši augšupielādēt foto no datora vai telefona.</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>Biroja adrese un darba laiks (${editLang.toUpperCase()})</h3></div>
          <div class="field-grid">
            <div class="field field-full">
              <label>Adrese</label>
              <input type="text" data-path="${editLang}.contactSection.address" value="${escapeHtml(t.contactSection.address)}">
            </div>
            <div class="field field-full">
              <label>Darba laiks</label>
              <input type="text" data-path="${editLang}.contactSection.hours" value="${escapeHtml(t.contactSection.hours)}">
            </div>
            <div class="field field-full">
              <label class="checkbox-row">
                <input type="checkbox" id="toggle-demo-bar" ${s.showDemoBar !== false ? 'checked' : ''}>
                Rādīt augšējo piedāvājuma pārslēdzēja joslu (izslēdziet, kad lapa būs gatava publicēšanai)
              </label>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'hero') {
      root.innerHTML = `
        <div class="card">
          <div class="card-header"><h3>Galvenās lapas teksti (${editLang.toUpperCase()})</h3></div>
          <div class="field-grid">
            <div class="field field-full">
              <label>Virsrinda (uzticamības teksts ar licenci)</label>
              <input type="text" data-path="${editLang}.hero.eyebrow" value="${escapeHtml(t.hero.eyebrow)}">
            </div>
            <div class="field field-full">
              <label>Galvenais virsraksts (H1)</label>
              <input type="text" data-path="${editLang}.hero.title" value="${escapeHtml(t.hero.title)}">
            </div>
            <div class="field field-full">
              <label>Apakšvirsraksts</label>
              <textarea data-path="${editLang}.hero.subtitle">${escapeHtml(t.hero.subtitle)}</textarea>
            </div>
            <div class="field">
              <label>Galvenās pogas teksts</label>
              <input type="text" data-path="${editLang}.hero.primaryCta" value="${escapeHtml(t.hero.primaryCta)}">
            </div>
            <div class="field">
              <label>Otrās pogas teksts</label>
              <input type="text" data-path="${editLang}.hero.secondaryCta" value="${escapeHtml(t.hero.secondaryCta)}">
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>SEO iestatījumi Google meklētājam (${editLang.toUpperCase()})</h3></div>
          <div class="field-grid">
            <div class="field field-full">
              <label>Lapas nosaukums (Title)</label>
              <input type="text" data-path="${editLang}.meta.title" value="${escapeHtml(t.meta.title)}">
            </div>
            <div class="field field-full">
              <label>Google apraksts (Meta Description)</label>
              <textarea data-path="${editLang}.meta.description">${escapeHtml(t.meta.description)}</textarea>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'destinations') {
      const items = t.destinationsSection.items;
      root.innerHTML = `
        <div class="card">
          <div class="card-header">
            <h3>Sadaļas virsraksts (${editLang.toUpperCase()})</h3>
            <button type="button" class="btn-add" id="btn-add-dest">+ Pievienot jaunu piedāvājumu</button>
          </div>
          <div class="field-grid">
            <div class="field field-full">
              <label>Virsraksts</label>
              <input type="text" data-path="${editLang}.destinationsSection.title" value="${escapeHtml(t.destinationsSection.title)}">
            </div>
            <div class="field field-full">
              <label>Ievadteksts</label>
              <textarea data-path="${editLang}.destinationsSection.subtitle">${escapeHtml(t.destinationsSection.subtitle)}</textarea>
            </div>
          </div>
        </div>
        ${items.map((item, idx) => `
          <div class="card">
            <div class="card-header">
              <h3>#${idx + 1} — ${escapeHtml(item.title || 'Jauns galamērķis')}</h3>
              <button type="button" class="btn-danger" data-del-dest="${idx}">Dzēst</button>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Galamērķa nosaukums</label>
                <input type="text" data-dest="${idx}" data-key="title" value="${escapeHtml(item.title)}">
              </div>
              <div class="field">
                <label>Pilsētas / kūrorti</label>
                <input type="text" data-dest="${idx}" data-key="location" value="${escapeHtml(item.location)}">
              </div>
              <div class="field">
                <label>Cena (piem. no €490)</label>
                <input type="text" data-dest="${idx}" data-key="price" value="${escapeHtml(item.price)}">
              </div>
              <div class="field">
                <label>Ilgums / ēdināšana</label>
                <input type="text" data-dest="${idx}" data-key="duration" value="${escapeHtml(item.duration)}">
              </div>
              <div class="field">
                <label>Birka (piem. Tiešais čarteris)</label>
                <input type="text" data-dest="${idx}" data-key="tag" value="${escapeHtml(item.tag)}">
              </div>
              <div class="field">
                <label>Foto URL</label>
                <input type="url" data-dest="${idx}" data-key="image" value="${escapeHtml(item.image)}">
              </div>
              <div class="field field-full">
                <label>Apraksts</label>
                <textarea data-dest="${idx}" data-key="description">${escapeHtml(item.description)}</textarea>
              </div>
            </div>
          </div>
        `).join('')}
      `;
    } else if (activeTab === 'services') {
      const items = t.servicesSection.items;
      const icons = ['sun', 'compass', 'plane', 'spa', 'hotel', 'shield', 'passport'];
      root.innerHTML = `
        <div class="card">
          <div class="card-header">
            <h3>Pakalpojumu sadaļa (${editLang.toUpperCase()})</h3>
            <button type="button" class="btn-add" id="btn-add-service">+ Pievienot pakalpojumu</button>
          </div>
          <div class="field-grid">
            <div class="field field-full">
              <label>Virsraksts</label>
              <input type="text" data-path="${editLang}.servicesSection.title" value="${escapeHtml(t.servicesSection.title)}">
            </div>
            <div class="field field-full">
              <label>Apraksts</label>
              <textarea data-path="${editLang}.servicesSection.subtitle">${escapeHtml(t.servicesSection.subtitle)}</textarea>
            </div>
          </div>
        </div>
        ${items.map((item, idx) => `
          <div class="card">
            <div class="card-header">
              <h3>${idx + 1}. ${escapeHtml(item.title || 'Jauns pakalpojums')}</h3>
              <button type="button" class="btn-danger" data-del-service="${idx}">Dzēst</button>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Nosaukums</label>
                <input type="text" data-service="${idx}" data-key="title" value="${escapeHtml(item.title)}">
              </div>
              <div class="field">
                <label>Birka</label>
                <input type="text" data-service="${idx}" data-key="badge" value="${escapeHtml(item.badge || '')}">
              </div>
              <div class="field">
                <label>Ikona</label>
                <select data-service="${idx}" data-key="icon">
                  ${icons.map((ic) => `<option value="${ic}" ${item.icon === ic ? 'selected' : ''}>${ic}</option>`).join('')}
                </select>
              </div>
              <div class="field field-full">
                <label>Apraksts</label>
                <textarea data-service="${idx}" data-key="description">${escapeHtml(item.description)}</textarea>
              </div>
            </div>
          </div>
        `).join('')}
      `;
    } else if (activeTab === 'about') {
      root.innerHTML = `
        <div class="card">
          <div class="card-header"><h3>Par mums (${editLang.toUpperCase()})</h3></div>
          <div class="field-grid">
            <div class="field field-full">
              <label>Virsraksts</label>
              <input type="text" data-path="${editLang}.aboutSection.title" value="${escapeHtml(t.aboutSection.title)}">
            </div>
            <div class="field field-full">
              <label>Apraksts</label>
              <textarea data-path="${editLang}.aboutSection.description">${escapeHtml(t.aboutSection.description)}</textarea>
            </div>
            <div class="field field-full">
              <label>Priekšrocību punkti (katrs jaunā rindā)</label>
              <textarea id="about-highlights">${escapeHtml((t.aboutSection.highlights || []).join('\n'))}</textarea>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Sadarbības partneri (Tūroperatori un apdrošinātāji)</h3>
            <button type="button" class="btn-add" id="btn-add-partner">+ Pievienot partneri</button>
          </div>
          <div class="field-grid">
            ${(state.partners || []).map((p, idx) => `
              <div class="field" style="display:flex; gap:8px; align-items:flex-end;">
                <div style="flex:1">
                  <label>Partneris #${idx + 1}</label>
                  <input type="text" data-partner="${idx}" value="${escapeHtml(p.name)}">
                </div>
                <button type="button" class="btn-danger" data-del-partner="${idx}">✕</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeTab === 'publish') {
      root.innerHTML = `
        <div class="info-banner">
          <h4>Kā strādā bezmaksas Netlify serveris + Klienta Admin Panelis?</h4>
          <ol>
            <li><strong>Mēneša maksa: €0</strong> — Netlify Starter plāns nodrošina ātru globālu CDN, automātisku HTTPS sertifikātu un iebūvētu kontaktu formu bez servera uzturēšanas izmaksām (maksā tikai par savu domēnu, piem. ~€12/gadā).</li>
            <li><strong>Tiešsaistes rediģēšana (/cms/)</strong> — pēc pieslēgšanas Netlify Identity, klients ielogojas ar savu e-pastu un paroli adresē <code>jūsudomēns.lv/cms/</code>, labo cenas, piedāvājumus, fotogrāfijas vai tālruņus un spiež <em>Publish</em>. Lapa atjaunojas automātiski ~30 sekundēs.</li>
            <li><strong>Šis vizuālais Admin Panelis (Demo)</strong> — ļauj izmēģināt rediģēšanu jau tagad bez reģistrācijas, kā arī lejupielādēt gatavu <code>data/site-content.json</code> failu.</li>
          </ol>
        </div>

        <div class="card">
          <div class="card-header"><h3>Eksports / Imports un Netlify CMS</h3></div>
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:16px;">
            <button type="button" class="btn-primary" id="btn-export-inline">⬇ Lejupielādēt site-content.json</button>
            <label class="btn-secondary" style="cursor:pointer;">
              ⬆ Importēt JSON failu
              <input type="file" id="import-json-input" accept=".json,application/json" style="display:none;">
            </label>
            <a href="cms/index.html" class="btn-secondary" target="_blank">Atvērt Netlify Decap CMS (/cms/) ↗</a>
          </div>
          <p class="field-hint">Piezīme: <code>/cms/</code> (Decap CMS) pilnībā darbojas pēc projekta savienošanas ar Netlify un Netlify Identity + Git Gateway ieslēgšanas (instrukcija failā README.md).</p>
        </div>
      `;
    }

    bindFieldListeners();
  }

  function setByPath(obj, path, value) {
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = value;
  }

  function bindFieldListeners() {
    root.querySelectorAll('[data-path]').forEach((el) => {
      el.addEventListener('input', () => {
        setByPath(state, el.dataset.path, el.value);
        if (el.dataset.path === 'settings.heroImage') {
          const thumb = document.getElementById('hero-thumb');
          if (thumb) thumb.src = el.value;
        }
      });
    });

    const demoToggle = document.getElementById('toggle-demo-bar');
    if (demoToggle) {
      demoToggle.addEventListener('change', () => {
        state.settings.showDemoBar = demoToggle.checked;
      });
    }

    root.querySelectorAll('[data-dest]').forEach((el) => {
      el.addEventListener('input', () => {
        const idx = Number(el.dataset.dest);
        state[editLang].destinationsSection.items[idx][el.dataset.key] = el.value;
      });
    });

    root.querySelectorAll('[data-del-dest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state[editLang].destinationsSection.items.splice(Number(btn.dataset.delDest), 1);
        render();
        saveState(true);
        showToast('Piedāvājums izdzēsts.');
      });
    });

    const addDest = document.getElementById('btn-add-dest');
    if (addDest) {
      addDest.addEventListener('click', () => {
        state[editLang].destinationsSection.items.push({
          id: 'offer-' + Date.now(),
          title: editLang === 'lv' ? 'Jauns ceļojuma piedāvājums' : 'Новое предложение',
          location: editLang === 'lv' ? 'Kūrorts • Pilsēta' : 'Курорт • Город',
          tag: editLang === 'lv' ? 'Jaunums' : 'Новинка',
          price: editLang === 'lv' ? 'no €450' : 'от €450',
          duration: editLang === 'lv' ? '7 naktis • Brokastis' : '7 ночей • Завтраки',
          description: editLang === 'lv' ? 'Īss apraksts par ceļojumu un viesnīcu.' : 'Краткое описание тура и отеля.',
          image: state.settings.heroImage
        });
        render();
        saveState(true);
        showToast('Pievienots jauns piedāvājums!');
      });
    }

    root.querySelectorAll('[data-service]').forEach((el) => {
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => {
        const idx = Number(el.dataset.service);
        state[editLang].servicesSection.items[idx][el.dataset.key] = el.value;
      });
    });

    root.querySelectorAll('[data-del-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state[editLang].servicesSection.items.splice(Number(btn.dataset.delService), 1);
        render();
        saveState(true);
        showToast('Pakalpojums izdzēsts.');
      });
    });

    const addService = document.getElementById('btn-add-service');
    if (addService) {
      addService.addEventListener('click', () => {
        state[editLang].servicesSection.items.push({
          id: 'srv-' + Date.now(),
          icon: 'compass',
          title: editLang === 'lv' ? 'Jauns pakalpojums' : 'Новая услуга',
          badge: editLang === 'lv' ? 'Jauns' : 'Новое',
          description: editLang === 'lv' ? 'Aprakstiet jauno pakalpojumu šeit.' : 'Опишите новую услугу здесь.'
        });
        render();
        saveState(true);
      });
    }

    const highlightsEl = document.getElementById('about-highlights');
    if (highlightsEl) {
      highlightsEl.addEventListener('input', () => {
        state[editLang].aboutSection.highlights = highlightsEl.value
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean);
      });
    }

    root.querySelectorAll('[data-partner]').forEach((el) => {
      el.addEventListener('input', () => {
        state.partners[Number(el.dataset.partner)].name = el.value;
      });
    });

    root.querySelectorAll('[data-del-partner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.partners.splice(Number(btn.dataset.delPartner), 1);
        render();
        saveState(true);
      });
    });

    const addPartner = document.getElementById('btn-add-partner');
    if (addPartner) {
      addPartner.addEventListener('click', () => {
        state.partners.push({ name: 'Jauns partneris', category: 'Tūroperators' });
        render();
      });
    }

    const exportInline = document.getElementById('btn-export-inline');
    if (exportInline) exportInline.addEventListener('click', exportJson);

    const importInput = document.getElementById('import-json-input');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            state = JSON.parse(reader.result);
            saveState(true);
            render();
            showToast('JSON fails veiksmīgi importēts!');
          } catch (err) {
            showToast('Kļūda: nederīgs JSON fails.');
          }
        };
        reader.readAsText(file);
      });
    }
  }

  async function init() {
    const loaded = await loadContent();
    state = JSON.parse(JSON.stringify(loaded.data));
    baseState = JSON.parse(JSON.stringify(loaded.base));

    mountDemoBar('admin', state, loaded.hasOverride);

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
    });

    document.querySelectorAll('[data-edit-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        editLang = btn.dataset.editLang;
        document.querySelectorAll('[data-edit-lang]').forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
    });

    document.getElementById('btn-save').addEventListener('click', () => saveState(false));
    document.getElementById('btn-export').addEventListener('click', exportJson);
    document.getElementById('btn-reset').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = JSON.parse(JSON.stringify(baseState));
      mountDemoBar('admin', state, false);
      render();
      showToast('Atjaunots sākotnējais saturs.');
    });

    render();
  }

  init();
})();
