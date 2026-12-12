/* =====================================================================
 * Barista de Bolsillo — LECTOR DE REGLAMENTOS (lógica pura, sin DOM)
 * ---------------------------------------------------------------------
 * Convierte el texto de un reglamento de competencia (pegado o sacado
 * de un PDF en el celular) en una ficha estructurada:
 *   - idioma (es / en / pt) y título
 *   - secciones (para leer y buscar el texto completo)
 *   - datos clave: tiempos de preparación / competencia por servicio,
 *     cantidad de bebidas, volumen mínimo, TDS máximo, penalizaciones,
 *     agua, equipos eléctricos, días desde el tueste, edad mínima…
 *   - listas: qué traer, opcionales, prohibidos
 *   - reglas que descalifican y penalizaciones (oraciones textuales)
 * Todo se hace en el dispositivo: no se envía el texto a ningún servidor.
 * Es una lectura automática: la app muestra todo como "detectado" para
 * que el usuario lo revise y corrija contra el documento original.
 * Tests: node tests/rules.test.mjs
 * ===================================================================== */
const RULES = (function () {
  const NUM_WORDS = {
    un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10,
    once: 11, doce: 12, quince: 15, veinte: 20,
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20,
    'um': 1, 'uma': 1, 'duas': 2, 'três': 3, 'quatro': 4, 'oito': 8, 'dez': 10
  };
  const NUM = '(\\d+(?:[.,]\\d+)?|' + Object.keys(NUM_WORDS).join('|') + ')';
  const toNum = (s) => {
    if (s == null) return null;
    const k = String(s).toLowerCase();
    if (k in NUM_WORDS) return NUM_WORDS[k];
    const n = parseFloat(k.replace(',', '.'));
    return isFinite(n) ? n : null;
  };

  /* ---------------- Limpieza del texto ---------------- */
  function normalize(text) {
    return String(text || '')
      .replace(/\r\n?/g, '\n')
      .replace(/­/g, '')                        // guiones invisibles
      .replace(/[   ]/g, ' ')
      .replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').replace(/ﬀ/g, 'ff').replace(/ﬃ/g, 'ffi').replace(/ﬄ/g, 'ffl')
      .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
      .replace(/^.*\.{5,}.*$/gm, '')                 // renglones del índice ("Título ........ 12")
      .replace(/(\w)-\n(\w)/g, '$1$2')               // palabras cortadas al final de línea
      .replace(/[ \t]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  /* ---------------- Idioma ---------------- */
  function detectLang(text) {
    const t = ' ' + text.toLowerCase().slice(0, 20000) + ' ';
    const count = (words) => words.reduce((n, w) => n + (t.split(' ' + w + ' ').length - 1), 0);
    const es = count(['el', 'los', 'las', 'del', 'para', 'que', 'una', 'competidores', 'deben', 'tiempo', 'con']);
    const en = count(['the', 'and', 'of', 'to', 'must', 'will', 'competitors', 'time', 'with', 'be']);
    const pt = count(['os', 'das', 'dos', 'para', 'não', 'uma', 'competidores', 'devem', 'tempo', 'com', 'são']);
    if (en > es && en > pt) return 'en';
    if (pt > es * 1.1 && /ção|ões|não/.test(t)) return 'pt';
    return 'es';
  }

  /* ---------------- Título ---------------- */
  function guessTitle(lines) {
    const head = lines.slice(0, 15).map(l => l.trim()).filter(l => l && l.length < 90 && !/^\d+$/.test(l));
    const strong = head.filter(l => /(reglamento|rules|regulations|championship|campeonato|cup|copa|torneo|bootcamp|boot camp|competencia|competition)/i.test(l));
    const pick = strong.length ? strong.slice(0, 2) : head.slice(0, 2);
    return pick.join(' · ').replace(/\s+/g, ' ').slice(0, 120) || '';
  }

  /* ---------------- Secciones ---------------- */
  // Un renglón es título si es corto, no termina en punto y parece encabezado
  function isHeading(line, next) {
    const l = line.trim();
    if (l.length < 3 || l.length > 80) return false;
    if (/^[•\-·●▪*]/.test(l)) return false;
    if (/[.,;:]$/.test(l) && !/^\d+(\.\d+)*[.)]?\s/.test(l)) return false;
    if (/\.{4,}/.test(l)) return false;                     // renglones del índice
    if (/^(\d+(\.\d+)*)\s*[.)|]?\s+\S/.test(l) && l.split(' ').length <= 10) return true; // "3.3 Café en grano"
    if (/^[A-ZÁÉÍÓÚÑÜ0-9 /&()'-]{4,}$/.test(l) && /[A-ZÁÉÍÓÚÑ]{3,}/.test(l)) return true; // MAYÚSCULAS
    const words = l.split(/\s+/);
    if (words.length <= 6 && /^[A-ZÁÉÍÓÚÑ]/.test(l) && !/[.!?]$/.test(l) && next && /^[A-ZÁÉÍÓÚÑ•A-Z]/.test(next.trim())) {
      const lower = words.filter(w => /^[a-záéíóúñ]/.test(w)).length;
      return lower <= Math.ceil(words.length / 2) + 1;
    }
    return false;
  }

  function splitSections(text) {
    const lines = text.split('\n');
    const sections = [];
    let cur = { title: '', lines: [] };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (isHeading(line, lines[i + 1] || '')) {
        if (cur.lines.join('').trim() || cur.title) sections.push(cur);
        cur = { title: line.trim(), lines: [] };
      } else {
        cur.lines.push(line);
      }
    }
    sections.push(cur);
    return sections
      .map(s => ({ title: s.title, text: s.lines.join('\n').replace(/\n(?![•\-·●▪*]|[A-Z]\.\s|[ivx]+\.\s)/g, ' ').replace(/\s{2,}/g, ' ').trim() }))
      .filter(s => s.text.length > 0 || s.title)
      // se juntan títulos sin texto con la sección siguiente
      .reduce((acc, s) => {
        const prev = acc[acc.length - 1];
        if (prev && !prev.text && s.text) { prev.text = s.text; prev.title = prev.title + (s.title ? ' · ' + s.title : ''); return acc; }
        if (prev && !s.title) { prev.text += '\n' + s.text; return acc; }
        acc.push(s); return acc;
      }, [])
      .filter(s => s.text.length > 20);
  }

  /* ---------------- Oraciones ---------------- */
  // Oraciones con el servicio de su sección ("Servicio Obligatorio", "Open Service"…).
  // El contexto sigue en las subsecciones de tiempos/penalizaciones y se corta en las demás.
  function contextualSentences(sections) {
    const out = [];
    let ctx = null;
    sections.forEach(sec => {
      const own = serviceOf(sec.title || '');
      if (own) ctx = own;
      else if (!/(tiempo|time|penaliz|penalt|inicio|final|begin|end|pr[aá]ctica|practice|preparaci|setup|tempo)/i.test(sec.title || '')) ctx = null;
      sentences(sec.text).forEach(s => out.push({ s, svc: serviceOf(s) || ctx }));
    });
    return out;
  }
  function sentences(text) {
    return text
      .replace(/\n(?![•\-·●▪*])/g, ' ')
      .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿•\d(])|\n|(?=\s[A-Z]\.\s)|(?=\s[ivx]{1,4}\.\s)/)
      .map(s => s.replace(/^\s*([A-Z]\.|[ivx]{1,4}\.|[•\-·●▪*])\s*/, '').trim())
      .filter(s => s.length > 8);
  }

  /* ---------------- Contexto de servicio / ronda ---------------- */
  const RX = {
    compulsory: /(servicio obligatorio|servicio cerrado|compulsory|obligat[oó]ri[oa])/i,
    open: /(servicio (libre|abierto)|open service|servi[cç]o (aberto|livre))/i,
    setup: /(prepara(ci[oó]n|tion|ç[aã]o)|setup|set-up|montaje|armado)/i,
    comp: /(competen(cia|cy)|competi(tion|ção|ci[oó]n)|performance|presentaci[oó]n|presenta[cç][aã]o|rutina|routine|servicio)/i,
    cleanup: /(limpieza|clean[- ]?up|limpeza)/i,
    practice: /(pr[aá]ctica|practice|pr[aá]tica)/i,
    tableSet: /(table set|armado de mesa|mesa de jueces)/i
  };
  function serviceOf(s) {
    if (RX.compulsory.test(s) && !RX.open.test(s)) return 'compulsory';
    if (RX.open.test(s) && !RX.compulsory.test(s)) return 'open';
    return null;
  }

  /* ---------------- Datos clave ---------------- */
  function extractTimes(csents) {
    const out = [];
    // el texto que sigue va en un lookahead para no "comerse" el próximo número ("5 minutos de X y 10 minutos de Y")
    const rx = new RegExp(NUM + '\\s*(minutos?|minutes?|mins?\\.?)\\b(?=([^.;]{0,70}))', 'gi');
    csents.forEach(({ s, svc }) => {
      if (/(antes de|before|prior to|antecedencia|antes del inicio)/i.test(s) && /(llegar|estar|arriv|be on|present|chegar)/i.test(s)) return; // horario de llegada
      const isDqSentence = /(descalific|disqualif|desclassific)/i.test(s);
      let m;
      rx.lastIndex = 0;
      while ((m = rx.exec(s))) {
        const min = toNum(m[1]);
        if (!min || min > 60) continue;
        const afterAll = (m[3] || '').toLowerCase();
        const after = afterAll.slice(0, 32);                 // lo inmediato: "de Tiempo de Preparación", "of setup time"
        if (m.index === rx.lastIndex) rx.lastIndex++;
        const before = s.slice(Math.max(0, m.index - 60), m.index).toLowerCase();
        if (isDqSentence && /(supere|exceed|m[aá]s de|over|dentro de los|within|ultrapass|passar|after)/i.test(before)) {
          // límite de descalificación: ¿de preparación o de competencia?
          const lastSetup = Math.max(before.lastIndexOf('preparaci'), before.lastIndexOf('setup'), before.lastIndexOf('preparation'));
          const lastComp = Math.max(before.lastIndexOf('presentaci'), before.lastIndexOf('competen'), before.lastIndexOf('competition'), before.lastIndexOf('performance'), before.lastIndexOf('servid'), before.lastIndexOf('served'));
          const kind = lastSetup > lastComp ? 'dqSetup' : 'dqComp';
          out.push({ kind, min, service: svc, text: s });
          if (/ o (presentaci|competen)| or (performance|competition)/.test(before.slice(lastSetup)) && lastSetup > -1 && lastComp < lastSetup) {
            out.push({ kind: 'dqComp', min, service: svc, text: s });
          }
          continue;
        }
        const near = after + ' ' + before;
        let kind = null;
        if (RX.cleanup.test(after) || (RX.cleanup.test(before) && !RX.setup.test(after))) kind = 'cleanup';
        else if (RX.tableSet.test(near)) kind = 'tableSet';
        else if (RX.practice.test(after) && !RX.setup.test(after)) kind = 'practice';
        else if (RX.setup.test(after) && !/para preparar y servir|to prepare and serve/.test(after)) kind = 'setup';
        else if (RX.comp.test(after) || /para preparar y servir|to prepare and serve|preparar, servir|to brew|para servir/.test(afterAll.slice(0, 45))) kind = 'competition';
        else if (RX.setup.test(before) && !RX.comp.test(before)) kind = 'setup';
        else if (RX.comp.test(before)) kind = 'competition';
        if (!kind) continue;
        out.push({ kind, min, service: svc, text: s });
      }
    });
    const seen = new Set();
    return out.filter(o => { const k = o.kind + '|' + o.service + '|' + o.min; if (seen.has(k)) return false; seen.add(k); return true; });
  }

  function extractVolumes(csents) {
    const out = [];
    csents.forEach(({ s, svc }) => {
      if (!/(m[ií]nimo|minimum|at least|al menos|pelo menos|menos de|less than|no menor)/i.test(s)) return;
      const rx = /(\d{2,3})\s*ml\b/gi; let m;
      while ((m = rx.exec(s))) {
        const ml = +m[1];
        if (ml < 20 || ml > 500) continue;
        out.push({ ml, service: serviceOf(s) || svc, text: s });
      }
    });
    const seen = new Set();
    return out.filter(o => { const k = o.ml + '|' + o.service; if (seen.has(k)) return false; seen.add(k); return true; });
  }

  function extractTDS(sents) {
    for (const s of sents) {
      if (!/(tds|s[oó]lidos disueltos|dissolved solids|s[oó]lidos dissolvidos)/i.test(s)) continue;
      const m = s.match(/(\d+[.,]\d+|\d+)\s*%/);
      if (m) return { maxPct: toNum(m[1]), text: s };
    }
    return null;
  }

  function extractPenalty(sents) {
    for (const s of sents) {
      const m = s.match(new RegExp(NUM + '\\s*(puntos?|points?|pontos?)[^.]{0,30}?(por cada|por|per|for each|for every|a cada|para cada)\\s*' + NUM + '?\\s*(segundos?|seconds?|sec)', 'i'));
      if (!m) continue;
      const pts = toNum(m[1]); const per = toNum(m[4]) || 1;
      const max = s.match(new RegExp('(m[aá]xim[oa]|maximum|max\\.?|hasta|up to|capped at|at[eé])[^\\d]{0,30}' + NUM + '\\s*(puntos?|points?|pontos?)', 'i'));
      return { perSec: pts / per, max: max ? toNum(max[2]) : null, text: s };
    }
    return null;
  }

  function extractDrinks(csents) {
    const out = [];
    csents.forEach(({ s, svc }) => {
      const m = s.match(new RegExp('(servir|serve|preparar? y servir|prepare and serve|produce|produc|elaborar)[^.]{0,40}?' + NUM + '\\s*(bebidas?|tazas?|beverages?|drinks?|cups?|cafés|lattes?|espressos?)', 'i'));
      if (!m) return;
      const n = toNum(m[2]);
      if (n && n <= 20) out.push({ n, service: serviceOf(s) || svc, text: s });
    });
    return out;
  }

  function extractWater(sents) {
    const w = {};
    sents.forEach(s => {
      const low = s.toLowerCase();
      if (!w.tds && /(tds|s[oó]lidos)/.test(low) && /mg\s*\/?\s*l|ppm/.test(low)) {
        const r = s.match(/(tds|s[oó]lidos[^\d]{0,30})[^\d]{0,40}(\d{2,3})\s*[-–a]\s*(\d{2,3})\s*(mg|ppm)/i) || s.match(/(tds)[^(]{0,40}\((\d{2,3})\s*[-–]\s*(\d{2,3})\)/i);
        if (r) w.tds = [+r[2], +r[3]];
      }
      if (!w.ph && /\bph\b/.test(low)) {
        const r = s.match(/\bph\b[^\d]{0,40}(\d[.,]\d)\s*(?:[-–]|a|to|até)\s*(\d[.,]\d)/i) || s.match(/\bph\b[^\d]{0,40}\d[.,]\d\s*\((\d[.,]\d)\s*[-–]\s*(\d[.,]\d)\)/i);
        if (r) w.ph = [toNum(r[1]), toNum(r[2])];
      }
      if (!w.hardness && /(dureza|hardness)/.test(low)) {
        const r = s.match(/(dureza|hardness)[^]{0,60}?(\d{1,3})\s*[-–]\s*(\d{2,3})\s*mg/i) || s.match(/(dureza|hardness)[^(]{0,40}\((\d{1,3})\s*[-–]\s*(\d{2,3})\)/i);
        if (r) w.hardness = [+r[2], +r[3]];
      }
      if (!w.alkalinity && /(alcalinidad|alkalinity|alcalinidade)/.test(low)) {
        const r = s.match(/(alcalinidad|alkalinity|alcalinidade)[^\d]{0,50}(\d{2,3})\s*mg/i);
        if (r) w.alkalinity = +r[2];
      }
      if (!w.temp && /(°\s*c|ºc|grados)/i.test(low) && /(agua|water|água)/.test(low)) {
        const r = s.match(/(\d{2}(?:[.,]\d)?)\s*[-–a]\s*(\d{2}(?:[.,]\d)?)\s*°?\s*c/i);
        if (r && toNum(r[1]) > 80) w.temp = [toNum(r[1]), toNum(r[2])];
      }
    });
    return Object.keys(w).length ? w : null;
  }

  function extractMisc(sents) {
    const misc = {};
    sents.forEach(s => {
      if (misc.electricalMax == null && /(el[eé]ctric)/i.test(s)) {
        const m = s.match(new RegExp('(hasta|up to|m[aá]ximo|max(?:imum)?|até)\\s*(de\\s*)?' + NUM + '\\s*(equipos|artículos|art[ií]culos|pieces|items|additional|adicionales|aparelhos|equipamentos)?', 'i'));
        if (m) misc.electricalMax = toNum(m[3]);
      }
      if (misc.roastDays == null && /(tost|roast|torra)/i.test(s) && /(d[ií]as|days|dias)/i.test(s)) {
        const m = s.match(new RegExp('(no m[aá]s de|not more than|no longer than|n[aã]o mais de|hasta|within|dentro de)\\s*' + NUM + '\\s*(d[ií]as|days|dias)', 'i'))
          || s.match(/(\d{1,2})\s*[-–]\s*(\d{1,2})\s*(d[ií]as|days|dias)/i);
        if (m) misc.roastDays = m[0].trim();
      }
      if (misc.minAge == null && /(edad|\bage\b|idade|years old|años de edad|anos de idade)/i.test(s)) {
        const m = s.match(/(\d{2})\s*(años|years|anos)/i);
        if (m && +m[1] >= 14 && +m[1] <= 25) misc.minAge = +m[1];
      }
      if (misc.arriveBefore == null && /(antes|before|antecedência)/i.test(s) && /(llegar|estar en|be (on|at)|arriv|chegar|present)/i.test(s)) {
        const m = s.match(new RegExp(NUM + '\\s*(minutos?|minutes?)', 'i'));
        if (m) misc.arriveBefore = toNum(m[1]);
      }
      const ms = s.match(/(m[aá]xima posible|maximum possible|puntuaci[oó]n m[aá]xima|maximum score|pontua[cç][aã]o m[aá]xima)[^\d]{0,80}(\d{2,4})/i);
      if (ms) { misc.maxScores = misc.maxScores || []; misc.maxScores.push({ score: +ms[2], service: serviceOf(s) }); }
      if (misc.rounds == null) {
        const m = s.match(new RegExp('(se divide en|consists? of|consta de|comprised of|dividid[ao] em)\\s*' + NUM + '\\s*(rondas|rounds|rodadas)', 'i'));
        if (m) misc.rounds = toNum(m[2]);
      }
    });
    return misc;
  }

  /* ---------------- Listas: traer / opcional / prohibido ---------------- */
  const LIST_TRIGGERS = {
    bring: /(deber[aá]n traer|deben traer|tienen que traer|must bring|competitors (must|will need to) (bring|provide)|devem trazer|traer lo siguiente|bring the following|responsible for bringing)/i,
    optional: /(son opcionales|elementos opcionales|optional items|are optional|the following (items )?are optional|opcionais|pueden traer|may bring)/i,
    forbidden: /(no est[aá] permitido|no se permite|no est[aá]n permitidos|not allowed|not permitted|prohibid|are prohibited|n[aã]o (é|são) permitid)/i
  };
  const BULLET = /^\s*([•\-·●▪*]|[a-z]\)|\d+\)|[ivx]{1,4}\.)\s*/i;

  function extractLists(text) {
    const lines = text.split('\n');
    const lists = { bring: [], optional: [], forbidden: [] };
    let current = null, buffer = null, idle = 0;
    const flush = () => { if (current && buffer) { const t = buffer.replace(/\s+/g, ' ').trim(); if (t.length > 2 && t.length < 220) lists[current].push(t); } buffer = null; };
    for (const raw of lines) {
      const line = raw.trim();
      const trig = Object.keys(LIST_TRIGGERS).find(k => LIST_TRIGGERS[k].test(line) && line.length < 160 && /[:]\s*$|siguiente|following|lista/i.test(line));
      if (trig) { flush(); current = trig; idle = 0; continue; }
      if (!current) continue;
      if (BULLET.test(raw)) { flush(); buffer = line.replace(BULLET, ''); idle = 0; continue; }
      if (buffer && line && !/[.:]$/.test(buffer) && /^[a-záéíóúñ(]/.test(line)) { buffer += ' ' + line; continue; }
      if (!line) { idle++; if (idle > 1) { flush(); current = null; } continue; }
      flush(); current = null;
    }
    flush();
    Object.keys(lists).forEach(k => { lists[k] = Array.from(new Set(lists[k])).slice(0, 30); });
    return lists;
  }

  /* ---------------- Reglas clave (oraciones textuales) ---------------- */
  function keySentences(sents) {
    const pick = (rx, max) => Array.from(new Set(sents.filter(s => rx.test(s) && s.length < 400))).slice(0, max);
    return {
      dq: pick(/(descalific|disqualif|desclassific)/i, 20),
      penalties: pick(/(penaliz|penalt|deducir[aá]|se deducir|deducted|puntuaci[oó]n de 0|score of 0|recibir[aá]n? (una calificaci[oó]n|una puntuaci[oó]n) de 0|0 (en|in|points))/i, 15),
      musts: pick(/((los competidores|el competidor|competitors|the competitor)\s+(deben|debe|must|devem|deve)\b)/i, 25)
    };
  }

  /* ---------------- Tipo de competencia ---------------- */
  function guessKind(text) {
    const t = text.toLowerCase();
    const score = {
      brewers: (t.match(/brewers|filtro|filter|servicio obligatorio|compulsory service|bebida de café de filtro|brew/g) || []).length,
      barista: (t.match(/signature beverage|bebida de autor|bebida de firma|milk beverage|bebida con leche|espresso/g) || []).length,
      latte: (t.match(/latte art|free[- ]pour|designer latte|arte latte|vertido libre/g) || []).length * 2,
      tasters: (t.match(/triangulat|triangula|cup tasters|catadores/g) || []).length * 2,
      ibrik: (t.match(/cezve|ibrik/g) || []).length * 2,
      spirits: (t.match(/irish coffee|good spirits|alcohol|spirit bar/g) || []).length,
      aeropress: (t.match(/aeropress/g) || []).length * 2,
      roasting: (t.match(/roasting championship|tostador|roast profile|perfil de tueste/g) || []).length
    };
    const named = ['barista championship', 'brewers cup', 'latte art', 'roasting championship', 'cup tasters', 'cezve', 'good spirits'].filter(n => t.includes(n)).length;
    if (named >= 4) return 'general';
    const best = Object.keys(score).sort((a, b) => score[b] - score[a])[0];
    return score[best] >= 2 ? best : 'other';
  }

  /* ---------------- Armar servicios a partir de lo detectado ---------------- */
  function buildServices(times, vols, drinks, tds, penalty, maxScores) {
    const ids = new Set();
    times.forEach(t => t.service && ids.add(t.service));
    vols.forEach(v => v.service && ids.add(v.service));
    const list = ids.size ? Array.from(ids) : ['main'];
    const pick = (kind, sid, fn) => {
      const exact = times.filter(t => t.kind === kind && t.service === sid).map(t => t.min);
      const pool = exact.length ? exact : times.filter(t => t.kind === kind && !t.service).map(t => t.min);
      if (!pool.length) return null;
      return fn ? fn(pool) : pool[0];
    };
    return list.map(sid => {
      const vol = vols.find(v => v.service === sid) || vols.find(v => !v.service);
      const drs = drinks.filter(d => d.service === sid);
      const dPool = drs.length ? drs : drinks.filter(d => !d.service);
      const ms = (maxScores || []).find(m => m.service === sid) || (list.length === 1 && (maxScores || [])[0]);
      return {
        id: sid,
        setupMin: pick('setup', sid),
        compMin: pick('competition', sid),
        cleanupMin: pick('cleanup', sid),
        setupDqMin: pick('dqSetup', sid, p => Math.max.apply(null, p)),
        dqAfterMin: pick('dqComp', sid, p => Math.max.apply(null, p)),
        drinks: dPool.length ? Math.max.apply(null, dPool.map(d => d.n)) : null,
        minVolMl: vol ? vol.ml : null,
        maxTDS: tds ? tds.maxPct : null,
        maxScore: ms ? ms.score : null,
        penalty: penalty ? { perSec: penalty.perSec, max: penalty.max } : null
      };
    }).sort((a, b) => (a.id === 'compulsory' ? -1 : 0) - (b.id === 'compulsory' ? -1 : 0));
  }

  /* ---------------- Principal ---------------- */
  function parse(rawText, opts) {
    opts = opts || {};
    const text = normalize(rawText);
    const lines = text.split('\n');
    const lang = detectLang(text);
    const sents = sentences(text);
    const sections = splitSections(text);
    const csents = contextualSentences(sections);
    const times = extractTimes(csents);
    const vols = extractVolumes(csents);
    const drinks = extractDrinks(csents);
    const tds = extractTDS(sents);
    const penalty = extractPenalty(sents);
    const water = extractWater(sents);
    const misc = extractMisc(sents);
    const lists = extractLists(text);
    const keys = keySentences(sents);
    const services = buildServices(times, vols, drinks, tds, penalty, misc.maxScores);
    return {
      title: opts.title || guessTitle(lines),
      lang,
      kind: guessKind(text),
      chars: text.length,
      services,
      water,
      misc,
      lists,
      keys,
      sections,
      evidence: { times, vols, drinks, tds, penalty }
    };
  }

  /* ---------------- Glosario de competencias (EN/PT → ES) ---------------- */
  // Para títulos de secciones cuando no hay traductor en el dispositivo
  const GLOSSARY = [
    [/\bsetup time\b|\bpreparation time\b|tempo de prepara[cç][aã]o/gi, 'tiempo de preparación'],
    [/\bcompetition time\b|\bperformance time\b|tempo de competi[cç][aã]o/gi, 'tiempo de competencia'],
    [/\bclean[- ]?up time\b/gi, 'tiempo de limpieza'],
    [/\bcompulsory service\b|servi[cç]o obrigat[oó]rio/gi, 'servicio obligatorio'],
    [/\bopen service\b|servi[cç]o aberto/gi, 'servicio abierto'],
    [/\btime penalties\b/gi, 'penalizaciones de tiempo'],
    [/\bhead judge\b/gi, 'juez principal'],
    [/\bsensory judges?\b/gi, 'jueces sensoriales'],
    [/\btechnical judges?\b/gi, 'jueces técnicos'],
    [/\bscoresheets?\b|\bscore sheets?\b/gi, 'planillas'],
    [/\bscoring\b/gi, 'puntuación'],
    [/\brules and regulations\b/gi, 'reglamento'],
    [/\bappeals?\b/gi, 'apelaciones'],
    [/\beligibility\b/gi, 'elegibilidad'],
    [/\bregistration\b/gi, 'inscripción'],
    [/\borientation meeting\b/gi, 'reunión de orientación'],
    [/\binterpreters?\b/gi, 'intérpretes'],
    [/\bconflicts? of interest\b/gi, 'conflictos de interés'],
    [/\bcompetitors?\b/gi, 'competidores'],
    [/\bbrewing devices?\b/gi, 'dispositivos de preparación'],
    [/\bgrinders?\b/gi, 'molinos'],
    [/\bwater\b/gi, 'agua'],
    [/\bwhole[- ]bean coffee\b/gi, 'café en grano'],
    [/\bservice vessels?\b/gi, 'recipientes de servicio'],
    [/\bsignature beverages?\b/gi, 'bebida de autor'],
    [/\bmilk beverages?\b/gi, 'bebida con leche'],
    [/\btechnical issues\b/gi, 'problemas técnicos'],
    [/\bforgotten accessories\b/gi, 'accesorios olvidados'],
    [/\bcoaching\b/gi, 'asesoramiento (coaching)'],
    [/\bdisqualification\b/gi, 'descalificación'],
    [/\btie[- ]?breaks?\b|\bties\b/gi, 'desempates'],
    [/\bhealth & safety\b|\bhealth and safety\b/gi, 'salud y seguridad'],
    [/\benforcement\b/gi, 'cumplimiento de las reglas'],
    [/\bdefinitions\b/gi, 'definiciones'],
    [/\borganization\b/gi, 'organización'],
    [/\bexpenses\b/gi, 'gastos'],
    [/\bminimum age requirement\b/gi, 'edad mínima'],
    [/\bnationality and residency\b/gi, 'nacionalidad y residencia'],
    [/\bmultiple passports\b/gi, 'varios pasaportes'],
    [/\bsubstitute competitors\b/gi, 'competidores suplentes'],
    [/\bchampions and deferred candidacy\b/gi, 'campeones y candidatura diferida'],
    [/\bcalibration baristas\b/gi, 'baristas de calibración'],
    [/\blate registration\b/gi, 'inscripción tardía'],
    [/\bquestions about the rules\b/gi, 'preguntas sobre el reglamento'],
    [/\badditional terms of participation\b/gi, 'términos adicionales de participación'],
    [/\bconditions of participation\b/gi, 'condiciones de participación'],
    [/\babout this document\b/gi, 'sobre este documento'],
    [/\bhow to read this document\b/gi, 'cómo leer este documento'],
    [/\bhow to appeal\b/gi, 'cómo apelar'],
    [/\bappeal review\b/gi, 'revisión de apelaciones'],
    [/\bjudging and scoring issues\b/gi, 'problemas de evaluación y puntaje'],
    [/\bother issues\b/gi, 'otros problemas'],
    [/\brights\b/gi, 'derechos'],
    [/\bjudges\b/gi, 'jueces'],
    [/\band\b/gi, 'y'], [/\bat\b/gi, 'en'], [/\bthe\b/gi, ''], [/\bof\b/gi, 'de'], [/\ba\b/gi, 'un']
  ];
  function glossTitle(title, lang) {
    if (!title || lang === 'es') return title;
    let out = ' ' + title + ' ';
    GLOSSARY.forEach(([rx, es]) => { out = out.replace(rx, es); });
    out = out.replace(/\s{2,}/g, ' ').trim();
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  /* ---------------- Revisión de una preparación contra las reglas ----------------
   * plan:  lo que el usuario armó paso a paso (competencia, servicio, fecha, café,
   *        receta, equipos, agua, guion, ensayos)
   * rules: ficha normalizada (servicios, agua, electricalMax, needsPresentation…)
   * today: fecha "YYYY-MM-DD" (para tests)
   * Devuelve [{ id, status: 'ok' | 'warn' | 'bad' | 'todo' | 'info', key, vars }]
   * (key = clave de traducción de la app) y el % de avance. */
  const DAY = 86400000;
  const dateMs = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null; };
  const num = (v) => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : null; };
  const inRange = (v, r) => v != null && r && v >= r[0] && v <= r[1];

  function checkPlan(plan, rules, today) {
    const out = [];
    const add = (id, status, key, vars) => out.push({ id, status, key, vars: vars || {} });
    plan = plan || {};
    if (!rules) { add('comp', 'todo', 'ckNoComp'); return { items: out, progress: 0 }; }
    const svc = (rules.services || []).find(s => s.id === plan.serviceId) || (rules.services || [])[0] || {};
    const recipeKind = rules.recipe || 'filter';
    const t0 = dateMs(today) || Date.now();

    // Fecha
    const comp = dateMs(plan.date);
    if (!comp) add('date', 'todo', 'ckNoDate');
    else {
      const days = Math.round((comp - t0) / DAY);
      if (days < 0) add('date', 'warn', 'ckDatePast', { d: -days });
      else add('date', 'ok', 'ckDateLeft', { d: days });
    }

    // Café
    const c = plan.coffee || {};
    if (svc.coffeeProvided) add('coffee', 'info', 'ckCoffeeProvided');
    else if (recipeKind !== 'none') {
      if (!c.name) add('coffee', 'todo', 'ckCoffeeName');
      else add('coffee', 'ok', 'ckCoffeeSet', { name: c.name });
      const roast = dateMs(c.roastDate);
      if (roast && comp) {
        const rest = Math.round((comp - roast) / DAY);
        const range = recipeKind === 'filter' ? [7, 35] : [7, 30];
        if (rest < 0) add('rest', 'bad', 'ckRoastAfter');
        else if (rest < range[0] - 2) add('rest', 'warn', 'ckRestShort', { d: rest, a: range[0], b: range[1] });
        else if (rest > range[1] + 10) add('rest', 'warn', 'ckRestLong', { d: rest, a: range[0], b: range[1] });
        else add('rest', 'ok', 'ckRestOk', { d: rest });
      } else if (!svc.coffeeProvided) add('rest', 'todo', 'ckRoastDate');
    }

    // Receta
    const r = plan.recipe || {};
    if (recipeKind === 'filter') {
      const dose = num(r.dose), water = num(r.water), yieldMl = num(r.yieldMl), tds = num(r.tds);
      if (!dose || !water) add('recipe', 'todo', 'ckRecipe');
      else add('recipe', 'ok', 'ckRecipeOk', { dose, water, ratio: Math.round(water / dose * 10) / 10 });
      if (svc.minVolMl) {
        if (yieldMl == null) add('vol', 'todo', 'ckVolTodo', { min: svc.minVolMl });
        else if (yieldMl < svc.minVolMl) add('vol', 'bad', 'ckVolLow', { v: yieldMl, min: svc.minVolMl });
        else if (yieldMl < svc.minVolMl + 10) add('vol', 'warn', 'ckVolTight', { v: yieldMl, min: svc.minVolMl });
        else add('vol', 'ok', 'ckVolOk', { v: yieldMl, min: svc.minVolMl });
      }
      if (svc.maxTDS && tds != null) {
        if (tds > svc.maxTDS) add('tds', 'bad', 'ckTdsHigh', { v: tds, max: svc.maxTDS });
        else add('tds', 'ok', 'ckTdsOk', { v: tds, max: svc.maxTDS });
      }
      if (tds != null && dose && yieldMl) {
        const ey = Math.round(tds * yieldMl * (num(r.cups) || 1) / dose * 10) / 10;
        if (ey < 17 || ey > 23) add('ey', 'warn', 'ckEyOut', { ey });
        else add('ey', 'ok', 'ckEyOk', { ey });
      }
    } else if (recipeKind === 'espresso' || recipeKind === 'latte') {
      const dose = num(r.dose), out2 = num(r.yieldG), time = num(r.time);
      if (!dose || !out2 || !time) add('recipe', 'todo', 'ckEspresso');
      else add('recipe', 'ok', 'ckEspressoOk', { dose, out: out2, time, ratio: Math.round(out2 / dose * 10) / 10 });
      if (recipeKind === 'latte') {
        if (!r.patternFree) add('pattern', 'todo', 'ckPattern'); else add('pattern', 'ok', 'ckPatternOk', { p: r.patternFree });
      }
    } else if (recipeKind === 'ibrik') {
      if (!num(r.dose) || !num(r.water)) add('recipe', 'todo', 'ckRecipe');
      else add('recipe', 'ok', 'ckIbrikOk', { dose: num(r.dose), water: num(r.water) });
    }

    // Equipos
    const eq = plan.equipment || [];
    const required = eq.filter(e => e.required);
    const missing = required.filter(e => !e.checked).length;
    if (required.length) {
      if (missing) add('equip', 'todo', 'ckEquipMissing', { n: missing, total: required.length });
      else add('equip', 'ok', 'ckEquipOk', { total: required.length });
    }
    const elec = eq.filter(e => e.electric && e.checked && !e.provided).length;
    if (rules.electricalMax != null && elec > rules.electricalMax) add('elec', 'bad', 'ckElecOver', { n: elec, max: rules.electricalMax });
    else if (elec) add('elec', 'ok', 'ckElecOk', { n: elec, max: rules.electricalMax == null ? '–' : rules.electricalMax });

    // Agua propia
    const w = plan.water || {};
    if (rules.water && w.source === 'own') {
      const params = [['tds', 'ckWaterTds'], ['hardness', 'ckWaterHard'], ['ph', 'ckWaterPh']];
      let any = false;
      params.forEach(([k, key]) => {
        const v = num(w[k]); const range = rules.water[k];
        if (v == null || !range) return;
        any = true;
        add('water-' + k, inRange(v, range) ? 'ok' : 'warn', key, { v, a: range[0], b: range[1] });
      });
      if (!any) add('water', 'todo', 'ckWaterTodo');
    }

    // Presentación
    if (svc.presentation) {
      const sc = plan.script || {};
      const desc = ['aroma', 'flavor', 'aftertaste', 'acidity', 'sweetness', 'body'].filter(k => (sc[k] || '').trim()).length;
      if (desc < 4) add('script', 'todo', 'ckScript', { n: desc });
      else add('script', 'ok', 'ckScriptOk', { n: desc });
      if (!(sc.story || '').trim()) add('story', 'todo', 'ckStory');
    }

    // Ensayos
    const runs = (plan.practices || []).filter(p => p.serviceId === plan.serviceId || !p.serviceId);
    if (!runs.length) add('practice', 'todo', 'ckPracticeNone');
    else {
      const limit = (svc.compMin || 0) * 60;
      const best = Math.min.apply(null, runs.map(p => p.compSec || 0));
      const last = runs[runs.length - 1];
      if (last.dq) add('practice', 'bad', 'ckPracticeDq');
      else if (limit && best > limit) add('practice', 'warn', 'ckPracticeOver', { best, limit });
      else if (runs.length < 3) add('practice', 'warn', 'ckPracticeFew', { n: runs.length });
      else add('practice', 'ok', 'ckPracticeOk', { n: runs.length, best });
    }

    const scored = out.filter(i => i.status !== 'info');
    const okCount = scored.filter(i => i.status === 'ok').length;
    return { items: out, progress: scored.length ? Math.round(okCount / scored.length * 100) : 0 };
  }

  // Penalización por pasarse de tiempo (para el ensayo)
  function penaltyFor(compSec, svc) {
    if (!svc || !svc.compMin) return { over: 0, points: 0, dq: false };
    const over = Math.max(0, Math.round(compSec - svc.compMin * 60));
    const p = svc.penalty || {};
    let points = over * (p.perSec || 0);
    if (p.max != null) points = Math.min(points, p.max);
    const dq = svc.dqAfterMin != null && compSec > svc.dqAfterMin * 60;
    return { over, points: Math.round(points * 100) / 100, dq };
  }

  return { parse, normalize, detectLang, sentences, splitSections, extractLists, guessKind, glossTitle, toNum, checkPlan, penaltyFor };
})();
if (typeof module !== 'undefined') module.exports = RULES;
