/* ==========================================================================
   LUNÉVIA RP — SCRIPT DU SITE DE RÈGLEMENT
   Génère l'interface à partir de data/config.js et data/rules.js.
   Aucune modification n'est nécessaire ici pour changer le contenu.
   ========================================================================== */
(function () {
  'use strict';

  const CONFIG = window.LUNEVIA_CONFIG || {};
  const RULES = window.LUNEVIA_REGLEMENT || [];
  const VALUES = CONFIG.valeurs || {};

  /* ------------------------------------------------------------------
     Icônes (SVG en ligne, style trait)
     ------------------------------------------------------------------ */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    scale: '<path d="M12 3v18"/><path d="M7 21h10"/><path d="M4 7h16"/><path d="m7 7-3 7a3 3 0 0 0 6 0z"/><path d="m17 7-3 7a3 3 0 0 0 6 0z"/>',
    headset: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M3 14h3v6H4a1 1 0 0 1-1-1z"/><path d="M21 14h-3v6h2a1 1 0 0 0 1-1z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M22 21a7 7 0 0 0-5-6.7"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    shieldStar: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m12 7.5 1.3 2.6 2.9.4-2.1 2 .5 2.9L12 14l-2.6 1.4.5-2.9-2.1-2 2.9-.4z"/>',
    heartPulse: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="M3.5 12h5l1.5-3 3 6 1.5-3h6"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.2.3 1.2 1.2 2.2 2.5 2.7z"/>',
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3h14v3M12 8v5"/>',
    bike: '<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M15 5h2.5l3 12"/><path d="M5.5 17 9 10h7.5l-4 7"/><path d="M8 7h3"/>',
    clapperboard: '<path d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m4 11-.9-3.8a1 1 0 0 1 .7-1.2l13.6-3.4a1 1 0 0 1 1.2.7L19.5 7z"/><path d="m7.5 5.5 2.6 3.4M12.5 4.2l2.6 3.4"/>',
    tomb: '<path d="M6 22V9a6 6 0 0 1 12 0v13"/><path d="M3 22h18"/><path d="M12 8v7M9.5 10.5h5"/>',
    gavel: '<path d="m14 13-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
    message: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    fold: '<path d="M4 12h16"/><path d="m8 3 4 4 4-4"/><path d="m8 21 4-4 4 4"/>',
    unfold: '<path d="M4 12h16"/><path d="m8 7 4-4 4 4"/><path d="m8 17 4 4 4-4"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.file;
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  /* ------------------------------------------------------------------
     Utilitaires
     ------------------------------------------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /** Remplace {{cle}} par la valeur de config (texte brut, pour la recherche). */
  function plainValues(str) {
    return String(str || '').replace(/\{\{\s*([\w-]+)\s*\}\}/g, (m, key) =>
      VALUES[key] ? VALUES[key].valeur : '[' + key + ' : à définir]');
  }

  /** Remplace {{cle}} par une valeur mise en forme (HTML, avec badge « à valider »). */
  function richText(str) {
    return escapeHtml(str).replace(/\{\{\s*([\w-]+)\s*\}\}/g, (m, key) => {
      const v = VALUES[key];
      if (!v) return '<span class="cfg-value cfg-value--pending" title="Valeur non définie dans data/config.js">à définir<span class="cfg-flag">à valider</span></span>';
      if (v.aValider) {
        return '<span class="cfg-value cfg-value--pending" title="Valeur provisoire, à valider par la direction">' +
          escapeHtml(v.valeur) + '<span class="cfg-flag">à valider</span></span>';
      }
      return '<span class="cfg-value">' + escapeHtml(v.valeur) + '</span>';
    });
  }

  function normalize(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[’']/g, ' ');
  }

  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = icon('check') + '<span>' + escapeHtml(msg) + '</span>';
    t.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => t.classList.remove('is-visible'), 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function linkTo(id) {
    return location.href.split('#')[0] + '#' + id;
  }

  /* ------------------------------------------------------------------
     Configuration : couleurs, textes, liens, images
     ------------------------------------------------------------------ */
  function hexToRgb(hex) {
    const m = String(hex || '').replace('#', '').match(/^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)].join(', ') : null;
  }

  function applyConfig() {
    const s = CONFIG.serveur || {};
    const c = CONFIG.couleurs || {};
    const root = document.documentElement.style;
    const map = { principal: '--violet', clair: '--violet-light', fonce: '--violet-dark', noir: '--black' };
    Object.keys(map).forEach((k) => {
      if (c[k]) {
        root.setProperty(map[k], c[k]);
        const rgb = hexToRgb(c[k]);
        if (rgb) root.setProperty(map[k] + '-rgb', rgb);
      }
    });

    const texts = Object.assign({}, s, {
      initiales: (s.nom || 'L').trim().charAt(0).toUpperCase()
    });
    $$('[data-config-text]').forEach((el) => {
      const key = el.getAttribute('data-config-text');
      if (texts[key] != null) el.textContent = texts[key];
    });
    if (s.nom) document.title = (s.sousTitre || 'Règlement officiel') + ' — ' + s.nom;

    const liens = CONFIG.liens || {};
    $$('[data-config-link]').forEach((el) => {
      const url = liens[el.getAttribute('data-config-link')];
      if (url) { el.href = url; el.hidden = false; } else { el.hidden = true; }
    });

    const imgs = CONFIG.images || {};
    $$('[data-config-img]').forEach((img) => {
      const src = imgs[img.getAttribute('data-config-img')];
      img.addEventListener('error', () => img.parentElement.classList.add('no-img'));
      img.addEventListener('load', () => img.parentElement.classList.remove('no-img'));
      if (src) img.src = src; else img.parentElement.classList.add('no-img');
    });

    const banner = $('#heroBanner');
    if (banner && imgs.banniere) {
      const probe = new Image();
      probe.onload = () => { banner.style.backgroundImage = 'url("' + imgs.banniere + '")'; banner.classList.add('is-loaded'); };
      probe.src = imgs.banniere;
    }

    $$('[data-icon]').forEach((el) => { el.outerHTML = icon(el.getAttribute('data-icon')); });
  }

  /* ------------------------------------------------------------------
     Construction du règlement
     ------------------------------------------------------------------ */
  const searchIndex = [];
  let totalArticles = 0;

  function articleHTML(article, num, id, cat, sec) {
    const imp = article.important;
    let html = '<article class="rule' + (imp ? ' rule--important' : '') + '" id="' + id + '">';
    html += '<div class="rule__head"><a class="rule__num" href="#' + id + '">Art. ' + num + '</a>';
    if (imp) html += '<span class="badge badge--important">' + icon('alert') + 'Important</span>';
    html += '<button class="rule__copy" data-copy="' + id + '" title="Copier le lien de cet article" aria-label="Copier le lien de l’article ' + num + '">' + icon('link') + '</button></div>';
    html += '<p class="rule__text">' + richText(article.texte) + '</p>';
    if (article.exemple) {
      html += '<div class="rule__example"><span class="badge badge--example">' + icon('bulb') + 'Exemple</span><p>' + richText(article.exemple) + '</p></div>';
    }
    html += '</article>';

    searchIndex.push({
      id, num: 'Art. ' + num, cat: cat.titre, sec: sec.titre,
      text: plainValues(article.texte) + (article.exemple ? ' — Exemple : ' + plainValues(article.exemple) : ''),
      important: !!imp
    });
    return html;
  }

  function termHTML(term, num, id, cat, sec) {
    let html = '<article class="term" id="' + id + '">';
    html += '<div class="term__head"><a class="rule__num" href="#' + id + '">' + num + '</a><h4 class="term__name">' + escapeHtml(term.terme) + '</h4>';
    html += '<button class="rule__copy" data-copy="' + id + '" title="Copier le lien de cette définition" aria-label="Copier le lien">' + icon('link') + '</button></div>';
    html += '<p class="term__def">' + richText(term.definition) + '</p>';
    if (term.exemple) html += '<div class="rule__example"><span class="badge badge--example">' + icon('bulb') + 'Exemple</span><p>' + richText(term.exemple) + '</p></div>';
    html += '</article>';
    searchIndex.push({
      id, num: term.terme, cat: cat.titre, sec: sec.titre,
      text: term.terme + ' — ' + plainValues(term.definition) + (term.exemple ? ' — Exemple : ' + plainValues(term.exemple) : ''),
      important: false, isTerm: true
    });
    return html;
  }

  function tableHTML(t) {
    let html = '<div class="table-wrap"><table class="table"><thead><tr>';
    t.colonnes.forEach((c) => { html += '<th>' + escapeHtml(c) + '</th>'; });
    html += '</tr></thead><tbody>';
    t.lignes.forEach((row) => {
      html += '<tr>';
      row.forEach((cell, i) => {
        html += '<td data-label="' + escapeHtml(t.colonnes[i] || '') + '">' + (i === 0 ? '<strong>' + richText(cell) + '</strong>' : richText(cell)) + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    return html;
  }

  function buildRules() {
    const container = $('#reglement');
    let html = '';

    RULES.forEach((cat, ci) => {
      const cNum = ci + 1;
      let count = 0;
      let sectionsHtml = '';

      (cat.sections || []).forEach((sec, si) => {
        const sNum = cNum + '.' + (si + 1);
        const secId = cat.id + '--' + sec.id;
        let body = '';
        let n = 0;

        if (sec.tableau) body += tableHTML(sec.tableau);
        if (sec.termes) {
          body += '<div class="terms">';
          sec.termes.forEach((t, ti) => { n++; body += termHTML(t, 'L.' + (si + 1) + '.' + (ti + 1), 'art-' + sNum.replace('.', '-') + '-' + (ti + 1), cat, sec); });
          body += '</div>';
        }
        (sec.articles || []).forEach((a, ai) => {
          n++;
          const num = sNum + '.' + (ai + 1);
          body += articleHTML(a, num, 'art-' + num.replace(/\./g, '-'), cat, sec);
        });
        count += n;

        searchIndex.push({ id: secId, num: sNum, cat: cat.titre, sec: sec.titre, text: sec.titre, isSection: true });

        sectionsHtml +=
          '<div class="rsec" id="' + secId + '">' +
            '<button class="rsec__head" aria-expanded="true">' +
              '<span class="rsec__num">' + sNum + '</span>' +
              '<span class="rsec__title">' + escapeHtml(sec.titre) + '</span>' +
              '<span class="rsec__count">' + n + (sec.termes ? (n > 1 ? ' termes' : ' terme') : (n > 1 ? ' articles' : ' article')) + '</span>' +
              '<span class="rsec__chev">' + icon('chevron') + '</span>' +
            '</button>' +
            '<div class="rsec__body"><div class="rsec__inner">' + body + '</div></div>' +
          '</div>';
      });

      totalArticles += count;
      cat._count = count;
      cat._num = cNum;

      html +=
        '<section class="category reveal" id="' + cat.id + '" data-category="' + cat.id + '">' +
          '<header class="category__head">' +
            '<div class="category__icon">' + icon(cat.icone) + '</div>' +
            '<div>' +
              '<p class="eyebrow">Catégorie ' + cNum + ' · ' + count + (cat.type === 'lexique' ? ' termes' : ' articles') + '</p>' +
              '<h2 class="category__title">' + escapeHtml(cat.titre) + '</h2>' +
              (cat.description ? '<p class="category__desc">' + richText(cat.description) + '</p>' : '') +
            '</div>' +
            '<button class="rule__copy category__copy" data-copy="' + cat.id + '" title="Copier le lien de la catégorie" aria-label="Copier le lien de la catégorie">' + icon('link') + '</button>' +
          '</header>' +
          sectionsHtml +
        '</section>';

      searchIndex.push({ id: cat.id, num: 'Catégorie ' + cNum, cat: cat.titre, sec: '', text: cat.titre + ' ' + (cat.description || ''), isCategory: true });
    });

    container.innerHTML = html;
  }

  /* ------------------------------------------------------------------
     Navigation latérale
     ------------------------------------------------------------------ */
  function buildNav() {
    const nav = $('#nav');
    let html = '<ul class="nav__list">';
    html += '<li class="nav__item" data-nav="accueil"><div class="nav__row"><a class="nav__link" href="#accueil" data-nav-link title="Accueil">' + icon('home') + '<span class="nav__label">Accueil</span></a></div></li>';
    RULES.forEach((cat) => {
      html += '<li class="nav__item" data-nav="' + cat.id + '">' +
        '<div class="nav__row">' +
          '<a class="nav__link" href="#' + cat.id + '" data-nav-link title="' + escapeHtml(cat.titre) + '">' + icon(cat.icone) + '<span class="nav__label">' + escapeHtml(cat.titre) + '</span></a>' +
          '<button class="nav__toggle" aria-label="Afficher les sous-catégories de ' + escapeHtml(cat.titre) + '" aria-expanded="false">' + icon('chevron') + '</button>' +
        '</div>' +
        '<ul class="nav__sub">';
      (cat.sections || []).forEach((sec, si) => {
        html += '<li><a href="#' + cat.id + '--' + sec.id + '" data-nav-link><span class="nav__subnum">' + cat._num + '.' + (si + 1) + '</span>' + escapeHtml(sec.titre) + '</a></li>';
      });
      html += '</ul></li>';
    });
    html += '</ul>';
    nav.innerHTML = html;

    nav.addEventListener('click', (e) => {
      const tog = e.target.closest('.nav__toggle');
      if (tog) {
        const item = tog.closest('.nav__item');
        const open = item.classList.toggle('is-open');
        tog.setAttribute('aria-expanded', open);
      }
    });
  }

  /* ------------------------------------------------------------------
     Page d'accueil : statistiques, grille, historique
     ------------------------------------------------------------------ */
  function buildHome() {
    const pending = Object.keys(VALUES).filter((k) => VALUES[k].aValider).length;
    const sections = RULES.reduce((n, c) => n + (c.sections || []).length, 0);
    $('#stats').innerHTML = [
      [RULES.length, 'catégories'],
      [sections, 'sous-catégories'],
      [totalArticles, 'articles et définitions'],
      [pending, 'valeurs à valider']
    ].map((s) => '<div class="stat"><span class="stat__num">' + s[0] + '</span><span class="stat__label">' + s[1] + '</span></div>').join('');

    $('#catGrid').innerHTML = RULES.map((cat) =>
      '<a class="cat-card reveal" href="#' + cat.id + '" data-nav-link>' +
        '<span class="cat-card__icon">' + icon(cat.icone) + '</span>' +
        '<span class="cat-card__body"><span class="cat-card__num">' + String(cat._num).padStart(2, '0') + '</span>' +
        '<span class="cat-card__title">' + escapeHtml(cat.titre) + '</span>' +
        '<span class="cat-card__meta">' + (cat.sections || []).length + ' sous-catégories · ' + cat._count + (cat.type === 'lexique' ? ' termes' : ' articles') + '</span></span>' +
      '</a>').join('');

    $('#changelog').innerHTML = (CONFIG.historique || []).map((h) =>
      '<li class="changelog__item"><div class="changelog__head"><span class="changelog__version">v' + escapeHtml(h.version) + '</span><span class="changelog__date">' + escapeHtml(h.date) + '</span></div>' +
      '<ul>' + (h.changements || []).map((c) => '<li>' + escapeHtml(c) + '</li>').join('') + '</ul></li>').join('') ||
      '<li class="changelog__item">Aucune mise à jour enregistrée.</li>';
  }

  /* ------------------------------------------------------------------
     Sections dépliables
     ------------------------------------------------------------------ */
  function setSection(sec, open) {
    sec.classList.toggle('is-collapsed', !open);
    $('.rsec__head', sec).setAttribute('aria-expanded', open);
  }

  function initCollapsibles() {
    $('#reglement').addEventListener('click', (e) => {
      const head = e.target.closest('.rsec__head');
      if (head) {
        const sec = head.parentElement;
        setSection(sec, sec.classList.contains('is-collapsed'));
      }
    });

    const btn = $('#toggleAllBtn');
    let allOpen = true;
    const render = () => {
      btn.innerHTML = icon(allOpen ? 'fold' : 'unfold');
      btn.title = allOpen ? 'Tout replier' : 'Tout déplier';
      btn.setAttribute('aria-label', btn.title);
    };
    render();
    btn.addEventListener('click', () => {
      allOpen = !allOpen;
      $$('.rsec').forEach((s) => setSection(s, allOpen));
      render();
    });
  }

  /* ------------------------------------------------------------------
     Navigation vers un élément (ancre)
     ------------------------------------------------------------------ */
  function goTo(id, opts) {
    const el = document.getElementById(id);
    if (!el) return;
    const sec = el.closest('.rsec');
    if (sec) setSection(sec, true);
    if (el.classList.contains('rsec')) setSection(el, true);
    closeMobileNav();
    const top = el.getBoundingClientRect().top + window.scrollY - 86;
    window.scrollTo({ top, behavior: opts && opts.instant ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    if (el.matches('.rule, .term')) {
      el.classList.remove('is-flash');
      void el.offsetWidth;
      el.classList.add('is-flash');
    }
  }

  function initLinks() {
    document.addEventListener('click', (e) => {
      const copy = e.target.closest('[data-copy]');
      if (copy) {
        e.preventDefault();
        copyText(linkTo(copy.getAttribute('data-copy')))
          .then(() => toast('Lien copié dans le presse-papiers'))
          .catch(() => toast('Copie impossible — utilisez la barre d’adresse'));
        return;
      }
      const a = e.target.closest('a[href^="#"]');
      if (a) {
        const id = a.getAttribute('href').slice(1);
        if (id && document.getElementById(id)) {
          e.preventDefault();
          goTo(id);
        }
      }
    });

    if (location.hash.length > 1) {
      const id = decodeURIComponent(location.hash.slice(1));
      setTimeout(() => goTo(id, { instant: true }), 60);
    }
    window.addEventListener('hashchange', () => goTo(decodeURIComponent(location.hash.slice(1))));
  }

  /* ------------------------------------------------------------------
     Menu latéral : réduction (bureau) et tiroir (mobile)
     ------------------------------------------------------------------ */
  const mq = window.matchMedia('(max-width: 1024px)');

  function closeMobileNav() {
    document.body.classList.remove('nav-open');
  }

  function initSidebar() {
    const collapseBtn = $('#collapseBtn');
    const menuBtn = $('#menuBtn');
    collapseBtn.innerHTML = icon('panel');
    menuBtn.innerHTML = icon('menu');

    try { if (localStorage.getItem('lunevia-nav-collapsed') === '1') document.body.classList.add('nav-collapsed'); } catch (e) { /* stockage indisponible */ }

    collapseBtn.addEventListener('click', () => {
      if (mq.matches) { closeMobileNav(); return; }
      const c = document.body.classList.toggle('nav-collapsed');
      try { localStorage.setItem('lunevia-nav-collapsed', c ? '1' : '0'); } catch (e) { /* ignoré */ }
    });
    menuBtn.addEventListener('click', () => {
      if (mq.matches) document.body.classList.toggle('nav-open');
      else document.body.classList.toggle('nav-collapsed');
    });
    $('#overlay').addEventListener('click', closeMobileNav);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileNav(); });
  }

  /* ------------------------------------------------------------------
     Catégorie active, progression, retour en haut, apparitions
     ------------------------------------------------------------------ */
  function initScrollSpy() {
    const items = {};
    $$('.nav__item').forEach((li) => { items[li.getAttribute('data-nav')] = li; });
    let current = null;

    const sections = $$('[data-category]');
    const update = () => {
      const y = window.scrollY + 140;
      let active = sections[0];
      sections.forEach((s) => { if (s.offsetTop <= y) active = s; });
      const id = active && active.getAttribute('data-category');
      if (id && id !== current) {
        if (current && items[current]) items[current].classList.remove('is-active');
        if (items[id]) {
          items[id].classList.add('is-active');
          const link = items[id];
          const nav = $('#nav');
          if (link.offsetTop < nav.scrollTop || link.offsetTop > nav.scrollTop + nav.clientHeight - 60) {
            nav.scrollTo({ top: link.offsetTop - 80, behavior: 'smooth' });
          }
        }
        current = id;
      }
    };

    const bar = $('#progressBar');
    const toTop = $('#toTop');
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        toTop.classList.toggle('is-visible', window.scrollY > 700);
        update();
        ticking = false;
      });
    }, { passive: true });
    update();

    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    });
  }

  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.02 });
    els.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------
     Recherche instantanée
     ------------------------------------------------------------------ */
  function highlight(text, terms) {
    // normalize() conserve la longueur pour les caractères accentués précomposés
    const n = normalize(text);
    if (n.length !== text.length) return escapeHtml(text);
    const ranges = [];
    terms.forEach((t) => {
      if (t.length < 2) return;
      let i = n.indexOf(t);
      while (i !== -1) { ranges.push([i, i + t.length]); i = n.indexOf(t, i + t.length); }
    });
    if (!ranges.length) return escapeHtml(text);
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [];
    ranges.forEach((r) => {
      const last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]); else merged.push(r.slice());
    });
    let out = '', pos = 0;
    merged.forEach(([a, b]) => { out += escapeHtml(text.slice(pos, a)) + '<mark>' + escapeHtml(text.slice(a, b)) + '</mark>'; pos = b; });
    return out + escapeHtml(text.slice(pos));
  }

  function snippet(text, term) {
    const n = normalize(text);
    const i = term ? n.indexOf(term) : -1;
    if (i < 0 || text.length <= 160) return text.length > 160 ? text.slice(0, 157) + '…' : text;
    const start = Math.max(0, i - 60);
    return (start > 0 ? '…' : '') + text.slice(start, start + 160) + (start + 160 < text.length ? '…' : '');
  }

  function initSearch() {
    const input = $('#searchInput');
    const box = $('#searchResults');
    const wrap = $('#search');
    let results = [];
    let sel = -1;

    const prepared = searchIndex.map((it) => Object.assign({}, it, {
      _n: normalize(it.num + ' ' + it.cat + ' ' + it.sec + ' ' + it.text),
      _title: normalize(it.num + ' ' + it.sec)
    }));

    function run() {
      const q = normalize(input.value.trim());
      sel = -1;
      if (q.length < 2) { box.innerHTML = ''; wrap.classList.remove('is-open'); return; }
      const terms = q.split(/\s+/).filter(Boolean);
      results = prepared
        .filter((it) => terms.every((t) => it._n.includes(t)))
        .map((it) => {
          let score = 0;
          terms.forEach((t) => { if (it._title.includes(t)) score += 3; if (normalize(it.text).includes(t)) score += 1; });
          if (it.isTerm) score += 2;
          if (it.important) score += 0.5;
          if (it.isCategory || it.isSection) score += 1;
          return { it, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 30)
        .map((r) => r.it);

      if (!results.length) {
        box.innerHTML = '<div class="sr-empty">' + icon('search') + '<p>Aucun résultat pour « ' + escapeHtml(input.value.trim()) + ' »</p></div>';
      } else {
        box.innerHTML = '<div class="sr-count">' + results.length + (results.length >= 30 ? '+' : '') + ' résultat' + (results.length > 1 ? 's' : '') + '</div>' +
          results.map((r, i) =>
            '<a class="sr-item" href="#' + r.id + '" data-i="' + i + '" role="option">' +
              '<span class="sr-item__top"><span class="sr-item__num">' + escapeHtml(r.num) + '</span><span class="sr-item__path">' + escapeHtml(r.cat + (r.sec ? ' › ' + r.sec : '')) + '</span>' + (r.important ? '<span class="sr-item__imp">Important</span>' : '') + '</span>' +
              '<span class="sr-item__text">' + highlight(snippet(r.text, terms[0]), terms) + '</span>' +
            '</a>').join('');
      }
      wrap.classList.add('is-open');
    }

    function move(d) {
      const items = $$('.sr-item', box);
      if (!items.length) return;
      sel = (sel + d + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle('is-selected', i === sel));
      items[sel].scrollIntoView({ block: 'nearest' });
    }

    let timer;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 80); });
    input.addEventListener('focus', () => { if (input.value.trim().length >= 2) run(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') {
        const items = $$('.sr-item', box);
        const target = items[sel >= 0 ? sel : 0];
        if (target) { e.preventDefault(); close(); goTo(target.getAttribute('href').slice(1)); }
      } else if (e.key === 'Escape') { close(); input.blur(); }
    });
    box.addEventListener('click', (e) => {
      const a = e.target.closest('.sr-item');
      if (a) { e.preventDefault(); e.stopPropagation(); close(); goTo(a.getAttribute('href').slice(1)); }
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) wrap.classList.remove('is-open'); });
    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if ((e.key === '/' && !/INPUT|TEXTAREA/.test(tag)) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });

    function close() { wrap.classList.remove('is-open'); }
  }

  /* ------------------------------------------------------------------
     Démarrage
     ------------------------------------------------------------------ */
  function init() {
    buildRules();
    buildNav();
    buildHome();
    applyConfig();
    initCollapsibles();
    initSidebar();
    initLinks();
    initSearch();
    initScrollSpy();
    initReveal();
    document.body.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
