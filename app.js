/* Enciclopédia Trama — App Unificado (Desktop + Celular/PWA) */
(function () {
  // ===== ESTADO =====
  const state = {
    studyId: 'igreja',
    view: 'mapa',       // 'mapa' | 'bastao'
    mobTab: 'mapa',     // 'mapa' | 'lista' | 'bastao' | 'estudo'
    filter: 'todos',
    search: '',
    selectedId: null,
    mariasMode: false,
    milagresMode: false,
    journey: {
      active: false,
      personId: null,
      personName: '',
      stops: [],
      index: 0,
      timer: null
    }
  };

  let map = null;
  let markersLayer = null;
  let journeyLayer = null;

  // Catálogo unificado de estudos
  const STUDIES = [
    {
      id: 'igreja',
      nome: window.ESTUDO_IGREJA.nome,
      subtitulo: window.ESTUDO_IGREJA.subtitulo,
      icone: window.ESTUDO_IGREJA.icone,
      tipo: 'pessoas',
      secondaryLabel: 'Sucessão',
      mobSecondaryLabel: 'Sucessão'
    },
    {
      id: 'biblia',
      nome: window.ESTUDO_BIBLIA.nome,
      subtitulo: window.ESTUDO_BIBLIA.subtitulo,
      icone: window.ESTUDO_BIBLIA.icone,
      tipo: 'marcos',
      secondaryLabel: 'Linha do Tempo',
      mobSecondaryLabel: 'Linha'
    },
    ...window.ESTUDOS_FUTUROS.map((f) => ({
      id: f.id,
      nome: f.nome,
      subtitulo: f.subtitulo,
      icone: f.icone,
      tipo: 'futuro',
      status: f.status,
      personagens: f.personagens,
      secondaryLabel: 'Visão Geral',
      mobSecondaryLabel: 'Lista'
    }))
  ];

  // ===== UTILITÁRIOS =====
  function getStudy(id = state.studyId) {
    return STUDIES.find((s) => s.id === id) || STUDIES[0];
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatYear(y) {
    if (y === null || y === undefined || y === '') return '';
    const n = Number(y);
    if (Number.isNaN(n)) return String(y);
    return n < 0 ? `${Math.abs(n)} a.C.` : `${n} d.C.`;
  }

  function renderGoogleMapsLink(lat, lng) {
    if (typeof lat !== 'number' || typeof lng !== 'number') return '';
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    return `<a class="gmaps-coord-link" href="${url}" target="_blank" rel="noopener">📍 Vá para o Google nessa localização ↗</a>`;
  }

  function getEloColor(elo) {
    if (elo === 'jesus') return '#D97706';
    if (elo === '0-familiares') return '#2E6F40';
    if (elo === '1-apostolos') return '#8B2635';
    if (elo === '2-padres-apostolicos') return '#B8860B';
    if (elo === 'papas') return '#9A3412';
    if (elo === '1b-70-discipulos') return '#C05621';
    if (elo === 'concilios') return '#1D4ED8';
    if (elo === 'influenciaram-biblia') return '#2B4C7E';
    if (elo === 'governantes') return '#475569';
    if (elo === 'eventos') return '#15803D';
    if (elo === 'igrejas') return '#0F766E';
    if (elo === '5-historiadores') return '#5E4B8B';
    return '#58574B';
  }

  function getLifeStops(p) {
    if (p.trajetoVida && p.trajetoVida.length) return p.trajetoVida;
    if (window.TRAJETOS_VIDA && window.TRAJETOS_VIDA[p.id]) return window.TRAJETOS_VIDA[p.id];
    const stops = [];
    if (p.latOrigem && p.lngOrigem) {
      stops.push({
        ano: p.anoInicio ? formatYear(p.anoInicio) : 'Início',
        local: p.cidadeOrigem || 'Origem',
        lat: p.latOrigem,
        lng: p.lngOrigem,
        resumo: `Início / origem registrada para ${p.nome}.`
      });
    }
    if (p.lat && p.lng) {
      stops.push({
        ano: p.anoFim ? formatYear(p.anoFim) : (p.anoInicio ? formatYear(p.anoInicio) : 'Período'),
        local: p.cidade || 'Local principal',
        lat: p.lat,
        lng: p.lng,
        resumo: p.resumoLeigo || 'Local principal registrado neste estudo.'
      });
    }
    return stops;
  }

  function getNotesArrayKey(studyId, itemId) {
    return `trama_notes_v2_${studyId}_${itemId}`;
  }

  function getNotesList(studyId, itemId) {
    const arrKey = getNotesArrayKey(studyId, itemId);
    try {
      const saved = JSON.parse(localStorage.getItem(arrKey) || 'null');
      if (Array.isArray(saved)) return saved;
    } catch (_) {}
    // Migra automaticamente nota antiga única (se existir)
    const legacy = localStorage.getItem(getNoteKey(studyId, itemId));
    if (legacy && legacy.trim()) {
      const migrated = [{ id: Date.now(), autor: 'Dida', data: 'Nota salva', texto: legacy.trim() }];
      try { localStorage.setItem(arrKey, JSON.stringify(migrated)); } catch (_) {}
      return migrated;
    }
    return [];
  }

  function saveNotesList(studyId, itemId, list) {
    try { localStorage.setItem(getNotesArrayKey(studyId, itemId), JSON.stringify(list)); } catch (_) {}
  }

  function renderNotesBlockHtml(studyId, itemId) {
    const curated = (window.NOTAS_CURADORIA && window.NOTAS_CURADORIA[itemId]) || [];
    const notes = getNotesList(studyId, itemId);
    const total = curated.length + notes.length;
    return `
      <div class="detail-block" id="notes-section">
        <h4>Notas do Dida ${total ? `(${total})` : ''}</h4>
        <div class="saved-notes-list">
          ${curated.map((n) => `
            <div class="saved-note-card curated">
              <div class="saved-note-head">
                <strong>✓ ${escapeHtml(n.autor || 'Dida Trama')}</strong>
                <span>${escapeHtml(n.data || '')}</span>
              </div>
              <div class="saved-note-text">${escapeHtml(n.texto)}</div>
            </div>
          `).join('')}
          ${notes.map((n, idx) => `
            <div class="saved-note-card" data-note-idx="${idx}">
              <div class="saved-note-head">
                <strong>${escapeHtml(n.autor || 'Dida')}</strong>
                <span>${escapeHtml(n.data || '')}</span>
              </div>
              <div class="saved-note-text">${escapeHtml(n.texto)}</div>
              <div class="note-actions">
                <button type="button" class="note-action-btn" data-edit-note="${idx}">Editar</button>
                <button type="button" class="note-action-btn danger" data-del-note="${idx}">Excluir</button>
              </div>
            </div>
          `).join('')}
        </div>
        <textarea class="note-textarea" id="note-box" placeholder="Escreva uma nova nota de estudo..."></textarea>
        <button type="button" class="btn-save-note" id="save-note-btn">Salvar nota</button>
      </div>
    `;
  }

  function bindNotesEvents(container, studyId, itemId) {
    const sec = container.querySelector('#notes-section');
    if (!sec) return;

    const saveBtn = sec.querySelector('#save-note-btn');
    const box = sec.querySelector('#note-box');
    saveBtn.addEventListener('click', () => {
      const val = box.value.trim();
      if (!val) return;
      const list = getNotesList(studyId, itemId);
      const now = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const editIdx = saveBtn.dataset.editingIdx;
      if (editIdx !== undefined && editIdx !== '') {
        list[Number(editIdx)].texto = val;
        list[Number(editIdx)].data = `${now} (editada)`;
      } else {
        list.push({ id: Date.now(), autor: 'Dida', data: now, texto: val });
      }
      saveNotesList(studyId, itemId, list);
      sec.outerHTML = renderNotesBlockHtml(studyId, itemId);
      bindNotesEvents(container, studyId, itemId);
    });

    sec.querySelectorAll('[data-edit-note]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.editNote);
        const list = getNotesList(studyId, itemId);
        if (!list[idx]) return;
        box.value = list[idx].texto;
        box.focus();
        saveBtn.dataset.editingIdx = String(idx);
        saveBtn.textContent = 'Salvar edição';
      });
    });

    sec.querySelectorAll('[data-del-note]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.delNote);
        const list = getNotesList(studyId, itemId);
        list.splice(idx, 1);
        saveNotesList(studyId, itemId, list);
        sec.outerHTML = renderNotesBlockHtml(studyId, itemId);
        bindNotesEvents(container, studyId, itemId);
      });
    });
  }

  function renderLinksBlockHtml(itemId) {
    const links = (window.LINKS_REFERENCIA && window.LINKS_REFERENCIA[itemId]) || [];
    if (!links.length) return '';
    return `
      <div class="detail-block">
        <h4>🔗 Links &amp; Vídeos</h4>
        <div class="links-ref-list">
          ${links.map((l) => `
            <a class="ref-link-btn ${escapeHtml(l.tipo || '')}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(l.label)} ↗
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderObrasBlockHtml(itemId) {
    const obras = (window.OBRAS_GALERIA && window.OBRAS_GALERIA[itemId]) || [];
    if (!obras.length) return '';
    return `
      <div class="detail-block">
        <h4>🖼️ Obras &amp; Imagens (${obras.length})</h4>
        <div class="obras-grid">
          ${obras.map((o, i) => `
            <button type="button" class="obra-card" data-obra-id="${escapeHtml(itemId)}" data-obra-idx="${i}">
              <img src="${escapeHtml(o.src)}" alt="${escapeHtml(o.titulo)}" loading="lazy" />
              <div class="obra-card-info">
                <strong>${escapeHtml(o.titulo)}</strong>
                <small>${escapeHtml(o.artista || '')}</small>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindObrasEvents(container) {
    container.querySelectorAll('[data-obra-id]').forEach((b) => {
      b.addEventListener('click', () => {
        const obras = (window.OBRAS_GALERIA && window.OBRAS_GALERIA[b.dataset.obraId]) || [];
        const o = obras[Number(b.dataset.obraIdx)];
        if (!o) return;
        document.getElementById('lightbox-img').src = o.src;
        document.getElementById('lightbox-img').alt = o.titulo;
        document.getElementById('lightbox-title').textContent = o.titulo;
        document.getElementById('lightbox-artist').textContent = o.artista || '';
        document.getElementById('lightbox-local').textContent = o.local || '';
        document.getElementById('obra-lightbox').classList.remove('hidden');
      });
    });
  }

  function initDitosBar() {
    const rawList = window.DITOS_TOPO || [];
    const el = document.getElementById('dito-text');
    const bar = document.getElementById('dito-bar');
    if (!rawList.length || !el || !bar) return;

    // Embaralhamento Fisher-Yates para sempre começar e avançar em ordem aleatória sem repetir até ver todos
    const shuffle = (arr) => {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    let deck = shuffle(rawList);
    let idx = 0;

    const render = () => {
      const d = deck[idx];
      el.textContent = `“${d.texto}” — ${d.autor}`;
    };

    const nextRandom = () => {
      idx++;
      if (idx >= deck.length) {
        deck = shuffle(rawList);
        idx = 0;
      }
      render();
    };

    render();
    bar.addEventListener('click', nextRandom);
    setInterval(nextRandom, 14000);
  }

  function getNoteKey(studyId, itemId) {
    return `trama_note_${studyId}_${itemId}`;
  }

  // ===== MAPA LEAFLET (Esri World Topo — gratuito e sem API key) =====
  function initMap() {
    map = L.map('map', { zoomControl: true }).setView([36.5, 22.0], 5);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 18
    }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
    journeyLayer = L.layerGroup().addTo(map);
  }

  // Cache de retratos da Wikimedia (somente Apóstolos)
  const WIKI_CACHE_KEY = 'trama_wiki_avatars_v2';
  let wikiAvatars = {};
  try { wikiAvatars = JSON.parse(localStorage.getItem(WIKI_CACHE_KEY) || '{}'); } catch (_) { wikiAvatars = {}; }
  const wikiLoading = new Set();

  function getInitials(nome) {
    return String(nome || '?')
      .replace(/\([^)]*\)/g, '')
      .replace(/^(São|Santo|Santa|Virgem|Imperador|Papa|Patriarca)\s+/i, '')
      .replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0] || '')
      .join('')
      .toUpperCase() || '?';
  }

  function isPersonComFoto(person) {
    if (!person || person.elo === 'eventos' || person.elo === 'concilios' || person.elo === 'igrejas' || person.isCidade) return false;
    return true;
  }

  function ensureApostoloAvatar(id) {
    if (window.WIKI_FOTOS_URL && window.WIKI_FOTOS_URL[id]) return;
    if (!window.APOSTOLOS_WIKI_TITLES || !window.APOSTOLOS_WIKI_TITLES[id]) return;
    if (wikiAvatars[id] !== undefined || wikiLoading.has(id)) return;
    wikiLoading.add(id);
    const title = encodeURIComponent(window.APOSTOLOS_WIKI_TITLES[id]);
    fetch(`https://pt.wikipedia.org/api/rest_v1/page/summary/${title}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const src = data && data.thumbnail && data.thumbnail.source ? data.thumbnail.source : '';
        wikiAvatars[id] = src;
        try { localStorage.setItem(WIKI_CACHE_KEY, JSON.stringify(wikiAvatars)); } catch (_) {}
        if (src) {
          document.querySelectorAll(`[data-avatar-id="${id}"]`).forEach((el) => {
            const img = document.createElement('img');
            img.className = el.className.replace('avatar-fallback', '').trim();
            img.src = src;
            img.alt = el.getAttribute('aria-label') || id;
            img.loading = 'lazy';
            img.dataset.avatarId = id;
            el.replaceWith(img);
          });
        }
      })
      .catch(() => { wikiAvatars[id] = ''; })
      .finally(() => wikiLoading.delete(id));
  }

  function renderAvatarHtml(person, sizeClass) {
    if (!isPersonComFoto(person)) return '';
    const preloaded = (window.WIKI_FOTOS_URL && window.WIKI_FOTOS_URL[person.id]) || '';
    const cached = preloaded || wikiAvatars[person.id];
    if (cached) {
      return `<img class="${sizeClass}" src="${escapeHtml(cached)}" alt="${escapeHtml(person.nome)}" loading="lazy" data-avatar-id="${escapeHtml(person.id)}" onerror="this.outerHTML='<span class=\\'${sizeClass} avatar-fallback\\'>${escapeHtml(getInitials(person.nome))}</span>'" />`;
    }
    ensureApostoloAvatar(person.id);
    return `<span class="${sizeClass} avatar-fallback" data-avatar-id="${escapeHtml(person.id)}" aria-label="${escapeHtml(person.nome)}">${escapeHtml(getInitials(person.nome))}</span>`;
  }

  // ===== ESTADO DOS MAPAS HISTÓRICOS =====
  const mapasState = {
    activeId: 'paulo_viagens',
    scale: 1,
    x: 0,
    y: 0,
    dragging: false,
    startX: 0,
    startY: 0
  };

  function applyMapaTransform() {
    const img = document.getElementById('mapas-img');
    if (!img) return;
    img.style.transform = `translate(${mapasState.x}px, ${mapasState.y}px) scale(${mapasState.scale})`;
    const lbl = document.getElementById('mz-level');
    if (lbl) lbl.textContent = `${Math.round(mapasState.scale * 100)}%`;
  }

  function resetMapaZoom() {
    mapasState.scale = 1;
    mapasState.x = 0;
    mapasState.y = 0;
    applyMapaTransform();
  }

  function renderMapasView() {
    const list = window.MAPAS_HISTORICOS || [];
    const active = list.find((m) => m.id === mapasState.activeId) || list[0];
    if (!active) return;

    const left = document.getElementById('mapas-left');
    left.innerHTML = `
      <h3>🧭 Mapas Históricos</h3>
      ${list.map((m) => `
        <button class="mapa-choice-btn ${m.id === active.id ? 'active' : ''}" data-mapa-id="${escapeHtml(m.id)}">
          <strong>${escapeHtml(m.titulo)}</strong>
          <small>${escapeHtml(m.subtitulo)}</small>
        </button>
      `).join('')}
    `;
    left.querySelectorAll('[data-mapa-id]').forEach((b) => {
      b.addEventListener('click', () => {
        mapasState.activeId = b.dataset.mapaId;
        resetMapaZoom();
        renderMapasView();
      });
    });

    document.getElementById('mapas-current-title').textContent = active.titulo;
    const img = document.getElementById('mapas-img');
    if (img.getAttribute('src') !== active.imagem) {
      img.setAttribute('src', active.imagem);
      img.setAttribute('alt', active.titulo);
    }
    applyMapaTransform();

    const right = document.getElementById('mapas-right');
    if (active.indice && active.indice.length) {
      right.classList.remove('hidden');
      right.innerHTML = `
        <h3>📋 Índice (${active.indice.length} pontos)</h3>
        ${active.indice.map((txt, idx) => `
          <div class="indice-item">
            <span class="indice-num">${idx + 1}</span>
            <span>${escapeHtml(txt)}</span>
          </div>
        `).join('')}
      `;
    } else {
      right.classList.add('hidden');
      right.innerHTML = '';
    }
  }

  // ===== SELETOR DE ESTUDOS =====
  function renderStudySelectors() {
    const sel = document.getElementById('study-selector');
    sel.innerHTML = STUDIES.map(
      (s) => `<option value="${s.id}" ${s.id === state.studyId ? 'selected' : ''}>${s.icone} ${escapeHtml(s.nome)}</option>`
    ).join('');

    const modalList = document.getElementById('study-modal-list');
    modalList.innerHTML = STUDIES.map(
      (s) => `
        <button class="study-option-btn ${s.id === state.studyId ? 'active' : ''}" data-study="${s.id}">
          <strong>${s.icone} ${escapeHtml(s.nome)}</strong>
          <small>${escapeHtml(s.subtitulo)}</small>
        </button>
      `
    ).join('');

    modalList.querySelectorAll('.study-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchStudy(btn.dataset.study);
        document.getElementById('study-modal').classList.add('hidden');
      });
    });
  }

  function switchStudy(studyId) {
    stopJourney();
    state.mariasMode = false;
    state.milagresMode = false;
    state.studyId = studyId;
    state.filter = 'todos';
    state.search = '';
    state.selectedId = null;
    state.view = 'mapa';
    state.mobTab = 'mapa';
    document.getElementById('search-input').value = '';
    closeDetail();

    const s = getStudy(studyId);
    document.getElementById('study-subtitle').textContent = s.subtitulo;
    document.getElementById('tab-secondary').textContent = s.secondaryLabel;
    document.getElementById('mob-secondary').querySelector('small').textContent = s.mobSecondaryLabel;
    const wipBanner = document.getElementById('wip-banner');
    const wipName = document.getElementById('wip-study-name');
    if (wipBanner && wipName) {
      if (studyId === 'igreja') {
        wipBanner.classList.add('hidden');
      } else {
        wipName.textContent = s.nome;
        wipBanner.classList.remove('hidden');
      }
    }
    renderStudySelectors();
    updateViewButtons();
    renderAll(true);
  }

  // ===== FILTROS (mantendo exatamente a estrutura original do Dida) =====
  function getChipsForStudy() {
    if (state.studyId === 'igreja') {
      return [
        { id: 'jesus', label: 'Jesus Cristo' },
        { id: '0-familiares', label: 'Família' },
        { id: '1-apostolos', label: 'Apóstolos' },
        { id: '1b-70-discipulos', label: 'Pós-Apóstolos' },
        { id: '2-padres-apostolicos', label: 'Pais da Igreja' },
        { id: 'influenciaram-biblia', label: 'Influenciaram a Bíblia' },
        { id: 'maes-de-deus', label: 'Mães de Deus' },
        { id: 'milagres', label: 'Milagres e Contos' },
        { id: 'igrejas', label: 'Igrejas' },
        { id: 'papas', label: 'Papas' },
        { id: 'concilios', label: 'Concílios' },
        { id: '5-historiadores', label: 'Historiadores' },
        { id: 'governantes', label: 'Governantes' },
        { id: 'cidades', label: 'Cidades' },
        { id: 'eventos', label: 'Evento' },
        { id: 'com-trajeto', label: '🛤️ Com Trajeto' },
        { id: 'todos', label: 'Todos' }
      ];
    }
    if (state.studyId === 'biblia') {
      return [
        { id: 'todos', label: 'Todos' },
        ...window.ESTUDO_BIBLIA.CAMADAS.map((c) => ({ id: c, label: c.replace(/^\d+\.\s*/, '') }))
      ];
    }
    return [{ id: 'todos', label: 'Todos' }];
  }

  function renderFilterChips() {
    const container = document.getElementById('filter-chips');
    const chips = getChipsForStudy();
    container.innerHTML = chips
      .map(
        (c) => `<button class="chip ${state.filter === c.id ? 'active' : ''}" data-filter="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
      )
      .join('');
    container.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.filter === 'maes-de-deus') {
          state.milagresMode = false;
          state.filter = 'maes-de-deus';
          renderFilterChips();
          enterMariasMode();
          return;
        }
        if (btn.dataset.filter === 'milagres') {
          state.mariasMode = false;
          state.filter = 'milagres';
          renderFilterChips();
          enterMilagresMode();
          return;
        }
        state.mariasMode = false;
        state.milagresMode = false;
        state.filter = btn.dataset.filter;
        renderFilterChips();
        renderAll(false);
      });
    });
  }

  function getCartasAsEventos() {
    const db = window.CARTAS_E_TEXTOS;
    if (!db) return [];
    const paulinas = (db.cartasPaulinas || []).map((c) => ({
      id: c.id,
      nome: c.nome,
      titulo: `${c.abrev} · ${c.grupo} (${c.dataAprox})`,
      elo: 'eventos',
      categoria: 'Carta Paulina',
      isCarta: true,
      isPaulina: true,
      ordemCarta: c.ordem || 99,
      anoInicio: c.dataAprox,
      anoFim: '',
      cidade: c.destinatario,
      lat: c.lat,
      lng: c.lng,
      resumoLeigo: c.resumo,
      cartaData: c
    }));
    const outros = (db.outrosTextos || []).map((c, idx) => ({
      id: c.id,
      nome: c.nome,
      titulo: `${c.autor || c.grupo} (${c.dataAprox})`,
      elo: 'eventos',
      categoria: 'Texto da Igreja',
      isCarta: true,
      isPaulina: false,
      ordemCarta: 100 + idx,
      anoInicio: c.dataAprox,
      anoFim: '',
      cidade: c.localEscrita,
      lat: c.lat,
      lng: c.lng,
      resumoLeigo: c.resumo,
      cartaData: c
    }));
    return [...paulinas, ...outros];
  }

  function getIgrejaList() {
    const base = window.ESTUDO_IGREJA.PERSONAGENS || [];
    const extras = window.FAMILIA_EXTRA_PERSONAGENS || [];
    const bispos = window.BISPOS_EXTRA_PERSONAGENS || [];
    const hist = window.HISTORIADORES_EXTRA || [];
    const igrejas = (window.IGREJAS_EXTRA || []).filter((i) => i.elo !== 'igrejas_hide');
    const cartas = getCartasAsEventos();
    return [...base, ...extras, ...bispos, ...hist, ...igrejas, ...cartas];
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    const s = getStudy();

    if (s.id === 'igreja') {
      if (state.filter === 'cidades') {
        const cidadesObj = window.ESTUDO_IGREJA.CIDADES || {};
        return Object.keys(cidadesObj)
          .filter((nome) => !q || nome.toLowerCase().includes(q))
          .map((nome) => {
            const cidadeBase = nome.split(' (')[0].toLowerCase();
            const rel = getIgrejaList().filter(
              (p) =>
                (p.cidade && p.cidade.toLowerCase().includes(cidadeBase)) ||
                (p.cidadeOrigem && p.cidadeOrigem.toLowerCase().includes(cidadeBase))
            );
            return {
              id: `cidade_${nome}`,
              isCidade: true,
              nome,
              cidade: `${rel.length} registro(s) ligado(s)`,
              elo: 'cidades',
              lat: cidadesObj[nome].lat,
              lng: cidadesObj[nome].lng,
              relacionados: rel
            };
          });
      }
      return getIgrejaList()
        .filter((p) => {
          if (state.filter === 'com-trajeto') {
            if (!(window.TRAJETOS_VIDA && window.TRAJETOS_VIDA[p.id])) return false;
          } else if (state.filter !== 'todos') {
            const matchElo = p.elo === state.filter || (p.elosExtras && p.elosExtras.includes(state.filter));
            if (!matchElo) return false;
          }
          if (!q) return true;
          return [p.nome, p.titulo, p.cidade, p.cidadeOrigem, p.resumoLeigo, p.anoInicio, p.anoFim]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(q);
        })
        .sort((a, b) => {
          if (state.filter === '0-familiares') return (a.ordemFamilia || 999) - (b.ordemFamilia || 999);
          if (state.filter === '1-apostolos') {
            const pA = a.ordemApostolo || 999;
            const pB = b.ordemApostolo || 999;
            if (pA !== pB) return pA - pB;
          }
          if (state.filter === 'igrejas') {
            return (a.ordemIgreja || 999) - (b.ordemIgreja || 999);
          }
          if (state.filter === 'eventos') {
            // Cartas Paulinas sempre por cima, depois Outros Textos, depois eventos gerais
            const cA = a.isCarta ? a.ordemCarta : 999;
            const cB = b.isCarta ? b.ordemCarta : 999;
            if (cA !== cB) return cA - cB;
          }
          const ordA = a.anoOrdem !== undefined ? a.anoOrdem : (Number(a.anoInicio) || 9999);
          const ordB = b.anoOrdem !== undefined ? b.anoOrdem : (Number(b.anoInicio) || 9999);
          if (ordA !== ordB) return ordA - ordB;
          return (Number(a.anoFim) || 9999) - (Number(b.anoFim) || 9999);
        });
    }

    if (s.id === 'biblia') {
      return window.ESTUDO_BIBLIA.MARCOS.filter((m) => {
        if (state.filter !== 'todos' && m.camada !== state.filter) return false;
        if (!q) return true;
        return [m.marco_documento_personagem, m.local, m.data_aproximada, m.resumo_debate, m.camada]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q);
      });
    }

    return (s.personagens || []).filter((p) => {
      if (!q) return true;
      return [p.nome, p.titulo, p.cidade, p.cidadeOrigem, p.resumoLeigo]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }

  // ===== RENDERIZAÇÃO =====
  function renderAll(fitBounds = false) {
    const items = getFilteredItems();
    renderFilterChips();
    if (state.mariasMode) {
      const marias = window.MARIAS_MUNDO || [];
      renderMariasSidebar();
      renderMariasMarkers(fitBounds);
      document.getElementById('study-counter').textContent = `${marias.length} Mães de Deus`;
      document.getElementById('sidebar-count').textContent = marias.length;
      return;
    }

    if (state.milagresMode) {
      const milagres = window.MILAGRES_CONTOS || [];
      renderMilagresSidebar();
      renderMilagresMarkers(fitBounds);
      document.getElementById('study-counter').textContent = `${milagres.length} Milagres e Contos`;
      document.getElementById('sidebar-count').textContent = milagres.length;
      return;
    }

    renderSidebar(items);
    renderMarkers(items, fitBounds);
    if (state.view === 'bastao') renderAltView(items);

    const counter = document.getElementById('study-counter');
    counter.textContent = `${items.length} registro(s)`;
    document.getElementById('sidebar-count').textContent = items.length;
  }

  function renderSidebar(items) {
    const list = document.getElementById('sidebar-list');
    const s = getStudy();
    document.getElementById('sidebar-title').textContent =
      s.id === 'biblia' ? 'Marcos da Bíblia' : 'Personagens & Eventos';

    if (!items.length) {
      list.innerHTML = `<div style="padding:18px;text-align:center;color:#5F5D57;font-size:0.88rem;">
        ${s.tipo === 'futuro' && !s.personagens.length
          ? 'Tema pronto para receber seus primeiros estudos!'
          : 'Nenhum registro encontrado.'}
      </div>`;
      return;
    }

    if (s.id === 'biblia') {
      list.innerHTML = items
        .map(
          (m) => `
          <button class="list-item ${state.selectedId === m.id ? 'selected' : ''}" data-id="${escapeHtml(m.id)}">
            <div class="list-item-top">
              <span class="list-item-name">${escapeHtml(m.marco_documento_personagem)}</span>
              <span class="list-item-year">${escapeHtml(m.data_aproximada)}</span>
            </div>
            <div class="list-item-sub">${escapeHtml(m.local || '')}</div>
          </button>`
        )
        .join('');
    } else {
      list.innerHTML = items
        .map((p) => {
          const hasRich = (p.trajetoVida && p.trajetoVida.length) || (window.TRAJETOS_VIDA && window.TRAJETOS_VIDA[p.id]);
          const yr = p.anoInicio ? `${formatYear(p.anoInicio)}${p.anoFim ? ' – ' + formatYear(p.anoFim) : ''}` : '';
          return `
            <button class="list-item ${state.selectedId === p.id ? 'selected' : ''}" style="border-left-color:${getEloColor(p.elo)}" data-id="${escapeHtml(p.id)}">
              <div class="list-item-row">
                ${renderAvatarHtml(p, 'avatar-sm')}
                <div class="list-item-body">
                  <div class="list-item-top">
                    <span class="list-item-name">${escapeHtml(p.nome)}</span>
                    ${yr ? `<span class="list-item-year">${escapeHtml(yr)}</span>` : ''}
                  </div>
                  <div class="list-item-sub">${escapeHtml(p.cidade || p.titulo || '')}</div>
                  ${hasRich ? `<span class="badge-trajeto">🛤️ Trajeto</span>` : ''}
                </div>
              </div>
            </button>`;
        })
        .join('');
    }

    list.querySelectorAll('.list-item').forEach((btn) => {
      btn.addEventListener('click', () => selectItem(btn.dataset.id));
    });
  }

  function renderMarkers(items, fitBounds) {
    markersLayer.clearLayers();
    if (state.journey.active) return; // enquanto está no trajeto, destaca só o trajeto

    const s = getStudy();
    const bounds = [];

    items.forEach((item) => {
      const lat = item.lat;
      const lng = item.lng;
      if (lat == null || lng == null) return;

      const color = s.id === 'biblia'
        ? (window.ESTUDO_BIBLIA.STATUS_COLORS[item.status_do_texto] || '#58574B')
        : getEloColor(item.elo);

      const marker = L.circleMarker([lat, lng], {
        radius: 8,
        fillColor: color,
        color: '#FFFFFF',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(markersLayer);

      const label = s.id === 'biblia' ? item.marco_documento_personagem : item.nome;
      marker.bindTooltip(label, { direction: 'top', offset: [0, -6] });
      marker.on('click', () => selectItem(item.id));
      bounds.push([lat, lng]);
    });

    if (fitBounds && bounds.length) {
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: s.id === 'ciencia' ? 5 : 6 });
    }
  }

  // ===== CADEIA DE PASSAGEM DE BASTÃO =====
  function buildAncestryChain(personId) {
    const all = getIgrejaList();
    const byId = Object.fromEntries(all.map((p) => [p.id, p]));
    const chain = [];
    const seen = new Set();
    let curr = byId[personId];
    while (curr && !seen.has(curr.id)) {
      seen.add(curr.id);
      chain.unshift(curr);
      curr = curr.mestreId ? byId[curr.mestreId] : null;
    }
    return chain;
  }

  // ===== SELECIONAR ITEM E ABRIR FICHA =====
  function selectItem(id) {
    // Se havia um trajeto de OUTRA pessoa aberto no mapa, fecha e limpa na hora!
    if (state.journey.active && state.journey.personId !== id) {
      stopJourney();
    }
    state.selectedId = id;
    const s = getStudy();
    const panel = document.getElementById('detail-panel');
    const content = document.getElementById('detail-content');

    // No celular, se estava na aba Lista/Bastão, volta para o Mapa para ver o pino
    if (window.innerWidth <= 768 && state.mobTab === 'lista') {
      setMobileTab('mapa');
    }

    if (s.id === 'biblia') {
      const m = window.ESTUDO_BIBLIA.MARCOS.find((x) => x.id === id);
      if (!m) return;
      if (m.lat != null && m.lng != null) map.setView([m.lat, m.lng], Math.max(map.getZoom(), 6));
      const note = localStorage.getItem(getNoteKey(s.id, m.id)) || '';
      content.innerHTML = `
        <span class="detail-kicker">${escapeHtml(m.camada)}</span>
        <h2 class="detail-title">${escapeHtml(m.marco_documento_personagem)}</h2>
        <p class="detail-subtitle">${escapeHtml(m.status_do_texto || '')}</p>
        <div class="detail-meta-grid">
          <div class="meta-box"><small>Data</small><strong>${escapeHtml(m.data_aproximada)}</strong></div>
          <div class="meta-box"><small>Local</small><strong>${escapeHtml(m.local)}</strong></div>
        </div>
        <div class="detail-block">
          <h4>Resumo do Estudo</h4>
          <p class="detail-text">${escapeHtml(m.resumo_debate)}</p>
        </div>
        ${m.fonte_caderno ? `<div class="detail-block"><h4>Fonte / Referência</h4><p class="detail-text" style="font-size:0.86rem;">${escapeHtml(m.fonte_caderno)}</p></div>` : ''}
        <div class="detail-block">
          <h4>Suas Anotações</h4>
          <textarea class="note-textarea" id="note-box" placeholder="Escreva uma nota pessoal...">${escapeHtml(note)}</textarea>
          <button class="btn-save-note" id="save-note-btn">Salvar anotação</button>
        </div>
      `;
    } else {
      if (id.startsWith('cidade_')) {
        const nomeCidade = id.replace('cidade_', '');
        const coords = window.ESTUDO_IGREJA.CIDADES[nomeCidade];
        if (!coords) return;
        const dossie = (window.CIDADES_DOSSIE && window.CIDADES_DOSSIE[nomeCidade]) || null;
        if (coords.lat != null && coords.lng != null) map.flyTo([coords.lat, coords.lng], dossie ? 10 : 7, { duration: 0.8 });
        const cidadeBase = nomeCidade.split(' (')[0].split(' /')[0].toLowerCase();
        const relAuto = window.ESTUDO_IGREJA.PERSONAGENS.filter(
          (p) =>
            (p.cidade && p.cidade.toLowerCase().includes(cidadeBase)) ||
            (p.cidadeOrigem && p.cidadeOrigem.toLowerCase().includes(cidadeBase))
        );
        const relMap = new Map();
        if (dossie && dossie.vinculadosIds) {
          dossie.vinculadosIds.forEach((vid) => {
            const found = window.ESTUDO_IGREJA.PERSONAGENS.find((p) => p.id === vid);
            if (found) relMap.set(found.id, found);
          });
        }
        relAuto.forEach((r) => relMap.set(r.id, r));
        const rel = Array.from(relMap.values());

        content.innerHTML = `
          <span class="detail-kicker">Cidade Histórica${dossie ? ' • Arqueologia' : ''}</span>
          <h2 class="detail-title" style="padding-right:34px;">${escapeHtml(nomeCidade)}</h2>
          <p class="detail-subtitle">${rel.length} registro(s) ligado(s)</p>
          ${dossie && dossie.selo ? `
            <div class="cidade-selo-pill" style="color:${dossie.seloCor};background:${dossie.seloBg};border-color:${dossie.seloCor}55;">
              ${escapeHtml(dossie.selo)}
            </div>` : ''}
          ${coords.lat != null && coords.lng != null ? `
            <div class="detail-meta-grid">
              <div class="meta-box" style="grid-column: 1 / -1;"><small>Coordenadas</small><strong>${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}</strong>${renderGoogleMapsLink(coords.lat, coords.lng)}</div>
            </div>` : ''}
          ${dossie ? `
            <div class="detail-block">
              <p class="detail-text">${escapeHtml(dossie.resumo)}</p>
              ${dossie.rota ? `<div class="cidade-rota-box"><strong>🧭 Rota:</strong> ${escapeHtml(dossie.rota)}</div>` : ''}
            </div>
            <div class="detail-block">
              <h4>${escapeHtml(dossie.achadoTitulo)}</h4>
              <p class="detail-text">${escapeHtml(dossie.achadoTexto)}</p>
              ${dossie.notaHistorica ? `<p class="detail-text" style="margin-top:8px;font-style:italic;color:var(--text-muted);">${escapeHtml(dossie.notaHistorica)}</p>` : ''}
              ${dossie.docId ? `
                <button type="button" class="btn-life-map btn-marias-world" id="btn-cidade-doc" data-doc-id="${escapeHtml(dossie.docId)}">
                  ${escapeHtml(dossie.docLabel || '📜 Abrir em Documentos ↗')}
                </button>` : ''}
            </div>
            ${dossie.fotos && dossie.fotos.length ? `
              <div class="detail-block">
                <h4>Fotos do Sítio Arqueológico</h4>
                <div class="obras-grid">
                  ${dossie.fotos.map((f, i) => `
                    <button type="button" class="obra-card cidade-foto-card" data-foto-idx="${i}">
                      <img src="${escapeHtml(f.src)}" alt="${escapeHtml(f.legenda)}" loading="lazy" />
                      <div class="obra-card-info"><small>${escapeHtml(f.legenda)}</small></div>
                    </button>`).join('')}
                </div>
              </div>` : ''}
            ${dossie.referencias && dossie.referencias.length ? `
              <div class="detail-block">
                <h4>Fontes e Referências</h4>
                ${dossie.referencias.map((ref) => `<a href="${escapeHtml(ref.url)}" target="_blank" rel="noopener" class="gmaps-coord-link" style="display:block;margin-bottom:4px;">📰 ${escapeHtml(ref.label)}</a>`).join('')}
              </div>` : ''}
          ` : ''}
          <div class="detail-block">
            <h4>Quem passou, viveu ou atuou aqui</h4>
            <div class="link-chips">
              ${rel.map((r) => `<button class="link-chip" data-jump="${escapeHtml(r.id)}">${escapeHtml(r.nome)}</button>`).join('') || '<span style="color:#666;font-size:0.86rem;">Nenhum registro ligado ainda.</span>'}
            </div>
          </div>
        `;
        const docBtn = document.getElementById('btn-cidade-doc');
        if (docBtn) {
          docBtn.addEventListener('click', () => {
            mapasState.activeId = docBtn.dataset.docId;
            switchView('mapas');
          });
        }
        if (dossie && dossie.fotos && dossie.fotos.length) {
          content.querySelectorAll('.cidade-foto-card').forEach((btn) => {
            btn.addEventListener('click', () => {
              const f = dossie.fotos[Number(btn.dataset.fotoIdx)];
              if (!f) return;
              document.getElementById('lightbox-img').src = f.src;
              document.getElementById('lightbox-img').alt = f.legenda;
              document.getElementById('lightbox-title').textContent = nomeCidade;
              document.getElementById('lightbox-artist').textContent = f.legenda;
              document.getElementById('lightbox-local').textContent = 'Arquivo Arqueológico — Enciclopédia Trama';
              document.getElementById('obra-lightbox').classList.remove('hidden');
            });
          });
        }
        content.querySelectorAll('[data-jump]').forEach((b) => {
          b.addEventListener('click', () => {
            state.filter = 'todos';
            selectItem(b.dataset.jump);
          });
        });
        panel.classList.remove('hidden');
        renderSidebar(getFilteredItems());
        return;
      }

      const list = s.id === 'igreja' ? getIgrejaList() : (s.personagens || []);
      const p = list.find((x) => x.id === id);
      if (!p) return;
      if (p.lat != null && p.lng != null && !state.journey.active) {
        map.setView([p.lat, p.lng], Math.max(map.getZoom(), s.id === 'ciencia' ? 5 : 6));
      }

      // Ficha especial para Cartas e Textos (dentro de Home -> Evento)
      if (p.isCarta && p.cartaData) {
        const c = p.cartaData;
        const db = window.CARTAS_E_TEXTOS || {};
        const note = localStorage.getItem(getNoteKey(s.id, p.id)) || '';
        content.innerHTML = `
          <span class="detail-kicker">${escapeHtml(c.grupo)}</span>
          <h2 class="detail-title" style="padding-right:34px;">${escapeHtml(c.nome)}</h2>
          ${c.grego || c.latim ? `<p class="carta-orig">${escapeHtml(c.grego || '')}${c.grego && c.latim ? ' · ' : ''}${escapeHtml(c.latim || '')}</p>` : ''}
          <div class="detail-meta-grid">
            <div class="meta-box"><small>${p.isPaulina ? 'Enviada para' : 'Autor'}</small><strong>${escapeHtml(p.isPaulina ? c.destinatario : (c.autor || '—'))}</strong></div>
            <div class="meta-box"><small>Data aproximada</small><strong>${escapeHtml(c.dataAprox || '—')}</strong></div>
            <div class="meta-box" style="grid-column:1/-1;"><small>Local de escrita</small><strong>${escapeHtml(c.localEscrita || '—')}</strong></div>
          </div>
          <div class="detail-block">
            <h4>Sobre este texto</h4>
            <p class="detail-text" style="white-space:pre-line;">${escapeHtml(c.resumo)}</p>
          </div>
          ${c.autoria ? `
            <div class="detail-block">
              <h4>Autoria</h4>
              <p class="detail-text">${escapeHtml(c.autoria)}</p>
            </div>` : ''}
          ${p.isPaulina && db.cartasPerdidas && db.cartasPerdidas.length ? `
            <div class="carta-perdidas">
              <h4>Cartas Paulinas mencionadas / perdidas</h4>
              <ul>
                ${db.cartasPerdidas.map((txt) => `<li>${escapeHtml(txt)}</li>`).join('')}
              </ul>
            </div>` : ''}
          <div class="detail-block">
            <h4>Estudo Dida (Notas)</h4>
            <textarea class="note-textarea" id="note-box" placeholder="Escreva aqui suas notas de estudo...">${escapeHtml(note)}</textarea>
            <button class="btn-save-note" id="save-note-btn">Salvar anotação</button>
          </div>
        `;
        const saveBtn = document.getElementById('save-note-btn');
        if (saveBtn) {
          saveBtn.addEventListener('click', () => {
            localStorage.setItem(getNoteKey(s.id, id), document.getElementById('note-box').value);
            saveBtn.textContent = 'Salvo ✓';
            setTimeout(() => (saveBtn.textContent = 'Salvar anotação'), 1400);
          });
        }
        panel.classList.remove('hidden');
        renderSidebar(getFilteredItems());
        return;
      }

      const stops = getLifeStops(p);
      const especiais = (window.TRAJETOS_ESPECIAIS && window.TRAJETOS_ESPECIAIS[p.id]) || [];
      const pdfInfo = (window.APOSTOLOS_PDF && window.APOSTOLOS_PDF[p.id]) || (window.FAMILIA_PDF && window.FAMILIA_PDF[p.id]) || (window.PERSONAGENS_RESUMOS_EXTRA && window.PERSONAGENS_RESUMOS_EXTRA[p.id]) || null;
      const chain = s.id === 'igreja' ? buildAncestryChain(p.id) : [];
      const discipulos = s.id === 'igreja' && p.discipulosIds
        ? p.discipulosIds.map((did) => list.find((x) => x.id === did)).filter(Boolean)
        : [];
      const note = localStorage.getItem(getNoteKey(s.id, p.id)) || '';

      // Ordem pedida por Dida (sem a palavra "Resumão"):
      // 1. Pessoa -> 2. Fatos / História -> 3. Trajeto(s) no mapa -> 4. Morte -> 5. Passagem de Bastão -> 6. Estudo Dida
      content.innerHTML = `
        <span class="detail-kicker">${escapeHtml(p.categoria || s.nome)}</span>
        <div class="detail-header-row">
          ${renderAvatarHtml(p, 'avatar-lg')}
          <div>
            <h2 class="detail-title" style="padding-right:34px;">${escapeHtml(p.nome)}</h2>
            <p class="detail-subtitle">${escapeHtml(p.titulo || '')}</p>
          </div>
        </div>

        <div class="detail-meta-grid">
          <div class="meta-box"><small>Período</small><strong>${escapeHtml(p.anoInicio ? `${formatYear(p.anoInicio)}${p.anoFim ? ' – ' + formatYear(p.anoFim) : ''}` : 'A definir')}</strong></div>
          <div class="meta-box"><small>Local principal</small><strong>${escapeHtml(p.cidade || '—')}</strong>${renderGoogleMapsLink(p.lat, p.lng)}</div>
        </div>

        <div class="detail-block">
          ${pdfInfo ? `
            <div class="pdf-resumo-list">
              <div class="pdf-resumo-item">
                <strong>Período aproximado de vida / ministério</strong>
                <p>${escapeHtml(pdfInfo.periodoAproximado)}</p>
              </div>
              <div class="pdf-resumo-item">
                <strong>Onde estava na crucificação</strong>
                <p>${escapeHtml(pdfInfo.ondeEstavaCrucificacao)}</p>
              </div>
              <div class="pdf-resumo-item">
                <strong>Para onde foi em missão e morte</strong>
                <p>${escapeHtml(pdfInfo.missaoEMorteResumo)}</p>
              </div>
              <div class="pdf-resumo-item">
                <strong>História</strong>
                <p>${escapeHtml(pdfInfo.resumoHistoria)}</p>
              </div>
            </div>
          ` : `
            <p class="detail-text">${escapeHtml(p.resumoLeigo || 'Ainda em construção.')}</p>
          `}
        </div>

        ${(stops.length || especiais.length) ? `
          <div class="detail-block">
            <h4>Trajeto de Vida no Mapa</h4>
            ${stops.length ? `
              <button class="btn-life-map" id="btn-start-journey">
                🛤️ ${p.id === 'jesus' ? 'Mapa da Vida de Jesus' : 'Ver vida no mapa'} (${stops.length} ${stops.length === 1 ? 'parada' : 'paradas'})
              </button>` : ''}
            ${especiais.map((esp, i) => `
              <button class="btn-life-map btn-life-map-secondary" data-special-idx="${i}">
                ${escapeHtml(esp.label)} (${esp.stops.length} paradas)
              </button>`).join('')}
            ${p.id === 'maria_nazare' && window.MARIAS_MUNDO && window.MARIAS_MUNDO.length ? `
              <button class="btn-life-map btn-marias-world" id="btn-marias-world">
                🌍 As principais Mães de Deus pelo mundo (${window.MARIAS_MUNDO.length})
              </button>` : ''}
          </div>` : ''}

        ${pdfInfo && (pdfInfo.morteOnde || pdfInfo.morteComo) ? `
          <div class="detail-block">
            <h4>✝️ Morte</h4>
            <div class="morte-box">
              <div>
                <strong>Onde morreu</strong>
                <p>${escapeHtml(pdfInfo.morteOnde)}</p>
              </div>
              <div>
                <strong>Como morreu</strong>
                <p>${escapeHtml(pdfInfo.morteComo)}</p>
              </div>
            </div>
          </div>` : ''}

        ${p.sucessaoBispos && p.sucessaoBispos.length ? `
          <div class="detail-block">
            <h4>🏛️ Sucessão de Bispos e Patriarcas (${p.sucessaoBispos.length})</h4>
            <div class="bispo-list">
              ${p.sucessaoBispos.map((b) => b.id ? `
                <button class="bispo-row linked" data-jump="${escapeHtml(b.id)}">
                  <span class="bispo-num">${escapeHtml(b.num)}</span>
                  <div class="bispo-info">
                    <strong>${escapeHtml(b.nome)} ↗</strong>
                    <small>${escapeHtml(b.periodo)}</small>
                  </div>
                </button>` : `
                <div class="bispo-row">
                  <span class="bispo-num">${escapeHtml(b.num)}</span>
                  <div class="bispo-info">
                    <strong>${escapeHtml(b.nome)}</strong>
                    <small>${escapeHtml(b.periodo)}</small>
                  </div>
                </div>`).join('')}
            </div>
          </div>` : ''}

        ${chain.length > 1 ? `
          <div class="detail-block">
            <h4>🤝 Passagem de Bastão (de Jesus até aqui)</h4>
            <div class="bastao-chain">
              ${chain.map((c, idx) => `
                ${idx > 0 ? '<div class="chain-arrow">↓ passou o bastão para</div>' : ''}
                <button class="chain-step ${c.id === p.id ? 'current' : ''}" data-jump="${escapeHtml(c.id)}">
                  <span>${escapeHtml(c.nome)}</span>
                </button>
              `).join('')}
            </div>
          </div>` : ''}

        ${discipulos.length ? `
          <div class="detail-block">
            <h4>➡️ Passou o bastão para</h4>
            <div class="link-chips">
              ${discipulos.map((d) => `<button class="link-chip" data-jump="${escapeHtml(d.id)}">${escapeHtml(d.nome)}</button>`).join('')}
            </div>
          </div>` : ''}

        ${renderObrasBlockHtml(p.id)}

        ${renderLinksBlockHtml(p.id)}

        ${renderNotesBlockHtml(s.id, p.id)}
      `;

      const startBtn = document.getElementById('btn-start-journey');
      if (startBtn) startBtn.addEventListener('click', () => startJourney(p, stops, p.id === 'jesus' ? 'Vida de Jesus' : p.nome));
      const mariasBtn = document.getElementById('btn-marias-world');
      if (mariasBtn) mariasBtn.addEventListener('click', () => enterMariasMode());
      content.querySelectorAll('[data-special-idx]').forEach((b) => {
        b.addEventListener('click', () => {
          const esp = especiais[Number(b.dataset.specialIdx)];
          if (esp) startJourney(p, esp.stops, `${p.nome} — ${esp.label.replace(/^[^\s]+\s*/, '')}`);
        });
      });
      content.querySelectorAll('[data-jump]').forEach((b) => {
        b.addEventListener('click', () => {
          stopJourney();
          selectItem(b.dataset.jump);
        });
      });
    }

    bindNotesEvents(content, s.id, id);
    bindObrasEvents(content);

    panel.classList.remove('hidden');
    renderSidebar(getFilteredItems());
  }

  function closeDetail() {
    document.getElementById('detail-panel').classList.add('hidden');
    state.selectedId = null;
  }

  // ===== TRAJETO DE VIDA NO MAPA =====
  function startJourney(person, stops, customTitle) {
    stopJourney();
    state.journey.active = true;
    state.journey.personId = person.id;
    state.journey.personName = customTitle || person.nome;
    state.journey.stops = stops;
    state.journey.index = 0;

    // No celular, fecha a ficha para mostrar o mapa + player limpo
    if (window.innerWidth <= 768) {
      document.getElementById('detail-panel').classList.add('hidden');
      setMobileTab('mapa');
    } else if (state.view !== 'mapa') {
      switchView('mapa');
    }

    markersLayer.clearLayers();
    document.body.classList.add('in-journey');
    document.getElementById('jp-person-name').textContent = state.journey.personName;
    document.getElementById('journey-player').classList.remove('hidden');
    drawJourney();
  }

  function drawJourney() {
    journeyLayer.clearLayers();
    const { stops, index } = state.journey;
    if (!stops.length) return;

    // Passo a passo: mostra SOMENTE até a parada atual (1 -> 1-2 -> 1-2-3...)
    const visibleStops = stops.slice(0, index + 1);
    const coords = visibleStops.map((st) => [st.lat, st.lng]);

    if (coords.length > 1) {
      // Trechos anteriores (mais suaves)
      if (coords.length > 2) {
        L.polyline(coords.slice(0, -1), {
          color: '#8B2635',
          weight: 3,
          dashArray: '6, 6',
          opacity: 0.45
        }).addTo(journeyLayer);
      }
      // Último trecho (destaque do passo atual)
      L.polyline(coords.slice(-2), {
        color: '#8B2635',
        weight: 4.5,
        dashArray: '8, 6',
        opacity: 0.95
      }).addTo(journeyLayer);
    }

    visibleStops.forEach((st, idx) => {
      const isActive = idx === index;
      const pinBg = st.faseCor && !isActive ? `style="background:${st.faseCor}"` : (st.faseCor && isActive ? `style="background:${st.faseCor};box-shadow:0 0 0 3px #FFF, 0 3px 10px rgba(0,0,0,0.4)"` : '');
      const icon = L.divIcon({
        className: '',
        html: `<div class="journey-pin ${isActive ? 'active-stop' : ''}" ${pinBg}>${idx + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      const mk = L.marker([st.lat, st.lng], {
        icon,
        zIndexOffset: isActive ? 1000 : idx * 10
      }).addTo(journeyLayer);
      mk.bindTooltip(`${idx + 1}. ${st.local} (${st.ano})`, { direction: 'top', offset: [0, -10] });
      mk.on('click', () => {
        state.journey.index = idx;
        drawJourney();
      });
    });

    const cur = stops[index];
    const stepInfoEl = document.querySelector('.jp-step-info');
    const stepNumEl = document.getElementById('jp-step-num');
    const phaseBadgeEl = document.getElementById('jp-phase-badge');

    stepNumEl.textContent = `${index + 1}/${stops.length}`;
    document.getElementById('jp-step-year').textContent = cur.ano || '';
    document.getElementById('jp-step-local').textContent = cur.local || '';
    document.getElementById('jp-step-resumo').textContent = cur.resumo || '';
    const gmapsEl = document.getElementById('jp-gmaps-link');
    if (gmapsEl) {
      if (typeof cur.lat === 'number' && typeof cur.lng === 'number') {
        gmapsEl.href = `https://www.google.com/maps/search/?api=1&query=${cur.lat},${cur.lng}`;
        gmapsEl.classList.remove('hidden');
      } else {
        gmapsEl.classList.add('hidden');
      }
    }

    if (cur.fase) {
      phaseBadgeEl.textContent = cur.fase;
      phaseBadgeEl.style.background = cur.faseCor || 'var(--crimson)';
      phaseBadgeEl.classList.remove('hidden');
      if (stepInfoEl) {
        stepInfoEl.style.background = cur.faseBg || '';
        stepInfoEl.style.borderLeftColor = cur.faseCor || '';
      }
      stepNumEl.style.color = cur.faseCor || '';
      stepNumEl.style.borderColor = cur.faseCor ? `${cur.faseCor}55` : '';
      stepNumEl.style.background = 'rgba(255, 255, 255, 0.55)';
    } else {
      phaseBadgeEl.classList.add('hidden');
      if (stepInfoEl) {
        stepInfoEl.style.background = '';
        stepInfoEl.style.borderLeftColor = '';
      }
      stepNumEl.style.color = '';
      stepNumEl.style.borderColor = '';
      stepNumEl.style.background = '';
    }

    // Zoom inteligente conforme a distância do passo atual
    if (index === 0) {
      // Se todas as paradas estão bem próximas (ex.: dentro de Jerusalém), já começa em zoom 16!
      const isCityScale = stops.length > 1 && map.distance([stops[0].lat, stops[0].lng], [stops[stops.length - 1].lat, stops[stops.length - 1].lng]) < 5000;
      map.flyTo([cur.lat, cur.lng], isCityScale ? 16 : 9, { duration: 0.85 });
    } else {
      const prev = stops[index - 1];
      const distKm = map.distance([prev.lat, prev.lng], [cur.lat, cur.lng]) / 1000;
      if (distKm > 400) {
        // Viagem longa (ex.: Belém -> Egito, Alemanha -> EUA): enquadra o trecho inteiro
        map.flyToBounds([[prev.lat, prev.lng], [cur.lat, cur.lng]], {
          paddingTopLeft: [60, 60],
          paddingBottomRight: [60, 210],
          maxZoom: 7,
          duration: 0.9
        });
      } else if (distKm > 80) {
        // Viagem regional (ex.: Nazaré -> Jerusalém): zoom médio
        map.flyToBounds([[prev.lat, prev.lng], [cur.lat, cur.lng]], {
          paddingTopLeft: [70, 70],
          paddingBottomRight: [70, 220],
          maxZoom: 9,
          duration: 0.85
        });
      } else if (distKm < 2.5) {
        // Dentro da mesma cidade (ex.: Últimas 24h em Jerusalém): aproxima nos prédios/ruas!
        map.flyTo([cur.lat, cur.lng], 16, { duration: 0.8 });
      } else {
        // Mesmo entorno (ex.: Galileia / Jerusalém): aproxima bem!
        map.flyTo([cur.lat, cur.lng], 10, { duration: 0.85 });
      }
    }
  }

  function stopJourney() {
    if (state.journey.timer) {
      clearInterval(state.journey.timer);
      state.journey.timer = null;
    }
    state.journey.active = false;
    document.body.classList.remove('in-journey');
    document.getElementById('jp-play').textContent = '▶ Play';
    document.getElementById('journey-player').classList.add('hidden');
    if (journeyLayer) journeyLayer.clearLayers();
    if (markersLayer) renderMarkers(getFilteredItems(), false);
  }

  // ===== MODO: AS PRINCIPAIS MÃES DE DEUS PELO MUNDO =====
  function enterMariasMode() {
    const marias = window.MARIAS_MUNDO || [];
    if (!marias.length) return;
    stopJourney();
    state.mariasMode = true;
    state.filter = 'maes-de-deus';
    renderFilterChips();
    state.selectedId = marias[0].id; // começa destacando Schoenstatt
    if (window.innerWidth <= 768) {
      document.getElementById('detail-panel').classList.add('hidden');
      renderAll(true);
      setMobileTab('lista');
      return;
    }
    if (state.view !== 'mapa') {
      switchView('mapa');
    }
    renderAll(true);
    selectMaria(marias[0].id, false);
  }

  function exitMariasMode(returnToMaria) {
    state.mariasMode = false;
    state.filter = returnToMaria ? '0-familiares' : 'todos';
    renderFilterChips();
    state.selectedId = returnToMaria ? 'maria_nazare' : null;
    renderAll(true);
    if (returnToMaria) {
      selectItem('maria_nazare');
    } else {
      closeDetail();
    }
  }

  function renderMariasSidebar() {
    const list = document.getElementById('sidebar-list');
    const marias = window.MARIAS_MUNDO || [];
    document.getElementById('sidebar-title').textContent = 'Mães de Deus pelo Mundo';
    list.innerHTML = `
      <button type="button" class="marias-back-btn" id="btn-marias-back">
        ← Voltar para Maria de Nazaré
      </button>
      <button type="button" class="marias-back-btn marias-mobile-map-btn" id="btn-marias-mob-map">
        🗺️ Ver todas as ${marias.length} no mapa
      </button>
      ${marias.map((m) => `
        <button class="list-item marias-item ${state.selectedId === m.id ? 'selected' : ''} ${m.destaque ? 'marias-destaque' : ''}" data-maria-id="${escapeHtml(m.id)}">
          <div class="list-item-row">
            ${m.imagem ? `<img class="maria-thumb-sm" src="${escapeHtml(m.imagem)}" alt="${escapeHtml(m.nome)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><span class="maria-num-pill" style="display:none">${m.num}</span>` : `<span class="maria-num-pill">${m.num}</span>`}
            <div class="list-item-body">
              <div class="list-item-top">
                <span class="list-item-name">${escapeHtml(m.nome)}</span>
                <span class="list-item-year">${escapeHtml(m.ano || '')}</span>
              </div>
              <div class="list-item-sub">${escapeHtml(m.local)}</div>
              ${m.destaque ? `<span class="maria-destaque-badge">⭐ Em revisão p/ aprovação do padre</span>` : ''}
            </div>
          </div>
        </button>
      `).join('')}
    `;
    const backBtn = document.getElementById('btn-marias-back');
    if (backBtn) backBtn.addEventListener('click', () => exitMariasMode(true));
    const mobMapBtn = document.getElementById('btn-marias-mob-map');
    if (mobMapBtn) mobMapBtn.addEventListener('click', () => { setMobileTab('mapa'); renderMariasMarkers(true); });
    list.querySelectorAll('[data-maria-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectMaria(btn.dataset.mariaId, true));
    });
  }

  function renderMariasMarkers(fitBounds) {
    markersLayer.clearLayers();
    const marias = window.MARIAS_MUNDO || [];
    const bounds = [];
    marias.forEach((m) => {
      if (typeof m.lat !== 'number' || typeof m.lng !== 'number') return;
      const isSelected = state.selectedId === m.id;
      const icon = L.divIcon({
        className: '',
        html: `<div class="maria-pin ${m.destaque ? 'maria-pin-destaque' : ''} ${isSelected ? 'maria-pin-active' : ''}">${m.num}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      const mk = L.marker([m.lat, m.lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : (m.destaque ? 500 : m.num)
      }).addTo(markersLayer);
      mk.bindTooltip(`${m.num}. ${m.nome} — ${m.pais}`, { direction: 'top', offset: [0, -10] });
      mk.on('click', () => selectMaria(m.id, true));
      bounds.push([m.lat, m.lng]);
    });
    if (fitBounds && bounds.length) {
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 4 });
    }
  }

  function selectMaria(id, shouldFly = true) {
    const marias = window.MARIAS_MUNDO || [];
    const m = marias.find((x) => x.id === id);
    if (!m) return;
    state.selectedId = m.id;
    if (window.innerWidth <= 768) {
      setMobileTab('mapa');
    }
    renderMariasSidebar();
    renderMariasMarkers(false);

    if (shouldFly && map) {
      map.flyTo([m.lat, m.lng], 7, { duration: 0.85 });
    }

    const panel = document.getElementById('detail-panel');
    const content = document.getElementById('detail-content');
    panel.classList.remove('hidden');

    content.innerHTML = `
      <span class="detail-kicker">Mães de Deus pelo Mundo • #${m.num} de ${marias.length}</span>
      <div class="detail-header-row">
        ${m.imagem ? `<img class="maria-avatar-img" src="${escapeHtml(m.imagem)}" alt="${escapeHtml(m.nome)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="maria-avatar-lg" style="display:none">${m.num}</div>` : `<div class="maria-avatar-lg">${m.num}</div>`}
        <div>
          <h2 class="detail-title" style="padding-right:34px;">${escapeHtml(m.nome)}</h2>
          <p class="detail-subtitle">${escapeHtml(m.local)}</p>
        </div>
      </div>

      ${m.imagem ? `
        <div class="maria-hero-photo">
          <img src="${escapeHtml(m.imagem)}" alt="${escapeHtml(m.nome)}" loading="lazy" />
          <small>${m.imagem.startsWith('./') ? 'Imagem oficial' : 'Imagem de referência (Wikimedia Commons) — pronta para revisão/substituição'}</small>
        </div>` : ''}

      ${m.destaque ? `
        <div class="maria-destaque-box">
          <strong>⭐ Destaque Principal</strong>
          <p>${escapeHtml(m.statusRevisao || 'Em aprofundamento editorial.')}</p>
        </div>` : ''}

      <div class="detail-meta-grid">
        <div class="meta-box"><small>Ano / Período</small><strong>${escapeHtml(m.ano || 'A definir')}</strong></div>
        <div class="meta-box"><small>País</small><strong>${escapeHtml(m.pais || '—')}</strong></div>
        <div class="meta-box" style="grid-column: 1 / -1;"><small>Coordenadas</small><strong>${m.lat.toFixed(6)}, ${m.lng.toFixed(6)}</strong>${renderGoogleMapsLink(m.lat, m.lng)}</div>
      </div>

      <div class="detail-block">
        <h4>História e Devoção</h4>
        <p class="detail-text">${escapeHtml(m.resumo || 'Em construção.')}</p>
        ${m.resumoWiki && m.resumoWiki !== m.resumo ? `
          <p class="detail-text" style="margin-top:8px;">${escapeHtml(m.resumoWiki)}</p>` : ''}
        ${m.wikiUrl ? `
          <p style="margin-top:8px;font-size:0.8rem;">
            <a href="${escapeHtml(m.wikiUrl)}" target="_blank" rel="noopener" style="color:#1E5AA8;font-weight:700;text-decoration:none;">
              📖 Ler verbete completo na Wikipédia ↗
            </a>
          </p>` : ''}
      </div>

      <div class="detail-block">
        <button class="btn-life-map btn-marias-world" id="btn-maria-focus">
          📍 Focar este santuário no mapa
        </button>
        <button class="btn-life-map btn-life-map-secondary" id="btn-maria-return">
          ← Voltar para Virgem Maria (Maria de Nazaré)
        </button>
      </div>

      ${renderNotesBlockHtml('marias', m.id)}
    `;

    const focusBtn = document.getElementById('btn-maria-focus');
    if (focusBtn) focusBtn.addEventListener('click', () => map.flyTo([m.lat, m.lng], 12, { duration: 0.9 }));
    const returnBtn = document.getElementById('btn-maria-return');
    if (returnBtn) returnBtn.addEventListener('click', () => exitMariasMode(true));
    bindNotesEvents(content, 'marias', m.id);
  }

  // ===== MODO: MILAGRES, MISTÉRIOS E CONTOS DA TRADIÇÃO =====
  function enterMilagresMode() {
    const items = window.MILAGRES_CONTOS || [];
    if (!items.length) return;
    stopJourney();
    state.mariasMode = false;
    state.milagresMode = true;
    state.filter = 'milagres';
    renderFilterChips();
    state.selectedId = items[0].id;
    if (window.innerWidth <= 768) {
      document.getElementById('detail-panel').classList.add('hidden');
      renderAll(true);
      setMobileTab('lista');
      return;
    }
    if (state.view !== 'mapa') {
      switchView('mapa');
    }
    renderAll(true);
    selectMilagre(items[0].id, false);
  }

  function exitMilagresMode() {
    state.milagresMode = false;
    state.filter = 'todos';
    renderFilterChips();
    state.selectedId = null;
    renderAll(true);
    closeDetail();
  }

  function renderMilagresSidebar() {
    const list = document.getElementById('sidebar-list');
    const items = window.MILAGRES_CONTOS || [];
    document.getElementById('sidebar-title').textContent = 'Milagres e Contos';
    list.innerHTML = `
      <div class="milagre-disclaimer">
        <strong>Nota editorial:</strong> reúne relatos populares, investigações e tradições de fé. Nem todos são aprovados ou considerados dogma pela Igreja Católica.
      </div>
      <button type="button" class="marias-back-btn" id="btn-milagres-back">
        ← Voltar para a Enciclopédia
      </button>
      <button type="button" class="marias-back-btn marias-mobile-map-btn" id="btn-milagres-mob-map">
        🗺️ Ver todos os ${items.length} no mapa
      </button>
      ${items.map((m) => `
        <button class="list-item milagre-item ${state.selectedId === m.id ? 'selected' : ''}" style="border-left-color:${m.catCor || '#9B2C2C'}" data-milagre-id="${escapeHtml(m.id)}">
          <div class="list-item-row">
            <span class="maria-num-pill" style="background:${m.catCor || '#9B2C2C'}">${m.num}</span>
            <div class="list-item-body">
              <div class="list-item-top">
                <span class="list-item-name">${escapeHtml(m.nome)}</span>
                <span class="list-item-year">${escapeHtml(m.ano || '')}</span>
              </div>
              <div class="list-item-sub">${escapeHtml(m.local)}</div>
              <span class="milagre-cat-badge" style="color:${m.catCor};border-color:${m.catCor}55;background:${m.catCor}14">${escapeHtml(m.categoria)}</span>
            </div>
          </div>
        </button>
      `).join('')}
    `;
    const backBtn = document.getElementById('btn-milagres-back');
    if (backBtn) backBtn.addEventListener('click', () => exitMilagresMode());
    const mobMapBtn = document.getElementById('btn-milagres-mob-map');
    if (mobMapBtn) mobMapBtn.addEventListener('click', () => { setMobileTab('mapa'); renderMilagresMarkers(true); });
    list.querySelectorAll('[data-milagre-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectMilagre(btn.dataset.milagreId, true));
    });
  }

  function renderMilagresMarkers(fitBounds) {
    markersLayer.clearLayers();
    const items = window.MILAGRES_CONTOS || [];
    const bounds = [];
    items.forEach((m) => {
      if (typeof m.lat !== 'number' || typeof m.lng !== 'number') return;
      const isSelected = state.selectedId === m.id;
      const icon = L.divIcon({
        className: '',
        html: `<div class="milagre-pin ${isSelected ? 'milagre-pin-active' : ''}" style="background:${m.catCor || '#9B2C2C'}">${m.num}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      const mk = L.marker([m.lat, m.lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : m.num
      }).addTo(markersLayer);
      mk.bindTooltip(`${m.num}. ${m.nome} — ${m.pais}`, { direction: 'top', offset: [0, -10] });
      mk.on('click', () => selectMilagre(m.id, true));
      bounds.push([m.lat, m.lng]);
    });
    if (fitBounds && bounds.length) {
      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 5 });
    }
  }

  function selectMilagre(id, shouldFly = true) {
    const items = window.MILAGRES_CONTOS || [];
    const m = items.find((x) => x.id === id);
    if (!m) return;
    state.selectedId = m.id;
    if (window.innerWidth <= 768) {
      setMobileTab('mapa');
    }
    renderMilagresSidebar();
    renderMilagresMarkers(false);

    if (shouldFly && map) {
      map.flyTo([m.lat, m.lng], 7, { duration: 0.85 });
    }

    const panel = document.getElementById('detail-panel');
    const content = document.getElementById('detail-content');
    panel.classList.remove('hidden');

    content.innerHTML = `
      <span class="detail-kicker">${escapeHtml(m.categoria)} • #${m.num} de ${items.length}</span>
      <div class="detail-header-row">
        <div class="maria-avatar-lg" style="background:${m.catCor || '#9B2C2C'}">${m.num}</div>
        <div>
          <h2 class="detail-title" style="padding-right:34px;">${escapeHtml(m.nome)}</h2>
          <p class="detail-subtitle">${escapeHtml(m.local)}</p>
        </div>
      </div>

      <div class="milagre-disclaimer" style="margin-bottom:12px;">
        <strong>Nota editorial:</strong> este registro descreve um relato, tradição popular ou fenômeno investigado — não significa confirmação oficial ou dogma do Vaticano.
      </div>

      <div class="detail-meta-grid">
        <div class="meta-box"><small>Período / Data</small><strong>${escapeHtml(m.ano || 'A definir')}</strong></div>
        <div class="meta-box"><small>País</small><strong>${escapeHtml(m.pais || '—')}</strong></div>
        <div class="meta-box" style="grid-column: 1 / -1;"><small>Coordenadas</small><strong>${m.lat.toFixed(6)}, ${m.lng.toFixed(6)}</strong>${renderGoogleMapsLink(m.lat, m.lng)}</div>
      </div>

      <div class="detail-block">
        <h4>Relato e Contexto</h4>
        <p class="detail-text">${escapeHtml(m.resumo || 'Em construção.')}</p>
      </div>

      <div class="detail-block">
        <button class="btn-life-map" style="background:${m.catCor || '#9B2C2C'}" id="btn-milagre-focus">
          📍 Focar este local no mapa
        </button>
        <button class="btn-life-map btn-life-map-secondary" id="btn-milagre-return">
          ← Voltar para a Enciclopédia
        </button>
      </div>

      ${renderNotesBlockHtml('milagres', m.id)}
    `;

    const focusBtn = document.getElementById('btn-milagre-focus');
    if (focusBtn) focusBtn.addEventListener('click', () => map.flyTo([m.lat, m.lng], 12, { duration: 0.9 }));
    const returnBtn = document.getElementById('btn-milagre-return');
    if (returnBtn) returnBtn.addEventListener('click', () => exitMilagresMode());
    bindNotesEvents(content, 'milagres', m.id);
  }

  function togglePlayJourney() {
    const btn = document.getElementById('jp-play');
    if (state.journey.timer) {
      clearInterval(state.journey.timer);
      state.journey.timer = null;
      btn.textContent = '▶ Play';
      return;
    }
    btn.textContent = '⏸ Pausar';
    state.journey.timer = setInterval(() => {
      if (state.journey.index < state.journey.stops.length - 1) {
        state.journey.index++;
        drawJourney();
      } else {
        clearInterval(state.journey.timer);
        state.journey.timer = null;
        btn.textContent = '▶ Play';
      }
    }, 3200);
  }

  // ===== VISÃO ALTERNATIVA (PASSAGEM DE BASTÃO / LINHA DO TEMPO) =====
  function renderAltView(items) {
    const alt = document.getElementById('alt-view');
    const s = getStudy();

    if (s.id === 'igreja') {
      const grupos = [
        { elo: 'jesus', titulo: 'Jesus Cristo' },
        { elo: '0-familiares', titulo: 'Elo 0 — Família de Jesus e Precursor' },
        { elo: '1-apostolos', titulo: 'Elo 1 — Apóstolos' },
        { elo: '1b-70-discipulos', titulo: 'Elo 2 — 70 Pós-Apóstolos / Discípulos' },
        { elo: '2-padres-apostolicos', titulo: 'Elo 3 — Pais da Igreja e Bispos' },
        { elo: 'igrejas', titulo: 'Primeiras Igrejas / Centros Cristãos' },
        { elo: 'papas', titulo: 'Papas' },
        { elo: 'concilios', titulo: 'Concílios' },
        { elo: 'influenciaram-biblia', titulo: 'Influenciaram a Bíblia' },
        { elo: 'governantes', titulo: 'Governantes / Imperadores' },
        { elo: '5-historiadores', titulo: 'Historiadores' },
        { elo: 'eventos', titulo: 'Eventos e Cartas' }
      ];
      const baseList = getIgrejaList();
      alt.innerHTML = `
        <div class="alt-intro">
          <h2>🤝 Sucessão</h2>
          <p>Toque na oliveira para ampliar ou escolha um grupo abaixo.</p>
        </div>
        <div class="sucessao-oliveira-card" id="open-oliveira-zoom" title="Toque para ampliar no modo Mapas">
          <img src="./assets/mapas/sucessao_jesus_oliveira.jpg" alt="A Sucessão de Jesus — Oliveira estilizada" loading="lazy" />
          <small>Toque na imagem para ampliar com zoom</small>
        </div>
        ${grupos.map((g) => {
          const members = baseList.filter((p) => p.elo === g.elo);
          if (!members.length) return '';
          return `
            <div class="elo-group">
              <button type="button" class="elo-group-title" data-toggle-group="1">
                <span>${g.titulo} (${members.length})</span>
                <span class="elo-chevron">▸</span>
              </button>
              <div class="elo-cards">
                ${members.map((p) => `
                  <button class="elo-card" style="border-left-color:${getEloColor(p.elo)}" data-open="${escapeHtml(p.id)}">
                    <strong>${escapeHtml(p.nome)}</strong>
                    <small>${escapeHtml(p.cidade || p.titulo || '')}</small>
                  </button>`).join('')}
              </div>
            </div>`;
        }).join('')}
      `;
      const oliveiraCard = document.getElementById('open-oliveira-zoom');
      if (oliveiraCard) {
        oliveiraCard.addEventListener('click', () => {
          mapasState.activeId = 'sucessao_oliveira';
          resetMapaZoom();
          switchView('mapas');
        });
      }
      alt.querySelectorAll('[data-toggle-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.closest('.elo-group').classList.toggle('open');
        });
      });
    } else if (s.id === 'biblia') {
      alt.innerHTML = `
        <div class="alt-intro">
          <h2>📜 Linha do Tempo da Formação da Bíblia</h2>
          <p>Toque em qualquer marco para ver detalhes no mapa e o resumo do estudo.</p>
        </div>
        <div class="timeline-list">
          ${items.map((m) => `
            <button class="tl-card" data-open="${escapeHtml(m.id)}">
              <div class="tl-year">${escapeHtml(m.data_aproximada)} · ${escapeHtml(m.camada)}</div>
              <div class="tl-title">${escapeHtml(m.marco_documento_personagem)}</div>
              <div class="tl-sub">${escapeHtml(m.resumo_debate)}</div>
            </button>`).join('')}
        </div>
      `;
    } else {
      alt.innerHTML = `
        <div class="empty-state">
          <h3>${s.icone} ${escapeHtml(s.nome)}</h3>
          <p>${items.length
            ? 'Toque no Mapa para explorar os personagens já cadastrados neste tema.'
            : 'Este estudo já está reservado na Enciclopédia. Quando você trouxer os resumos do NotebookLM, vamos preenchendo aqui!'}</p>
        </div>
      `;
    }

    alt.querySelectorAll('[data-open]').forEach((b) => {
      b.addEventListener('click', () => {
        switchView('mapa');
        selectItem(b.dataset.open);
      });
    });
  }

  // ===== ESTADO DA VISÃO MAPAS (HISTÓRIA POR DATA OU LOCAL) =====
  let historiaMap = null;
  let historiaLayer = null;
  const historiaState = {
    mode: 'data', // 'data' | 'local'
    de: 60,
    ate: 100,
    city: 'Jerusalém',
    playing: false,
    timer: null
  };

  function initHistoriaMap() {
    if (historiaMap) return;
    const el = document.getElementById('historia-map');
    if (!el) return;
    historiaMap = L.map('historia-map', { zoomControl: true }).setView([36.8, 22.0], 4);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles © Esri'
    }).addTo(historiaMap);
    historiaLayer = L.layerGroup().addTo(historiaMap);
  }

  function normCityName(raw) {
    if (!raw) return '';
    return String(raw)
      .split('/')[0]
      .split('(')[0]
      .split('—')[0]
      .replace(/[,;].*$/, '')
      .trim();
  }

  function parseStopYears(anoStr, fallbackStart, fallbackEnd) {
    const s = String(anoStr || '');
    const nums = [];
    const re = /(\d{1,4})\s*(a\.C\.|d\.C\.)?/gi;
    let m;
    while ((m = re.exec(s)) !== null) {
      let n = parseInt(m[1], 10);
      if (isNaN(n)) continue;
      const isAC = m[2] && /a\.c/i.test(m[2]);
      if (!m[2] && /a\.c/i.test(s) && !/d\.c/i.test(s)) n = -n;
      else if (isAC) n = -n;
      nums.push(n);
    }
    if (nums.length >= 2) {
      return [Math.min(nums[0], nums[1]), Math.max(nums[0], nums[1])];
    }
    if (nums.length === 1) return [nums[0], nums[0]];
    return [fallbackStart, fallbackEnd];
  }

  function fmtYearShort(y) {
    if (y === undefined || y === null || isNaN(y)) return '?';
    return y < 0 ? `${Math.abs(y)} a.C.` : `${y} d.C.`;
  }

  function getHistoriaEntries() {
    const people = getIgrejaList().filter((p) => {
      if (!p || !isPersonComFoto(p)) return false;
      if (p.elo === 'igrejas' || p.elo === 'igrejas_hide' || p.elo === 'eventos' || p.elo === 'concilios') return false;
      return true;
    });
    const entries = [];
    people.forEach((p) => {
      const a0 = (typeof p.anoInicio === 'number') ? p.anoInicio : 0;
      const a1 = (typeof p.anoFim === 'number') ? p.anoFim : a0 + 30;
      const stops = (window.TRAJETOS_VIDA && window.TRAJETOS_VIDA[p.id]) || null;
      if (stops && stops.length) {
        stops.forEach((st) => {
          if (typeof st.lat !== 'number' || typeof st.lng !== 'number') return;
          const [s0, s1] = parseStopYears(st.ano, a0, a1);
          entries.push({
            person: p,
            anoInicio: s0,
            anoFim: s1,
            anoLabel: st.ano || `${fmtYearShort(s0)} – ${fmtYearShort(s1)}`,
            local: st.local || p.cidade || '',
            cityKey: normCityName(st.local || p.cidade || ''),
            lat: st.lat,
            lng: st.lng,
            resumo: st.resumo || p.resumoLeigo || '',
            tradicao: /tradi[çc][ãa]o/i.test(st.local || '') || /tradi[çc][ãa]o/i.test(st.resumo || '')
          });
        });
      } else if (typeof p.lat === 'number' && typeof p.lng === 'number') {
        entries.push({
          person: p,
          anoInicio: a0,
          anoFim: a1,
          anoLabel: `${fmtYearShort(a0)} – ${fmtYearShort(a1)}`,
          local: p.cidade || '',
          cityKey: normCityName(p.cidade || ''),
          lat: p.lat,
          lng: p.lng,
          resumo: p.resumoLeigo || '',
          tradicao: /tradi[çc][ãa]o/i.test(p.nome || '') || /tradi[çc][ãa]o/i.test(p.titulo || '')
        });
      }
    });
    return entries;
  }

  function populateHistoriaCities(entries) {
    const sel = document.getElementById('hist-city-select');
    if (!sel) return;
    const counts = new Map();
    entries.forEach((e) => {
      if (!e.cityKey || e.cityKey.length < 3) return;
      counts.set(e.cityKey, (counts.get(e.cityKey) || 0) + 1);
    });
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    if (!sorted.some(([c]) => c === historiaState.city) && sorted.length) {
      historiaState.city = sorted[0][0];
    }
    sel.innerHTML = sorted.map(([c, n]) =>
      `<option value="${escapeHtml(c)}" ${c === historiaState.city ? 'selected' : ''}>${escapeHtml(c)} (${n})</option>`
    ).join('');
  }

  function makeHistoriaAvatarIcon(person) {
    const color = getEloColor(person.elo) || '#6b4e2e';
    const pre = (window.WIKI_FOTOS_URL && window.WIKI_FOTOS_URL[person.id]) || wikiAvatars[person.id] || '';
    const inner = pre
      ? `<img src="${escapeHtml(pre)}" alt="${escapeHtml(person.nome)}" loading="lazy" />`
      : escapeHtml(getInitials(person.nome));
    return L.divIcon({
      className: 'hist-avatar-marker',
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -18],
      html: `<div class="hist-avatar-pin" style="border-color:${escapeHtml(color)};background:${escapeHtml(color)}">${inner}</div>`
    });
  }

  function stopHistoriaPlay() {
    if (historiaState.timer) {
      clearInterval(historiaState.timer);
      historiaState.timer = null;
    }
    historiaState.playing = false;
    const btn = document.getElementById('hist-play');
    if (btn) {
      btn.textContent = '▶ Play';
      btn.classList.remove('playing');
    }
  }

  function toggleHistoriaPlay() {
    if (historiaState.playing) {
      stopHistoriaPlay();
      return;
    }
    historiaState.playing = true;
    const btn = document.getElementById('hist-play');
    if (btn) {
      btn.textContent = '⏸ Pausar';
      btn.classList.add('playing');
    }
    historiaState.timer = setInterval(() => {
      const span = Math.max(10, historiaState.ate - historiaState.de);
      let nextDe = historiaState.de + 10;
      if (nextDe > 450) nextDe = -5;
      historiaState.de = nextDe;
      historiaState.ate = nextDe + span;
      document.getElementById('hist-de').value = historiaState.de;
      document.getElementById('hist-ate').value = historiaState.ate;
      document.getElementById('hist-slider').value = Math.min(500, Math.max(-5, historiaState.de));
      document.querySelectorAll('.hist-preset').forEach((p) => p.classList.remove('active'));
      renderHistoriaView();
    }, 1800);
  }

  function renderHistoriaView() {
    initHistoriaMap();
    if (!historiaMap || !historiaLayer) return;

    const allEntries = getHistoriaEntries();
    populateHistoriaCities(allEntries);

    const isData = historiaState.mode === 'data';
    document.getElementById('hist-controls-data').classList.toggle('hidden', !isData);
    document.getElementById('hist-controls-local').classList.toggle('hidden', isData);
    document.querySelectorAll('.hist-mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.hmode === historiaState.mode);
    });

    let filtered = [];
    if (isData) {
      const de = Math.min(historiaState.de, historiaState.ate);
      const ate = Math.max(historiaState.de, historiaState.ate);
      const seen = new Set();
      filtered = allEntries
        .filter((e) => e.anoFim >= de && e.anoInicio <= ate)
        .sort((a, b) => a.anoInicio - b.anoInicio)
        .filter((e) => {
          const key = `${e.person.id}::${e.cityKey}`;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      document.getElementById('hist-side-head').textContent = `Ativos entre ${fmtYearShort(de)} e ${fmtYearShort(ate)}`;
    } else {
      filtered = allEntries
        .filter((e) => e.cityKey === historiaState.city)
        .sort((a, b) => a.anoInicio - b.anoInicio);
      document.getElementById('hist-side-head').textContent = `Linha do tempo em ${historiaState.city}`;
    }

    document.getElementById('hist-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'registro' : 'registros'}`;

    historiaLayer.clearLayers();
    const coordCount = new Map();
    const bounds = [];

    filtered.forEach((e) => {
      const cKey = `${e.lat.toFixed(2)}_${e.lng.toFixed(2)}`;
      const idx = coordCount.get(cKey) || 0;
      coordCount.set(cKey, idx + 1);
      let lat = e.lat;
      let lng = e.lng;
      if (idx > 0) {
        const ring = Math.ceil(idx / 8);
        const angle = (idx * 2.39996); // golden angle spiral
        const radius = 0.28 * ring;
        lat += Math.sin(angle) * radius;
        lng += Math.cos(angle) * radius * 1.15;
      }
      bounds.push([lat, lng]);
      const marker = L.marker([lat, lng], { icon: makeHistoriaAvatarIcon(e.person) });
      const tradBadge = e.tradicao ? `<span class="hist-tag-trad">Tradição</span>` : '';
      const shortResumo = e.resumo.length > 150 ? `${e.resumo.slice(0, 148)}…` : e.resumo;
      const popupHtml = `
        <div class="hist-popup">
          <div class="hist-popup-head">
            ${renderAvatarHtml(e.person, 'list-avatar')}
            <div>
              <strong>${escapeHtml(e.person.nome)}</strong>
              <small>${escapeHtml(e.anoLabel)}${tradBadge}</small>
            </div>
          </div>
          <p><strong>${escapeHtml(e.local)}</strong><br/>${escapeHtml(shortResumo)}</p>
          <button type="button" class="hist-popup-btn" data-hist-open="${escapeHtml(e.person.id)}">Abrir ficha completa →</button>
        </div>
      `;
      marker.bindTooltip(escapeHtml(e.person.nome), {
        direction: 'top',
        offset: [0, -18],
        opacity: 0.96
      });
      marker.bindPopup(popupHtml, { maxWidth: 260 });
      marker.on('popupopen', (ev) => {
        const btn = ev.popup.getElement().querySelector('[data-hist-open]');
        if (btn) {
          btn.addEventListener('click', () => {
            stopHistoriaPlay();
            switchView('mapa');
            selectItem(btn.dataset.histOpen);
          });
        }
      });
      marker.addTo(historiaLayer);
    });

    const listEl = document.getElementById('hist-side-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding:14px;color:var(--text-muted);font-size:0.8rem;">Nenhum personagem encontrado para este filtro.</div>`;
    } else {
      listEl.innerHTML = filtered.slice(0, 120).map((e) => `
        <button type="button" class="hist-item" data-hlat="${e.lat}" data-hlng="${e.lng}" data-hid="${escapeHtml(e.person.id)}">
          ${renderAvatarHtml(e.person, 'list-avatar')}
          <div class="hist-item-info">
            <strong>${escapeHtml(e.person.nome)}${e.tradicao ? '<span class="hist-tag-trad">Tradição</span>' : ''}</strong>
            <small>${escapeHtml(e.anoLabel)} · ${escapeHtml(e.cityKey || e.local)}</small>
          </div>
        </button>
      `).join('');
      listEl.querySelectorAll('.hist-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopHistoriaPlay();
          switchView('mapa');
          selectItem(btn.dataset.hid);
        });
      });
    }

    if (bounds.length && !historiaState.playing) {
      if (!isData) {
        historiaMap.setView(bounds[0], 6);
      } else {
        historiaMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 6 });
      }
    }
    setTimeout(() => historiaMap.invalidateSize(), 120);
  }

  // ===== VISÃO MANUSCRITOS E ACHADOS ARQUEOLÓGICOS =====
  const msState = {
    collectionId: 'oxirrinco',
    filter: 'all',
    search: ''
  };

  function renderManuscritosView() {
    const container = document.getElementById('manuscritos-view');
    if (!container) return;
    const collections = window.MANUSCRITOS_ACHADOS || [];
    if (!collections.length) {
      container.innerHTML = '<div class="ms-wrap"><p>Nenhum acervo de manuscritos carregado.</p></div>';
      return;
    }

    const active = collections.find((c) => c.id === msState.collectionId) || collections[0];
    const tabsHtml = collections.map((c) => `
      <button type="button" class="ms-col-tab ${c.id === active.id ? 'active' : ''}" data-ms-col="${c.id}">
        <span>${c.icone}</span>
        <span>${c.nome}</span>
        ${c.status === 'em_breve' ? '<span class="ms-col-soon">Em breve</span>' : ''}
      </button>
    `).join('');

    let bodyHtml = '';

    if (active.status === 'em_breve') {
      bodyHtml = `
        <div class="ms-hero-card">
          <div class="ms-pill ms-pill-amber">${active.selo}</div>
          <h2 class="ms-title">${active.icone} ${active.nome}</h2>
          <p class="ms-meta-line">
            <span>📍 ${active.local}</span>
            ${active.gmaps ? `<a href="${active.gmaps}" target="_blank" rel="noopener">Ver no mapa ↗</a>` : ''}
            <span>· 🏛️ ${active.instituicao}</span>
          </p>
          <p class="ms-lead">${active.resumo}</p>
        </div>

        <div class="ms-section">
          <h3 class="ms-sec-title">Portais Oficiais para Consulta</h3>
          <div class="ms-links-grid">
            ${(active.linksOficiais || []).map((l) => `
              <a class="ms-link-card" href="${l.url}" target="_blank" rel="noopener">
                <div>
                  <div class="ms-link-kicker">${l.kicker}</div>
                  <div class="ms-link-title">${l.titulo}</div>
                  <p class="ms-link-desc">${l.desc}</p>
                </div>
                <span class="ms-link-cta">Abrir portal ↗</span>
              </a>
            `).join('')}
          </div>
        </div>

        <div class="ms-credits-card">
          <h3>Créditos e Organização</h3>
          <p>${active.creditos}</p>
        </div>
      `;
    } else if (active.tipo === 'rolos') {
      const q = msState.search.trim().toLowerCase();
      const rolos = active.rolos || [];
      const cats = active.categorias || ['Bíblico (Antigo Testamento)', 'Comunidade / Essênios', 'Apócrifo / Não Canônico'];

      const badgeClsRolo = (cat) => {
        if (cat.startsWith('Bíblico')) return 'ms-badge-at';
        if (cat.startsWith('Comunidade')) return 'ms-badge-nt';
        return 'ms-badge-lit';
      };

      const filteredRolos = rolos.filter((r) => {
        const okCat = msState.filter === 'all' || r.cat === msState.filter;
        const okQ = !q || (
          r.codigo.toLowerCase().includes(q) ||
          r.titulo.toLowerCase().includes(q) ||
          r.caverna.toLowerCase().includes(q) ||
          r.datacao.toLowerCase().includes(q) ||
          r.resumo.toLowerCase().includes(q)
        );
        return okCat && okQ;
      });

      const rolosHtml = filteredRolos.length
        ? `<div class="ms-frag-grid">
            ${filteredRolos.map((r) => `
              <div class="ms-frag-card">
                <div class="ms-frag-top">
                  <span class="ms-frag-id">${r.codigo}</span>
                  <span class="ms-badge ${badgeClsRolo(r.cat)}">${r.cat}</span>
                </div>
                <div class="ms-frag-book">${r.titulo}</div>
                <div class="ms-frag-sec">${r.caverna} · Datação aproximada: ${r.datacao}</div>
                <p class="ms-frag-resumo">${r.resumo}</p>
                <div class="ms-frag-actions">
                  <a class="ms-btn-primary" href="${r.urlOficial}" target="_blank" rel="noopener">Abrir rolo oficial ↗</a>
                  ${r.urlSecundaria ? `<a class="ms-btn-secondary" href="${r.urlSecundaria}" target="_blank" rel="noopener">${r.fonteSecundaria} ↗</a>` : ''}
                </div>
              </div>
            `).join('')}
          </div>`
        : '<div class="ms-empty">Nenhum rolo encontrado para esse filtro.</div>';

      bodyHtml = `
        <div class="ms-hero-card">
          <div class="ms-pill ms-pill-amber">${active.selo}</div>
          <h2 class="ms-title">${active.icone} ${active.nome}</h2>
          <p class="ms-meta-line">
            <span>📍 ${active.local}</span>
            ${active.gmaps ? `<a href="${active.gmaps}" target="_blank" rel="noopener">Ver local no Google Maps ↗</a>` : ''}
            <span>· 🏛️ ${active.instituicao}</span>
          </p>
          <p class="ms-lead">${active.resumo}</p>
          <div class="ms-metrics">
            ${(active.metricas || []).map((m) => `
              <div class="ms-metric"><span>${m.label}</span><strong>${m.valor}</strong></div>
            `).join('')}
          </div>
        </div>

        <div class="ms-section">
          <div class="ms-sec-head">
            <div>
              <h3 class="ms-sec-title">Destaques de Qumran (Acesso Direto aos Rolos Oficiais)</h3>
              <p class="ms-sec-desc">Principais manuscritos bíblicos, comunitários e apócrifos do Mar Morto com acesso direto às imagens oficiais em alta resolução.</p>
            </div>
          </div>
          <div class="ms-controls">
            <div class="ms-filters">
              <button type="button" class="ms-filter-btn ${msState.filter === 'all' ? 'active' : ''}" data-ms-filter="all">Todos</button>
              ${cats.map((f) => `
                <button type="button" class="ms-filter-btn ${msState.filter === f ? 'active' : ''}" data-ms-filter="${f}">${f}</button>
              `).join('')}
            </div>
            <input type="search" id="ms-search-input" class="ms-search" placeholder="Buscar Isaías, 1QS, Caverna 1, Cobre..." value="${msState.search.replace(/"/g, '&quot;')}" />
          </div>
          <div class="ms-vol-block">${rolosHtml}</div>
        </div>

        <div class="ms-section">
          <h3 class="ms-sec-title">Fontes Oficiais para Consulta</h3>
          <div class="ms-links-grid">
            ${(active.linksOficiais || []).map((l) => `
              <a class="ms-link-card" href="${l.url}" target="_blank" rel="noopener">
                <div>
                  <div class="ms-link-kicker">${l.kicker}</div>
                  <div class="ms-link-title">${l.titulo}</div>
                  <p class="ms-link-desc">${l.desc}</p>
                </div>
                <span class="ms-link-cta">Abrir portal ↗</span>
              </a>
            `).join('')}
          </div>
        </div>

        <div class="ms-credits-card">
          <h3>Créditos e Agradecimentos</h3>
          <p>${active.creditos}</p>
        </div>
      `;
    } else {
      const q = msState.search.trim().toLowerCase();
      const volumes = active.volumes || [];
      const totalPages = volumes.reduce((acc, v) => acc + (v.paginas || 0), 0);
      const totalFrags = volumes.reduce((acc, v) => acc + (v.destaques ? v.destaques.length : 0), 0);

      const badgeCls = (cat) => {
        if (cat === 'Antigo Testamento') return 'ms-badge-at';
        if (cat === 'Novo Testamento') return 'ms-badge-nt';
        return 'ms-badge-lit';
      };

      const blocksHtml = volumes.map((v) => {
        const items = (v.destaques || []).filter((d) => {
          const okCat = msState.filter === 'all' || d.cat === msState.filter;
          const okQ = !q || (
            d.poxy.toLowerCase().includes(q) ||
            d.texto.toLowerCase().includes(q) ||
            d.sec.toLowerCase().includes(q) ||
            d.resumo.toLowerCase().includes(q) ||
            v.titulo.toLowerCase().includes(q)
          );
          return okCat && okQ;
        });
        if (!items.length) return '';

        return `
          <article class="ms-vol-block">
            <div class="ms-vol-head">
              <div>
                <strong>${v.titulo}</strong> <span class="ms-vol-year">· ${v.ano}</span>
                <span class="ms-vol-range">${v.faixa} · ${v.paginas} págs.</span>
              </div>
              <a class="ms-vol-link" href="https://archive.org/details/${v.ident}" target="_blank" rel="noopener">Abrir volume completo ↗</a>
            </div>
            <div class="ms-frag-grid">
              ${items.map((d) => {
                const archivePageUrl = `https://archive.org/details/${v.ident}/page/n${Math.max(0, (d.pg || 1) - 1)}/mode/2up`;
                const papyriUrl = `https://papyri.info/search?STRING=P.Oxy.+${d.num}`;
                return `
                  <div class="ms-frag-card">
                    <div class="ms-frag-top">
                      <span class="ms-frag-id">${d.poxy}</span>
                      <span class="ms-badge ${badgeCls(d.cat)}">${d.cat}</span>
                    </div>
                    <div class="ms-frag-book">${d.texto}</div>
                    <div class="ms-frag-sec">Datação estimada: ${d.sec}</div>
                    <p class="ms-frag-resumo">${d.resumo}</p>
                    <div class="ms-frag-actions">
                      <a class="ms-btn-primary" href="${archivePageUrl}" target="_blank" rel="noopener">Ler na pág. ${d.pg} ↗</a>
                      <a class="ms-btn-secondary" href="${papyriUrl}" target="_blank" rel="noopener">Papyri.info ↗</a>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </article>
        `;
      }).filter(Boolean).join('') || '<div class="ms-empty">Nenhum fragmento encontrado para esse filtro.</div>';

      const pn = active.projetoNovo;
      bodyHtml = `
        <div class="ms-hero-card">
          <div class="ms-pill ms-pill-amber">${active.selo}</div>
          <h2 class="ms-title">${active.icone} ${active.nome}</h2>
          <p class="ms-meta-line">
            <span>📍 ${active.local}</span>
            ${active.gmaps ? `<a href="${active.gmaps}" target="_blank" rel="noopener">Ver local no Google Maps ↗</a>` : ''}
            <span>· 🏛️ ${active.instituicao}</span>
          </p>
          <p class="ms-lead">${active.resumo}</p>
          <div class="ms-metrics">
            <div class="ms-metric"><span>Volumes (1898–1914)</span><strong>${volumes.length}</strong></div>
            <div class="ms-metric"><span>Destaques Cristãos</span><strong>${totalFrags}</strong></div>
            <div class="ms-metric"><span>Páginas Indexadas</span><strong>${totalPages.toLocaleString('pt-BR')}</strong></div>
            <div class="ms-metric"><span>Novo Projeto Oxford</span><strong>~170 inéditos</strong></div>
          </div>
        </div>

        <div class="ms-section">
          <div class="ms-sec-head">
            <div>
              <h3 class="ms-sec-title">Destaques Cristãos por Volume (Acesso Direto por Página)</h3>
              <p class="ms-sec-desc">Clique em <strong>Ler na pág. X ↗</strong> para abrir o livro original de Grenfell &amp; Hunt exatamente na página do manuscrito (ex.: São João, Mateus, Apocalipse, Tomé, Gênesis).</p>
            </div>
          </div>
          <div class="ms-controls">
            <div class="ms-filters">
              ${['all', 'Antigo Testamento', 'Novo Testamento', 'Literatura Primitiva'].map((f) => `
                <button type="button" class="ms-filter-btn ${msState.filter === f ? 'active' : ''}" data-ms-filter="${f}">
                  ${f === 'all' ? 'Todos' : f}
                </button>
              `).join('')}
            </div>
            <input type="search" id="ms-search-input" class="ms-search" placeholder="Buscar São João, Mateus, P.Oxy. 208..." value="${msState.search.replace(/"/g, '&quot;')}" />
          </div>
          <div class="ms-volumes-stack">${blocksHtml}</div>
        </div>

        <div class="ms-section">
          <h3 class="ms-sec-title">Mapa Rápido de Consulta Oficial</h3>
          <div class="ms-links-grid">
            ${(active.linksOficiais || []).map((l) => `
              <a class="ms-link-card" href="${l.url}" target="_blank" rel="noopener">
                <div>
                  <div class="ms-link-kicker">${l.kicker}</div>
                  <div class="ms-link-title">${l.titulo}</div>
                  <p class="ms-link-desc">${l.desc}</p>
                </div>
                <span class="ms-link-cta">Abrir portal ↗</span>
              </a>
            `).join('')}
          </div>
        </div>

        ${pn ? `
          <div class="ms-project-card">
            <div class="ms-project-top">
              <div>
                <h3>${pn.titulo}</h3>
                <p class="ms-sec-desc">Projeto financiado sob código <strong>${pn.codigo}</strong></p>
              </div>
              <span class="ms-pill ms-pill-blue">${pn.status}</span>
            </div>
            <p class="ms-lead" style="margin-top:8px;">${pn.descricao}</p>
            <div class="ms-pstats">
              ${pn.stats.map((s) => `
                <div class="ms-pstat ms-pstat-${s.tipo}">
                  <strong>${s.num}</strong>
                  <span>${s.label}</span>
                </div>
              `).join('')}
            </div>
            <div class="ms-scope-note">${pn.nota}</div>
          </div>
        ` : ''}

        <div class="ms-credits-card">
          <h3>Créditos e Agradecimentos</h3>
          <p>${active.creditos}</p>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="ms-wrap">
        <div class="ms-col-bar" role="tablist" aria-label="Coleções de Manuscritos">${tabsHtml}</div>
        ${bodyHtml}
      </div>
    `;

    container.querySelectorAll('.ms-col-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        msState.collectionId = btn.dataset.msCol;
        msState.filter = 'all';
        msState.search = '';
        renderManuscritosView();
      });
    });

    container.querySelectorAll('.ms-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        msState.filter = btn.dataset.msFilter;
        renderManuscritosView();
      });
    });

    const sInput = container.querySelector('#ms-search-input');
    if (sInput) {
      sInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        msState.search = e.target.value;
        renderManuscritosView();
        const nextInput = container.querySelector('#ms-search-input');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
  }

  // ===== VISÃO BIBLIOTECA TRAMA (ESTANTE + LEITOR FOLHEÁVEL + MANUSCRITOS) =====
  const bibState = {
    viewMode: 'estante', // 'estante' | 'lista'
    search: '',
    selectedBookId: null,
    readingBookId: null,
    pageIndex: 0, // 0 = Capa, 1..N = páginas
    fontSize: 16,
    dataCache: null,
    loadingJson: false
  };

  function getBibliotecaData() {
    if (bibState.dataCache) return bibState.dataCache;
    if (!bibState.loadingJson && window.location.protocol !== 'file:') {
      bibState.loadingJson = true;
      fetch('./data/biblioteca_trama.json')
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => {
          if (json && json.prateleiras) {
            bibState.dataCache = json;
            if (state.view === 'biblioteca') renderBibliotecaView();
          }
        })
        .catch(() => {});
    }
    return window.BIBLIOTECA_TRAMA || null;
  }

  function exportBookPdf(book) {
    const logoUrl = new URL('./assets/icons/icon-192.png', window.location.href).href;
    const pagesHtml = (book.paginas || []).map((pg, idx) => `
      <section class="print-page">
        <img class="wm" src="${logoUrl}" alt="" />
        <header class="pp-head">
          <span>Biblioteca Trama · Domínio Público</span>
          <span>${book.titulo}</span>
        </header>
        <h2>${pg.titulo}</h2>
        ${pg.texto.map((p) => `<p>${p}</p>`).join('')}
        <footer class="pp-foot">
          <span>Enciclopédia Trama · Edição de Estudo Livre</span>
          <span>Página ${idx + 1} de ${book.paginas.length}</span>
        </footer>
      </section>
    `).join('');

    const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${book.titulo} — Biblioteca Trama</title>
  <style>
    @page { size: A4; margin: 18mm; }
    * { box-sizing: border-box; }
    body { font-family: Georgia, "Times New Roman", serif; color: #222; margin: 0; background: #f6f3ec; }
    .toolbar { position: sticky; top: 0; background: #58574B; color: #fff; padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; font-family: -apple-system, sans-serif; font-size: 14px; z-index: 10; }
    .toolbar button { background: #F6EFA4; color: #262522; border: none; padding: 7px 14px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    .print-cover, .print-page { position: relative; max-width: 760px; margin: 20px auto; background: #fffdf8; border: 1px solid #e4dec9; padding: 48px 54px; min-height: 920px; display: flex; flex-direction: column; overflow: hidden; page-break-after: always; }
    .print-cover { justify-content: center; align-items: center; text-align: center; border-left: 14px solid ${book.cor || '#58574B'}; }
    .cover-logo { width: 92px; height: 92px; border-radius: 18px; margin-bottom: 18px; }
    .cover-kicker { font-family: -apple-system, sans-serif; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #7a7465; margin-bottom: 12px; }
    .print-cover h1 { font-size: 30px; margin: 0 0 12px; color: #1f1e1b; }
    .cover-author { font-size: 17px; color: #58574B; margin-bottom: 8px; }
    .cover-meta { font-family: -apple-system, sans-serif; font-size: 13px; color: #777; margin-bottom: 24px; }
    .cover-resumo { max-width: 540px; font-size: 15px; line-height: 1.7; color: #3a3832; margin-bottom: 32px; }
    .cover-pd { font-family: -apple-system, sans-serif; font-size: 12px; color: #5f5d57; border-top: 1px solid #e4dec9; padding-top: 14px; max-width: 520px; }
    .wm { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 320px; opacity: 0.055; pointer-events: none; z-index: 0; }
    .print-page > *:not(.wm) { position: relative; z-index: 1; }
    .pp-head { display: flex; justify-content: space-between; font-family: -apple-system, sans-serif; font-size: 11px; color: #8a8475; border-bottom: 1px solid #ebe5d5; padding-bottom: 8px; margin-bottom: 24px; }
    .print-page h2 { font-size: 21px; margin: 0 0 18px; color: #262522; }
    .print-page p { font-size: 16px; line-height: 1.85; margin: 0 0 16px; text-align: justify; }
    .pp-foot { margin-top: auto; display: flex; justify-content: space-between; font-family: -apple-system, sans-serif; font-size: 11px; color: #8a8475; border-top: 1px solid #ebe5d5; padding-top: 10px; }
    @media print {
      body { background: #fff; }
      .toolbar { display: none; }
      .print-cover, .print-page { margin: 0; border: none; box-shadow: none; max-width: none; min-height: 255mm; padding: 12mm 14mm; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>📚 Biblioteca Trama — Pronto para Salvar em PDF ou Imprimir</span>
    <button onclick="window.print()">Salvar PDF / Imprimir</button>
  </div>
  <section class="print-cover">
    <img class="cover-logo" src="${logoUrl}" alt="Logo Enciclopédia Trama" />
    <div class="cover-kicker">Biblioteca Trama · Edição de Estudo</div>
    <h1>${book.titulo}</h1>
    <div class="cover-author">${book.autor}</div>
    <div class="cover-meta">${book.ano} · ${book.origem}</div>
    <p class="cover-resumo">${book.resumo}</p>
    <div class="cover-pd">
      <strong>Domínio Público:</strong> Obra histórica livre para leitura, estudo e distribuição.<br/>
      Fonte de referência: ${book.fonteNome} (${book.fonteUrl})
    </div>
  </section>
  ${pagesHtml}
</body>
</html>`;

    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  }

  function renderBibliotecaView() {
    const container = document.getElementById('biblioteca-view');
    if (!container) return;
    const data = getBibliotecaData();
    if (!data) {
      container.innerHTML = '<div class="bib-wrap"><p>Acervo da Biblioteca não carregado.</p></div>';
      return;
    }

    const backBibBtn = document.getElementById('mapas-back-bib');
    if (backBibBtn && !backBibBtn.dataset.bound) {
      backBibBtn.dataset.bound = '1';
      backBibBtn.addEventListener('click', () => switchView('biblioteca'));
    }

    const livros = data.livros || [];

    // MODO LEITOR FOLHEÁVEL
    if (bibState.readingBookId) {
      const book = livros.find((b) => b.id === bibState.readingBookId);
      if (book) {
        const totalSlides = 1 + (book.paginas ? book.paginas.length : 0); // 0 = Capa
        const idx = Math.max(0, Math.min(bibState.pageIndex, totalSlides - 1));
        bibState.pageIndex = idx;

        let sheetHtml = '';
        if (idx === 0) {
          sheetHtml = `
            <div class="bib-book-cover" style="--book-color: ${book.cor}">
              <img class="bib-cover-logo" src="./assets/icons/icon-192.png" alt="Enciclopédia Trama" />
              <div class="bib-cover-kicker">Biblioteca Trama · Edição de Estudo</div>
              <h2 class="bib-cover-title">${book.titulo}</h2>
              <div class="bib-cover-author">${book.autor}</div>
              <div class="bib-cover-meta">${book.ano} · ${book.origem}</div>
              <p class="bib-cover-resumo">${book.resumo}</p>
              <div class="bib-cover-pd">📖 Texto em Domínio Público · Clique em <strong>Próxima página →</strong> para começar a leitura</div>
            </div>
          `;
        } else {
          const pg = book.paginas[idx - 1];
          sheetHtml = `
            <div class="bib-book-page" style="font-size:${bibState.fontSize}px">
              <img class="bib-watermark" src="./assets/icons/icon-192.png" alt="" aria-hidden="true" />
              <div class="bib-page-header">
                <span>Biblioteca Trama · Domínio Público</span>
                <span>${book.tituloLombada}</span>
              </div>
              <h3 class="bib-page-title">${pg.titulo}</h3>
              <div class="bib-page-body">
                ${pg.texto.map((p) => `<p>${p}</p>`).join('')}
              </div>
              <div class="bib-page-footer">
                <span>Enciclopédia Trama</span>
                <span>Página ${idx} de ${book.paginas.length}</span>
              </div>
            </div>
          `;
        }

        const pct = Math.round(((idx + 1) / totalSlides) * 100);
        container.innerHTML = `
          <div class="bib-reader-shell">
            <div class="bib-reader-bar">
              <button type="button" class="bib-rbtn" id="bib-back-shelf">← Voltar à Estante</button>
              <div class="bib-reader-title">${book.tituloLombada} · <span>${idx === 0 ? 'Capa' : `Pág. ${idx}/${book.paginas.length}`}</span></div>
              <div class="bib-reader-tools">
                <button type="button" class="bib-rbtn" id="bib-font-dec" title="Diminuir fonte">A−</button>
                <button type="button" class="bib-rbtn" id="bib-font-inc" title="Aumentar fonte">A+</button>
                <button type="button" class="bib-rbtn bib-rbtn-accent" id="bib-download-pdf">⬇ Baixar PDF</button>
              </div>
            </div>
            <div class="bib-progress"><div class="bib-progress-fill" style="width:${pct}%"></div></div>
            <div class="bib-reader-stage">
              <button type="button" class="bib-turn-btn bib-turn-prev" id="bib-prev-page" ${idx === 0 ? 'disabled' : ''} aria-label="Página anterior">‹</button>
              <div class="bib-sheet-frame">${sheetHtml}</div>
              <button type="button" class="bib-turn-btn bib-turn-next" id="bib-next-page" ${idx >= totalSlides - 1 ? 'disabled' : ''} aria-label="Próxima página">›</button>
            </div>
            <div class="bib-reader-bottom">
              <button type="button" class="bib-rbtn" id="bib-prev-mob" ${idx === 0 ? 'disabled' : ''}>← Anterior</button>
              <span class="bib-page-indicator">${idx === 0 ? 'Capa' : `Página ${idx} de ${book.paginas.length}`}</span>
              <button type="button" class="bib-rbtn bib-rbtn-accent" id="bib-next-mob" ${idx >= totalSlides - 1 ? 'disabled' : ''}>Próxima →</button>
            </div>
          </div>
        `;

        container.querySelector('#bib-back-shelf').addEventListener('click', () => {
          bibState.readingBookId = null;
          renderBibliotecaView();
        });
        const goPrev = () => { if (bibState.pageIndex > 0) { bibState.pageIndex--; renderBibliotecaView(); } };
        const goNext = () => { if (bibState.pageIndex < totalSlides - 1) { bibState.pageIndex++; renderBibliotecaView(); } };
        container.querySelector('#bib-prev-page').addEventListener('click', goPrev);
        container.querySelector('#bib-next-page').addEventListener('click', goNext);
        container.querySelector('#bib-prev-mob').addEventListener('click', goPrev);
        container.querySelector('#bib-next-mob').addEventListener('click', goNext);
        container.querySelector('#bib-font-dec').addEventListener('click', () => {
          bibState.fontSize = Math.max(13, bibState.fontSize - 1);
          renderBibliotecaView();
        });
        container.querySelector('#bib-font-inc').addEventListener('click', () => {
          bibState.fontSize = Math.min(22, bibState.fontSize + 1);
          renderBibliotecaView();
        });
        container.querySelector('#bib-download-pdf').addEventListener('click', () => exportBookPdf(book));
        return;
      }
    }

    // MODO ESTANTE / LISTA
    const q = bibState.search.trim().toLowerCase();
    const filtered = livros.filter((b) => {
      if (!q) return true;
      const inBasic = (
        (b.titulo || '').toLowerCase().includes(q) ||
        (b.autor || '').toLowerCase().includes(q) ||
        (b.ano || '').toLowerCase().includes(q) ||
        (b.codigo || '').toLowerCase().includes(q) ||
        (b.faixa || '').toLowerCase().includes(q) ||
        (b.resumo || '').toLowerCase().includes(q)
      );
      if (inBasic) return true;
      if (b.destaques && b.destaques.length) {
        return b.destaques.some((d) =>
          (d.poxy || '').toLowerCase().includes(q) ||
          (d.texto || '').toLowerCase().includes(q) ||
          (d.resumo || '').toLowerCase().includes(q)
        );
      }
      return false;
    });

    const selectedBook = livros.find((b) => b.id === bibState.selectedBookId) || null;

    const itemBadge = (b) => {
      if (b.tipo === 'oxirrinco_vol') return `${(b.destaques || []).length} destaques`;
      if (b.tipo === 'oxirrinco_projeto') return 'UKRI6263';
      if (b.tipo === 'mar_morto_rolo') return b.codigo || b.caverna;
      if (b.tipo === 'atlas_documentos') return 'Zoom HD';
      return `${(b.paginas || []).length} págs.`;
    };

    const listActions = (b) => {
      if (b.tipo === 'oxirrinco_vol' || b.tipo === 'oxirrinco_projeto') {
        return `<button type="button" class="ms-btn-primary" data-bib-select="${b.id}">📜 Ver Fragmentos</button>
                <a class="ms-btn-secondary" href="${b.fonteUrl}" target="_blank" rel="noopener">Abrir ↗</a>`;
      }
      if (b.tipo === 'mar_morto_rolo') {
        return `<a class="ms-btn-primary" href="${b.urlOficial}" target="_blank" rel="noopener">Abrir rolo oficial ↗</a>
                ${b.urlSecundaria ? `<a class="ms-btn-secondary" href="${b.urlSecundaria}" target="_blank" rel="noopener">${b.fonteSecundaria} ↗</a>` : ''}`;
      }
      if (b.tipo === 'atlas_documentos') {
        return `<button type="button" class="ms-btn-primary" data-bib-atlas="1">🗺️ Abrir Mesa HD</button>`;
      }
      return `<button type="button" class="ms-btn-primary" data-bib-read="${b.id}">📖 Ler e Folhear</button>
              <button type="button" class="ms-btn-secondary" data-bib-pdf="${b.id}">⬇ PDF</button>`;
    };

    const shelvesHtml = (data.prateleiras || []).map((prat) => {
      const booksInShelf = filtered.filter((b) => b.prateleira === prat.id);
      if (!booksInShelf.length) return '';

      if (bibState.viewMode === 'lista') {
        return `
          <div class="bib-shelf-section">
            <div class="bib-shelf-header">
              <h3>${prat.placa}</h3>
              <p>${prat.subtitulo}</p>
            </div>
            <div class="bib-list-grid">
              ${booksInShelf.map((b) => `
                <div class="bib-list-card" style="border-left: 5px solid ${b.cor}">
                  <div class="bib-list-top">
                    <span class="bib-list-year">${b.ano}</span>
                    <span class="bib-list-pages">${itemBadge(b)}</span>
                  </div>
                  <h4>${b.titulo}</h4>
                  <div class="bib-list-author">${b.autor}</div>
                  <p>${b.resumo}</p>
                  <div class="bib-list-actions">${listActions(b)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      return `
        <div class="bib-wood-unit">
          <div class="bib-books-row">
            ${booksInShelf.map((b) => `
              <button
                type="button"
                class="bib-spine bib-h-${b.altura} bib-w-${b.espessura} ${selectedBook && selectedBook.id === b.id ? 'selected' : ''}"
                style="--book-color: ${b.cor}"
                data-bib-select="${b.id}"
                title="${b.titulo} (${b.ano})"
              >
                <span class="bib-spine-band"></span>
                <span class="bib-spine-title">${b.tituloLombada}</span>
                <span class="bib-spine-year">${(b.ano || '').replace('~', '').replace(' d.C.', '')}</span>
                <span class="bib-spine-band"></span>
              </button>
            `).join('')}
          </div>
          <div class="bib-wood-plank">
            <span class="bib-brass-plate">${prat.placa}</span>
          </div>
          <div class="bib-shelf-caption">${prat.subtitulo}</div>
        </div>
      `;
    }).filter(Boolean).join('') || '<div class="ms-empty">Nenhum livro ou manuscrito encontrado para essa busca.</div>';

    let previewHtml = '';
    if (selectedBook) {
      if (selectedBook.tipo === 'oxirrinco_vol') {
        const fragsHtml = (selectedBook.destaques || []).map((d) => {
          const archivePageUrl = `https://archive.org/details/${selectedBook.ident}/page/n${Math.max(0, (d.pg || 1) - 1)}/mode/2up`;
          const papyriUrl = `https://papyri.info/search?STRING=P.Oxy.+${d.num}`;
          return `
            <div class="bib-oxi-item">
              <div class="bib-oxi-item-top">
                <strong>${d.poxy}</strong> · <span>${d.texto}</span>
                <small>${d.sec}</small>
              </div>
              <p>${d.resumo}</p>
              <div class="bib-oxi-item-links">
                <a class="ms-btn-primary" href="${archivePageUrl}" target="_blank" rel="noopener">Ler na pág. ${d.pg} ↗</a>
                <a class="ms-btn-secondary" href="${papyriUrl}" target="_blank" rel="noopener">Papyri.info ↗</a>
              </div>
            </div>
          `;
        }).join('');

        previewHtml = `
          <div class="bib-preview-overlay" id="bib-preview-overlay">
            <div class="bib-preview-card bib-preview-wide" role="dialog" aria-modal="true">
              <button type="button" class="bib-preview-close" id="bib-preview-close" aria-label="Fechar">✕</button>
              <div class="ms-pill ms-pill-amber">Papiros de Oxirrinco · Domínio Público · ${selectedBook.paginasTotal} págs.</div>
              <h3 style="font-family:'Cinzel',serif;margin-bottom:4px;">${selectedBook.titulo}</h3>
              <div class="bib-preview-meta"><strong>${selectedBook.autor}</strong> · ${selectedBook.ano} · ${selectedBook.faixa}</div>
              <div class="bib-oxi-list">${fragsHtml}</div>
              <div class="bib-preview-actions" style="margin-top:14px;">
                <a class="ms-btn-primary" href="${selectedBook.fonteUrl}" target="_blank" rel="noopener">Abrir Volume Completo no Archive.org ↗</a>
                <a class="ms-btn-secondary" href="https://oxyrhynchus.site.ox.ac.uk/images" target="_blank" rel="noopener">Imagens de Oxford ↗</a>
              </div>
            </div>
          </div>
        `;
      } else if (selectedBook.tipo === 'oxirrinco_projeto') {
        const pn = selectedBook.projetoNovo;
        previewHtml = `
          <div class="bib-preview-overlay" id="bib-preview-overlay">
            <div class="bib-preview-card bib-preview-wide" role="dialog" aria-modal="true">
              <button type="button" class="bib-preview-close" id="bib-preview-close" aria-label="Fechar">✕</button>
              <div class="ms-pill ms-pill-blue">${pn.status}</div>
              <h3 style="font-family:'Cinzel',serif;margin-bottom:6px;">${pn.titulo}</h3>
              <p style="font-size:0.9rem;color:var(--text-dark);line-height:1.6;">${pn.descricao}</p>
              <div class="ms-pstats">
                ${pn.stats.map((s) => `<div class="ms-pstat ms-pstat-${s.tipo}"><strong>${s.num}</strong><span>${s.label}</span></div>`).join('')}
              </div>
              <div class="ms-scope-note">${pn.nota}</div>
              <div class="bib-preview-actions" style="margin-top:14px;">
                <a class="ms-btn-primary" href="https://www.classics.ox.ac.uk/christian-books-from-oxyrhynchus-project" target="_blank" rel="noopener">Página Oficial UKRI6263 ↗</a>
                <a class="ms-btn-secondary" href="https://www.classics.ox.ac.uk/article/christian-books-from-oxyrhynchus" target="_blank" rel="noopener">Anúncio de Oxford ↗</a>
              </div>
            </div>
          </div>
        `;
      } else if (selectedBook.tipo === 'mar_morto_rolo') {
        previewHtml = `
          <div class="bib-preview-overlay" id="bib-preview-overlay">
            <div class="bib-preview-card" role="dialog" aria-modal="true">
              <button type="button" class="bib-preview-close" id="bib-preview-close" aria-label="Fechar">✕</button>
              <div class="bib-preview-grid">
                <div class="bib-mini-cover" style="--book-color: ${selectedBook.cor}">
                  <img src="./assets/icons/icon-192.png" alt="Trama" />
                  <small>QUMRAN · ${selectedBook.caverna.toUpperCase()}</small>
                  <strong>${selectedBook.codigo}</strong>
                  <span>${selectedBook.ano}</span>
                </div>
                <div class="bib-preview-info">
                  <div class="ms-pill ms-pill-amber">${selectedBook.categoria}</div>
                  <h3>${selectedBook.titulo}</h3>
                  <div class="bib-preview-meta"><strong>${selectedBook.origem}</strong> · Datação: ${selectedBook.ano}</div>
                  <p>${selectedBook.resumo}</p>
                  <div class="bib-preview-actions">
                    <a class="ms-btn-primary" href="${selectedBook.urlOficial}" target="_blank" rel="noopener">Abrir rolo oficial (${selectedBook.fonteOficial}) ↗</a>
                    ${selectedBook.urlSecundaria ? `<a class="ms-btn-secondary" href="${selectedBook.urlSecundaria}" target="_blank" rel="noopener">${selectedBook.fonteSecundaria} ↗</a>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (selectedBook.tipo === 'atlas_documentos') {
        previewHtml = `
          <div class="bib-preview-overlay" id="bib-preview-overlay">
            <div class="bib-preview-card" role="dialog" aria-modal="true">
              <button type="button" class="bib-preview-close" id="bib-preview-close" aria-label="Fechar">✕</button>
              <div class="bib-preview-grid">
                <div class="bib-mini-cover" style="--book-color: ${selectedBook.cor}">
                  <img src="./assets/icons/icon-192.png" alt="Trama" />
                  <small>ACERVO VISUAL</small>
                  <strong>Atlas &amp; Documentos</strong>
                  <span>HD Interativo</span>
                </div>
                <div class="bib-preview-info">
                  <div class="ms-pill ms-pill-amber">Mesa de Documentos HD</div>
                  <h3>${selectedBook.titulo}</h3>
                  <div class="bib-preview-meta">Zoom interativo + índice histórico</div>
                  <p>${selectedBook.resumo}</p>
                  <div class="bib-preview-actions">
                    <button type="button" class="ms-btn-primary" data-bib-atlas="1">🗺️ Abrir Mesa de Documentos HD</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        previewHtml = `
          <div class="bib-preview-overlay" id="bib-preview-overlay">
            <div class="bib-preview-card" role="dialog" aria-modal="true">
              <button type="button" class="bib-preview-close" id="bib-preview-close" aria-label="Fechar">✕</button>
              <div class="bib-preview-grid">
                <div class="bib-mini-cover" style="--book-color: ${selectedBook.cor}">
                  <img src="./assets/icons/icon-192.png" alt="Trama" />
                  <small>BIBLIOTECA TRAMA</small>
                  <strong>${selectedBook.tituloLombada}</strong>
                  <span>${selectedBook.ano}</span>
                </div>
                <div class="bib-preview-info">
                  <div class="ms-pill ms-pill-amber">Domínio Público · ${(selectedBook.paginas || []).length} páginas</div>
                  <h3>${selectedBook.titulo}</h3>
                  <div class="bib-preview-meta"><strong>${selectedBook.autor}</strong> · ${selectedBook.ano} · ${selectedBook.origem}</div>
                  <p>${selectedBook.resumo}</p>
                  <div class="bib-preview-actions">
                    <button type="button" class="ms-btn-primary" data-bib-read="${selectedBook.id}">📖 Abrir e Folhear Livro</button>
                    <button type="button" class="ms-btn-secondary" data-bib-pdf="${selectedBook.id}">⬇ Baixar / Salvar PDF</button>
                    <a class="ms-btn-secondary" href="${selectedBook.fonteUrl}" target="_blank" rel="noopener">Fonte Original ↗</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }

    container.innerHTML = `
      <div class="bib-wrap">
        <div class="ms-hero-card bib-hero">
          <div class="bib-hero-top">
            <img class="bib-hero-logo" src="./assets/icons/icon-192.png" alt="Logo Trama" />
            <div>
              <div class="ms-pill ms-pill-amber">Piloto · ${livros.length} obras em Domínio Público</div>
              <h2 class="ms-title">${data.titulo}</h2>
            </div>
          </div>
          <p class="ms-lead">${data.subtitulo}</p>
          <div class="bib-toolbar">
            <div class="bib-mode-switch">
              <button type="button" class="ms-filter-btn ${bibState.viewMode === 'estante' ? 'active' : ''}" data-bib-mode="estante">🪵 Estante de Livros</button>
              <button type="button" class="ms-filter-btn ${bibState.viewMode === 'lista' ? 'active' : ''}" data-bib-mode="lista">📑 Lista Detalhada</button>
            </div>
            <input type="search" id="bib-search-input" class="ms-search" placeholder="Buscar Clemente, São João, Isaías, Qumran, P.Oxy. 208..." value="${bibState.search.replace(/"/g, '&quot;')}" />
          </div>
        </div>

        <div class="bib-shelves-container">${shelvesHtml}</div>

        <div class="ms-credits-card">
          <h3>Domínio Público &amp; Créditos da Biblioteca</h3>
          <p>${data.creditos}</p>
        </div>
      </div>
      ${previewHtml}
    `;

    container.querySelectorAll('[data-bib-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bibState.viewMode = btn.dataset.bibMode;
        renderBibliotecaView();
      });
    });

    const sInput = container.querySelector('#bib-search-input');
    if (sInput) {
      sInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        bibState.search = e.target.value;
        renderBibliotecaView();
        const next = container.querySelector('#bib-search-input');
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    container.querySelectorAll('[data-bib-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bibState.selectedBookId = btn.dataset.bibSelect;
        renderBibliotecaView();
      });
    });

    container.querySelectorAll('[data-bib-read]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bibState.readingBookId = btn.dataset.bibRead;
        bibState.selectedBookId = null;
        bibState.pageIndex = 0;
        renderBibliotecaView();
      });
    });

    container.querySelectorAll('[data-bib-pdf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = livros.find((x) => x.id === btn.dataset.bibPdf);
        if (b) exportBookPdf(b);
      });
    });

    container.querySelectorAll('[data-bib-atlas]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bibState.selectedBookId = null;
        switchView('mapas');
      });
    });

    const closePrev = container.querySelector('#bib-preview-close');
    const overlayPrev = container.querySelector('#bib-preview-overlay');
    if (closePrev && overlayPrev) {
      closePrev.addEventListener('click', () => {
        bibState.selectedBookId = null;
        renderBibliotecaView();
      });
      overlayPrev.addEventListener('click', (e) => {
        if (e.target === overlayPrev) {
          bibState.selectedBookId = null;
          renderBibliotecaView();
        }
      });
    }
  }

  // ===== TROCA DE MODOS =====
  function switchView(mode) {
    state.view = mode;
    const mapSec = document.getElementById('map-section');
    const sidebar = document.getElementById('sidebar');
    const alt = document.getElementById('alt-view');
    const mapasView = document.getElementById('mapas-view');
    const historiaView = document.getElementById('historia-view');
    const manuscritosView = document.getElementById('manuscritos-view');
    const bibliotecaView = document.getElementById('biblioteca-view');
    const filterBar = document.querySelector('.filter-bar');

    mapSec.classList.add('hidden');
    sidebar.classList.add('hidden');
    alt.classList.add('hidden');
    mapasView.classList.add('hidden');
    if (historiaView) historiaView.classList.add('hidden');
    if (manuscritosView) manuscritosView.classList.add('hidden');
    if (bibliotecaView) bibliotecaView.classList.add('hidden');
    filterBar.classList.remove('hidden');

    if (mode !== 'historia') stopHistoriaPlay();

    if (mode === 'bastao') {
      closeDetail();
      alt.classList.remove('hidden');
      renderAltView(getFilteredItems());
    } else if (mode === 'mapas') {
      stopJourney();
      closeDetail();
      filterBar.classList.add('hidden');
      mapasView.classList.remove('hidden');
      renderMapasView();
    } else if (mode === 'historia') {
      stopJourney();
      closeDetail();
      filterBar.classList.add('hidden');
      if (historiaView) historiaView.classList.remove('hidden');
      renderHistoriaView();
    } else if (mode === 'manuscritos') {
      stopJourney();
      closeDetail();
      filterBar.classList.add('hidden');
      if (manuscritosView) manuscritosView.classList.remove('hidden');
      renderManuscritosView();
    } else if (mode === 'biblioteca') {
      stopJourney();
      closeDetail();
      filterBar.classList.add('hidden');
      if (bibliotecaView) bibliotecaView.classList.remove('hidden');
      renderBibliotecaView();
    } else {
      mapSec.classList.remove('hidden');
      sidebar.classList.remove('hidden');
      setTimeout(() => map.invalidateSize(), 100);
    }
    updateViewButtons();
  }

  function setMobileTab(tab) {
    state.mobTab = tab;
    const ws = document.getElementById('workspace');
    ws.classList.remove('mob-lista');

    if (tab === 'estudo') {
      document.getElementById('study-modal').classList.remove('hidden');
      return;
    }
    if (tab === 'lista') {
      switchView('mapa');
      ws.classList.add('mob-lista');
    } else if (tab === 'bastao') {
      switchView('bastao');
    } else if (tab === 'mapas') {
      switchView('mapas');
    } else if (tab === 'historia') {
      switchView('historia');
    } else if (tab === 'manuscritos') {
      switchView('manuscritos');
    } else if (tab === 'biblioteca') {
      switchView('biblioteca');
    } else {
      switchView('mapa');
    }
    updateViewButtons();
  }

  function updateViewButtons() {
    document.querySelectorAll('.btn-mode').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === state.view);
    });
    document.querySelectorAll('.mob-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mob === state.mobTab);
    });
  }

  // ===== EVENTOS =====
  function bindEvents() {
    document.getElementById('study-selector').addEventListener('change', (e) => switchStudy(e.target.value));
    document.getElementById('search-input').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderAll(false);
    });
    document.querySelectorAll('.btn-mode').forEach((b) => {
      b.addEventListener('click', () => switchView(b.dataset.view));
    });
    document.querySelectorAll('.mob-btn').forEach((b) => {
      b.addEventListener('click', () => setMobileTab(b.dataset.mob));
    });
    document.getElementById('detail-close').addEventListener('click', closeDetail);
    const lbClose = document.getElementById('lightbox-close');
    const lb = document.getElementById('obra-lightbox');
    if (lbClose && lb) {
      lbClose.addEventListener('click', () => lb.classList.add('hidden'));
      lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.add('hidden'); });
    }
    document.getElementById('study-modal-close').addEventListener('click', () => {
      document.getElementById('study-modal').classList.add('hidden');
      state.mobTab = state.view;
      updateViewButtons();
    });

    // Journey player
    document.getElementById('jp-close').addEventListener('click', stopJourney);
    document.getElementById('jp-prev').addEventListener('click', () => {
      if (state.journey.index > 0) {
        state.journey.index--;
        drawJourney();
      }
    });
    document.getElementById('jp-next').addEventListener('click', () => {
      if (state.journey.index < state.journey.stops.length - 1) {
        state.journey.index++;
        drawJourney();
      }
    });
    document.getElementById('jp-play').addEventListener('click', togglePlayJourney);

    // Controles de zoom e arraste dos Mapas Históricos
    document.getElementById('mz-in').addEventListener('click', () => {
      mapasState.scale = Math.min(4, +(mapasState.scale + 0.35).toFixed(2));
      applyMapaTransform();
    });
    document.getElementById('mz-out').addEventListener('click', () => {
      mapasState.scale = Math.max(0.75, +(mapasState.scale - 0.35).toFixed(2));
      applyMapaTransform();
    });
    document.getElementById('mz-reset').addEventListener('click', resetMapaZoom);

    const canvas = document.getElementById('mapas-canvas');
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      mapasState.scale = Math.min(4.5, Math.max(0.75, +(mapasState.scale + delta).toFixed(2)));
      applyMapaTransform();
    }, { passive: false });

    canvas.addEventListener('pointerdown', (e) => {
      mapasState.dragging = true;
      mapasState.startX = e.clientX - mapasState.x;
      mapasState.startY = e.clientY - mapasState.y;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!mapasState.dragging) return;
      mapasState.x = e.clientX - mapasState.startX;
      mapasState.y = e.clientY - mapasState.startY;
      applyMapaTransform();
    });
    const endDrag = () => { mapasState.dragging = false; };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    // Visão Mapas (História por Data ou por Local)
    document.querySelectorAll('.hist-mode-btn').forEach((b) => {
      b.addEventListener('click', () => {
        stopHistoriaPlay();
        historiaState.mode = b.dataset.hmode;
        renderHistoriaView();
      });
    });
    document.querySelectorAll('.hist-preset').forEach((b) => {
      b.addEventListener('click', () => {
        stopHistoriaPlay();
        historiaState.de = parseInt(b.dataset.de, 10);
        historiaState.ate = parseInt(b.dataset.ate, 10);
        document.getElementById('hist-de').value = historiaState.de;
        document.getElementById('hist-ate').value = historiaState.ate;
        document.getElementById('hist-slider').value = Math.min(500, Math.max(-5, historiaState.de));
        document.querySelectorAll('.hist-preset').forEach((p) => p.classList.toggle('active', p === b));
        renderHistoriaView();
      });
    });
    const histDe = document.getElementById('hist-de');
    const histAte = document.getElementById('hist-ate');
    const histSlider = document.getElementById('hist-slider');
    const histCity = document.getElementById('hist-city-select');
    const histPlay = document.getElementById('hist-play');
    if (histDe) histDe.addEventListener('change', () => {
      stopHistoriaPlay();
      historiaState.de = parseInt(histDe.value, 10) || 0;
      if (histSlider) histSlider.value = Math.min(500, Math.max(-5, historiaState.de));
      document.querySelectorAll('.hist-preset').forEach((p) => p.classList.remove('active'));
      renderHistoriaView();
    });
    if (histAte) histAte.addEventListener('change', () => {
      stopHistoriaPlay();
      historiaState.ate = parseInt(histAte.value, 10) || 100;
      document.querySelectorAll('.hist-preset').forEach((p) => p.classList.remove('active'));
      renderHistoriaView();
    });
    if (histSlider) histSlider.addEventListener('input', () => {
      stopHistoriaPlay();
      const span = Math.max(10, historiaState.ate - historiaState.de);
      historiaState.de = parseInt(histSlider.value, 10);
      historiaState.ate = historiaState.de + span;
      if (histDe) histDe.value = historiaState.de;
      if (histAte) histAte.value = historiaState.ate;
      document.querySelectorAll('.hist-preset').forEach((p) => p.classList.remove('active'));
      renderHistoriaView();
    });
    if (histCity) histCity.addEventListener('change', () => {
      historiaState.city = histCity.value;
      renderHistoriaView();
    });
    if (histPlay) histPlay.addEventListener('click', toggleHistoriaPlay);
  }

  // ===== INICIALIZAÇÃO =====
  initDitosBar();
  initMap();
  renderStudySelectors();
  bindEvents();
  renderAll(true);
  if (window.innerWidth <= 768) {
    setMobileTab('lista');
  }

  // Registro PWA (funciona quando hospedado em HTTPS ou localhost)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
