/* =====================================================================
 * Barista de Bolsillo — PREPARACIÓN PARA COMPETENCIAS (UI)
 * ---------------------------------------------------------------------
 * 1. Datos (planes y reglamentos importados en localStorage)
 * 2. Ficha normalizada de una competencia (de fábrica o importada)
 * 3. Pantalla principal: mis preparaciones + reglamentos
 * 4. Ficha del reglamento (resumen, tiempos, equipos, agua, puntaje,
 *    descalificaciones, consejos y texto completo con buscador)
 * 5. Armado paso a paso (competencia → café → receta → equipos → agua →
 *    presentación → ensayos → revisión)
 * 6. Ensayo con los tiempos oficiales (avisos, penalización en vivo)
 * 7. Importar un reglamento (PDF con pdf.js o texto pegado) + traducción
 * Depende de: COMPS (competitions.js), RULES (rules.js), features.js
 * ===================================================================== */

/* El apartado de competencias se muestra SIEMPRE en español (pedido del autor),
 * sin importar el idioma elegido en la app. Por eso tiene su propio diccionario. */
const CMP_ES = {
      compsCardName: 'Preparación para competencias', compsCardSub: 'Armá paso a paso tu café, receta y equipos, ensayá con los tiempos oficiales y subí cualquier reglamento.',
      compsLabel: '🏆 COMPETENCIAS', compsTitle: 'Preparación para torneos de baristas', compsBack: '← Competencias', compPlanLabel: 'MI PREPARACIÓN', compPracticeLabel: '⏱ ENSAYO CON TIEMPOS OFICIALES',
      timerPauseLabel: 'Pausar', timerResumeLabel: 'Seguir',
      cmpIntro: 'Elegí la competencia, armá tu preparación paso a paso (café, receta, equipos, agua y presentación), ensayá con el reloj oficial y la app te dice qué te falta según el reglamento.',
      cmpNewPlan: 'Nueva preparación', cmpMyPlans: 'Mis preparaciones', cmpRulesTitle: 'Reglamentos', cmpImportBtn: 'Subir un reglamento (PDF o texto)',
      cmpDisclaimer: 'Las fichas son resúmenes propios hechos para estudiar; los reglamentos pertenecen a sus organizadores (los mundiales, a la Specialty Coffee Association). Antes de competir, verificá siempre el documento oficial vigente.',
      cmpContinue: 'Continuar', cmpPractice: 'Ensayar', cmpDeletePlan: 'Borrar preparación', cmpPlanDeleted: 'Preparación borrada.', cmpRulesDeleted: 'Reglamento borrado.',
      cmpNoDate: 'sin fecha', cmpDaysLeft: 'faltan {d} días', cmpToday: '¡es hoy!', cmpDaysAgo: 'fue hace {d} días', cmpProgress: 'Avance de la preparación', cmpProgressPct: '{p}% listo',
      cmpMissingRules: 'No encontramos ese reglamento.', cmpLevelWorld: 'Mundial', cmpLevelLocal: 'Local', cmpLevelImport: 'Importado',
      cmpKind_brewers: 'Café de filtro (Brewers)', cmpKind_barista: 'Barista', cmpKind_latte: 'Latte art', cmpKind_tasters: 'Cata (Cup Tasters)', cmpKind_ibrik: 'Cezve / Ibrik', cmpKind_spirits: 'Café y destilados', cmpKind_aeropress: 'AeroPress', cmpKind_roasting: 'Tueste', cmpKind_general: 'Reglas generales', cmpKind_other: 'Otra competencia',
      cmpSvcCompulsory: 'Servicio obligatorio', cmpSvcOpen: 'Servicio abierto', cmpSvcMain: 'Competencia',
      cmpTabSummary: 'Resumen', cmpTabEquip: 'Equipos', cmpTabRules: 'Reglas', cmpTabText: 'Texto completo',
      cmpTableSet: 'Armado de mesa', cmpSetup: 'Preparación', cmpCompTime: 'Competencia', cmpCleanup: 'Limpieza', cmpDrinks: 'Bebidas', cmpMinVol: 'Volumen mínimo', cmpMaxTds: 'TDS máximo',
      cmpPenalty: 'Penalización', cmpPenaltyVal: '−{p} pts/seg (máx. {max})', cmpDq: 'Descalifica', cmpDqSetup: 'Descalifica (prep.)', cmpDqAfter: 'a los {m} min', cmpMaxScore: 'Puntaje máximo',
      cmpNothingDetected: 'No se detectó nada acá. Revisá el documento original.', cmpNoWater: 'El reglamento no da especificaciones de agua (o la provee la organización).',
      cmpWaterTds: 'TDS', cmpWaterHard: 'Dureza cálcica', cmpWaterAlk: 'Alcalinidad', cmpWaterNa: 'Sodio', cmpWaterTemp: 'Agua caliente',
      cmpAutoNote: 'Ficha armada automáticamente desde el documento: revisá los números contra el original.', cmpEditDetected: 'Corregir', cmpPracticeThis: 'Ensayar este servicio',
      cmpCoffeeRules: 'Café, molino y fuente de calor', cmpMinAge: 'Edad mínima: {n} años.', cmpWaterTitle: '💧 Agua', cmpTips: 'Consejos',
      cmpBring: 'Tenés que traer', cmpOptional: 'Opcional', cmpElecMax: 'Hasta {n} equipos eléctricos extra.', cmpForbidden: 'No llevar / prohibido',
      cmpScoring: 'Cómo se puntúa', cmpDqTitle: 'Te descalifican si…', cmpPenaltiesTitle: 'Penalizaciones', cmpMustsTitle: 'Lo que el reglamento dice que debés hacer', cmpOfficialDocs: 'Documentos oficiales', cmpOfficialDoc: 'Reglamento oficial',
      cmpPrepareThis: 'Preparar esta competencia', cmpDeleteRules: 'Borrar este reglamento', cmpSection: 'Sección {n}', cmpSearchText: 'Buscar en el reglamento', cmpSearchPh: 'ej.: molino, agua, penalización…', cmpNoResults: 'Sin resultados.', cmpSectionsCount: '{n} secciones',
      cmpSvcName: 'Nombre del servicio', cmpOnePerLine: 'uno por renglón', cmpRulesName: 'Nombre del reglamento', cmpKindLabel: 'Tipo de competencia', cmpAddService: 'Agregar servicio / ronda', cmpElecMaxLabel: 'Máximo de equipos eléctricos extra', cmpSave: 'Guardar', cmpSaved: 'Cambios guardados ✓', cmpEditTitle: 'Revisar lo detectado',
      cmpLang_es: 'español', cmpLang_en: 'inglés', cmpLang_pt: 'portugués',
      cmpForeignNote: 'Este reglamento está en {lang}. Los datos clave de la ficha ya se muestran en español y los títulos se traducen con un glosario.',
      cmpTranslateBtn: 'Traducir todo el texto', cmpTranslating: 'Traduciendo…', cmpTranslatingN: 'Traduciendo {n} de {total}…', cmpTranslatedToast: 'Reglamento traducido ✓', cmpTranslateFail: 'No se pudo traducir en este dispositivo.',
      cmpTranslatedNote: 'Texto traducido automáticamente desde el {lang} en tu dispositivo. Ante dudas, vale el original.', cmpShowOriginal: 'Ver original',
      cmpNoTranslator: 'Tu navegador no trae traductor integrado (Chrome de computadora sí). También podés copiar el texto en el traductor que uses.',
      cmpImportedName: 'Reglamento importado', cmpImportedSource: 'Importado desde {file}.', cmpPastedText: 'texto pegado', cmpRoastDetected: 'Tueste según el reglamento: {v}.',
      cmpStep_comp: 'Competencia', cmpStep_coffee: 'Café', cmpStep_recipe: 'Receta', cmpStep_equip: 'Equipos', cmpStep_water: 'Agua', cmpStep_script: 'Presentación', cmpStep_practice: 'Ensayos', cmpStep_review: 'Revisión', cmpStepsAria: 'Pasos de la preparación',
      cmpStepNotNeeded: 'Este paso no aplica para esta competencia: seguí con el próximo.', cmpPrev: 'Anterior', cmpNext: 'Siguiente',
      cmpWhichComp: '¿En qué competencia vas a participar?', cmpWhichService: 'Servicio o ronda que querés preparar', cmpServiceHint: 'Podés crear otra preparación para cada servicio.', cmpDate: 'Fecha', cmpPlace: 'Lugar', cmpPlacePh: 'ej.: San Martín de los Andes', cmpSeeRules: 'Ver el reglamento completo',
      cmpCoffeeProvidedNote: 'En este servicio el café lo da la organización. Igual podés anotar el café con el que entrenás.', cmpCoffeeName: 'Café', cmpCoffeeNamePh: 'ej.: Huila Pink Bourbon', cmpOrigin: 'Origen', cmpProducer: 'Productor / finca', cmpVariety: 'Variedad', cmpProcess: 'Proceso', cmpRoaster: 'Tostador', cmpRoastDate: 'Fecha de tueste', cmpRoastHint: 'La app calcula cuántos días de reposo va a tener el día de la competencia.',
      cmpProc_washed: 'Lavado', cmpProc_natural: 'Natural', cmpProc_honey: 'Honey', cmpProc_anaerobic: 'Anaeróbico / fermentado', cmpProc_other: 'Otro',
      cmpDevice: 'Dispositivo', cmpOther: 'Otro', cmpDose: 'Dosis', cmpWater: 'Agua', cmpRatioIs: 'Ratio {r}', cmpTemp: 'Temperatura', cmpGrind: 'Molienda', cmpGrindPh: 'ej.: 22 clics', cmpPours: 'Vertidos', cmpPoursPh: 'ej.: bloom 45 g 0:00 · 120 g 0:40 · 225 g 1:20',
      cmpCups: 'Tazas por preparación', cmpCupsHint: 'Si preparás las 3 tazas juntas, poné 3.', cmpYield: 'Volumen por taza', cmpYieldHint: 'Mínimo del reglamento: {min} ml por taza.', cmpTdsHint: 'Máximo: {max} %.', cmpTotalTime: 'Tiempo total',
      cmpYieldG: 'Rendimiento', cmpShotTime: 'Tiempo de extracción', cmpMilk: 'Leche', cmpMilkPh: 'ej.: entera, avena', cmpPatternFree: 'Diseño de vertido libre', cmpPatternDesign: 'Diseño "designer"', cmpSignature: 'Bebida de autor (ingredientes y pasos)', cmpSignaturePh: 'Ingredientes, cantidades y cómo la armás',
      cmpHeat: 'Fuente de calor', cmpHeatPh: 'ej.: arena, hovoli', cmpEquipIntro: 'Tildá lo que ya tenés listo. Lo marcado como obligatorio sale del reglamento; marcá ⚡ lo que se enchufa.',
      cmpRequired: 'obligatorio', cmpIsElectric: 'Es eléctrico', cmpRemove: 'Quitar', cmpAddItem: 'Agregar algo más', cmpAddItemPh: 'ej.: pava eléctrica de cuello de cisne', cmpElecCount: '⚡ Eléctricos que llevás: {n} (máximo {max})',
      cmpWaterProvided: 'Uso el agua provista', cmpWaterOwn: 'Llevo mi agua', cmpWaterBrand: 'Agua / receta', cmpOwnWaterNote: 'Si llevás tu agua, avisá al juez principal y llevá cómo calentarla. Te pueden pedir 2 muestras de ~100 ml.', cmpProvidedWaterNote: 'Practicá con un agua lo más parecida posible a esta especificación.',
      cmpNoPresentation: 'En este servicio no hay presentación: anotá tu rutina y el orden de trabajo.', cmpRoutineNotes: 'Plan de rutina', cmpRoutinePh: 'ej.: 0:00 molienda · 0:30 enjuague de filtros · 1:00 primera taza…',
      cmpScriptIntro: 'Los jueces comparan tus descriptores con lo que prueban: pocos y precisos rinden más.', cmpDesc_aroma: 'Aroma', cmpDesc_flavor: 'Sabor', cmpDesc_aftertaste: 'Retrogusto', cmpDesc_acidity: 'Acidez', cmpDesc_sweetness: 'Dulzor', cmpDesc_body: 'Cuerpo',
      cmpDescPh_aroma: 'ej.: jazmín, durazno', cmpDescPh_flavor: 'ej.: frutilla, panela', cmpDescPh_aftertaste: 'ej.: largo, cacao', cmpDescPh_acidity: 'ej.: málica, como manzana verde', cmpDescPh_sweetness: 'ej.: caramelo, alta', cmpDescPh_body: 'ej.: sedoso, medio',
      cmpStory: 'Historia y mensaje', cmpStoryPh: 'Quién produjo el café, por qué lo elegiste, cómo lo preparás y qué querés que sientan los jueces.', cmpServeInstr: 'Indicaciones para los jueces', cmpServeInstrPh: 'ej.: dejen enfriar 2 minutos antes del primer sorbo', cmpUseWheel: 'Buscar descriptores en la rueda de sabores',
      cmpPracticeIntro: 'Ensayá con el reloj y los avisos de la competencia. La app calcula la penalización si te pasás.', cmpStartPractice: 'Ensayar con los tiempos oficiales', cmpRunComp: 'Competencia', cmpPts: 'pts', cmpRunDq: 'descalificado',
      cmpReadyPct: 'Estás {p}% listo', cmpNotes: 'Notas', cmpCopySummary: 'Copiar resumen', cmpShareSummary: 'Compartir', cmpCopied: 'Resumen copiado ✓',
      cmpWarnLeft: 'Quedan {t}', cmpSetupOver: 'Terminó la preparación: soltá todo hasta que arranque la competencia.', cmpTimeUp: 'Se terminó el tiempo: ahora corre la penalización.', cmpDqReached: 'Pasaste el límite: en la competencia real esto descalifica.',
      cmpNeedPlan: 'Creá una preparación para guardar tus ensayos.', cmpRunSaved: 'Ensayo guardado ✓',
      cmpPhReady: 'Listo para empezar', cmpPhTableSet: 'Armado de mesa', cmpPhSetup: 'Tiempo de preparación', cmpPhBetween: 'Esperando la señal', cmpPhComp: 'Tiempo de competencia', cmpPhDone: 'Resultado del ensayo',
      cmpStartTableSet: 'Empezar armado de mesa', cmpStartSetup: 'Empezar preparación', cmpStartComp: 'Empezar competencia', cmpEndSetupEarly: 'Terminé la preparación', cmpBetweenNote: 'Ya no podés tocar nada (salvo el timer). Cuando estés listo, arrancá la competencia.', cmpSayTime: '¡Tiempo!',
      cmpRunDqLong: 'Te pasaste del límite: en la competencia real quedarías descalificado.', cmpRunPenalty: 'Te pasaste {s} s: −{p} puntos.', cmpRunInTime: '¡A tiempo, sin penalización!', cmpRunNote: 'Nota del ensayo', cmpRunNotePh: 'ej.: la segunda taza quedó corta de volumen', cmpSaveRun: 'Guardar ensayo', cmpRunNoPlan: 'Para guardar este ensayo, creá una preparación para esta competencia.', cmpAgain: 'Repetir',
      cmpLeftOf: 'restan de {t}', cmpOverLive: '+{s} s · −{p} puntos', cmpRemaining: 'quedan {t}',
      cmpImportTitle: 'Subir un reglamento', cmpImportIntro: 'Subí el PDF del reglamento o pegá su texto. La app lo lee en tu celular (no se manda a ningún lado) y arma la ficha con tiempos, bebidas, equipos, agua, penalizaciones y todo el texto para buscar.',
      cmpImportFile: 'Archivo PDF o .txt', cmpImportPaste: '…o pegá el texto del reglamento', cmpImportName: 'Nombre de la competencia (opcional)', cmpImportGo: '📄 Leer reglamento',
      cmpImportNote: 'Funciona con PDF que tengan texto (no fotos escaneadas). Si está en inglés u otro idioma, los datos clave se muestran igual en español y, si tu navegador lo permite, podés traducir el texto completo.',
      cmpFileTooBig: 'El archivo es muy grande (máximo 20 MB).', cmpLoadingReader: 'Cargando el lector de PDF…', cmpReadingPage: 'Leyendo página {n} de {total}…', cmpAnalyzing: 'Analizando el reglamento…',
      cmpReaderOffline: 'Para leer un PDF por primera vez necesitás internet (se descarga el lector). Después funciona sin conexión.', cmpPdfError: 'No se pudo leer ese PDF. Probá pegando el texto.', cmpPdfNoText: 'Ese PDF no tiene texto (parece escaneado). Pegá el texto o pedí el PDF original.', cmpPasteMore: 'Pegá el texto completo del reglamento.',
      cmpImportedToast: 'Listo: {n} secciones y {s} servicios con tiempos detectados.',
      ckNoComp: 'Elegí la competencia.', ckNoDate: 'Poné la fecha de la competencia.', ckDatePast: 'La fecha ya pasó (hace {d} días).', ckDateLeft: 'Faltan {d} días.',
      ckCoffeeProvided: 'El café de este servicio lo da la organización.', ckCoffeeName: 'Elegí tu café.', ckCoffeeSet: 'Café: {name}.', ckRoastDate: 'Anotá la fecha de tueste.', ckRoastAfter: 'La fecha de tueste es posterior a la competencia.',
      ckRestShort: 'El día de la competencia va a tener {d} días de tueste: muy fresco (ideal {a}–{b}).', ckRestLong: 'El día de la competencia va a tener {d} días de tueste: puede estar apagado (ideal {a}–{b}).', ckRestOk: 'Reposo el día de la competencia: {d} días. ✓',
      ckRecipe: 'Completá dosis y agua.', ckRecipeOk: 'Receta: {dose} g / {water} g (1:{ratio}).', ckVolTodo: 'Medí el volumen por taza (mínimo {min} ml).', ckVolLow: '{v} ml por taza: queda debajo del mínimo de {min} ml (no cuenta como servida).', ckVolTight: '{v} ml: muy justo sobre el mínimo de {min} ml; dejá margen.', ckVolOk: '{v} ml por taza (mínimo {min}). ✓',
      ckTdsHigh: 'TDS {v} %: supera el máximo de {max} %.', ckTdsOk: 'TDS {v} % (máximo {max} %). ✓', ckEyOut: 'Extracción estimada {ey} %: fuera del rango habitual (18–22 %).', ckEyOk: 'Extracción estimada {ey} %. ✓',
      ckEspresso: 'Completá dosis, rendimiento y tiempo.', ckEspressoOk: 'Shot: {dose} g → {out} g en {time} s (1:{ratio}).', ckPattern: 'Definí tu diseño de vertido libre.', ckPatternOk: 'Diseño: {p}.', ckIbrikOk: 'Cezve: {dose} g / {water} ml.',
      ckEquipMissing: 'Te faltan {n} de {total} equipos obligatorios.', ckEquipOk: 'Tenés los {total} equipos obligatorios. ✓', ckElecOver: 'Llevás {n} equipos eléctricos y el máximo es {max}.', ckElecOk: 'Eléctricos: {n} (máximo {max}).',
      ckWaterTds: 'TDS del agua {v} (rango {a}–{b}).', ckWaterHard: 'Dureza {v} (rango {a}–{b}).', ckWaterPh: 'pH {v} (rango {a}–{b}).', ckWaterTodo: 'Cargá los datos de tu agua.',
      ckScript: 'Descriptores: {n} de 6. Completá al menos 4.', ckScriptOk: '{n} descriptores listos. ✓', ckStory: 'Escribí tu historia / mensaje.',
      ckPracticeNone: 'Todavía no ensayaste con el reloj oficial.', ckPracticeDq: 'Tu último ensayo pasó el límite de descalificación.', ckPracticeOver: 'Tu mejor ensayo ({best} s) supera el tiempo ({limit} s).', ckPracticeFew: 'Llevás {n} ensayo(s): apuntá a 3 o más.', ckPracticeOk: '{n} ensayos, mejor tiempo {best} s. ✓',
      alarmChipLabel: 'Aviso:', alarmChipChange: 'cambiar', undo: 'Deshacer', shareManual: 'Copiá este texto:', alarmSumUntil: 'hasta que pause',
};
function tEs(key, vars) {
  let s = CMP_ES[key];
  if (s === undefined) s = (I18N.es && I18N.es.ui && I18N.es.ui[key]);
  if (s === undefined) return key;
  if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
const LEs = (obj) => (obj ? (obj.es || '') : '');
function fmtDateEs(iso) { try { return new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; } }
function alarmSummaryEs() { return prefs.alarmMode === 'untilStop' ? tEs('alarmSumUntil') : prefs.alarmSecs + ' s'; }

/* ===================== 1. DATOS ===================== */
const COMP_KEYS = { plans: 'baristaCompPlans', rules: 'baristaCompRules' };
const Comp = { plans: [], imported: [], planId: null, step: 0, rulesId: null, rulesTab: 'summary', textQuery: '', translating: false };

function loadComps() {
  Comp.plans = Store.read(COMP_KEYS.plans, []);
  Comp.imported = Store.read(COMP_KEYS.rules, []);
  if (!Array.isArray(Comp.plans)) Comp.plans = [];
  if (!Array.isArray(Comp.imported)) Comp.imported = [];
}
function persistCompPlans() { Store.write(COMP_KEYS.plans, Comp.plans); }
function persistCompRules() {
  if (!Store.write(COMP_KEYS.rules, Comp.imported)) {
    // sin espacio: se guarda sin el texto completo de los más viejos
    Comp.imported.forEach((r, i) => { if (i < Comp.imported.length - 1) r.sections = (r.sections || []).slice(0, 5); });
    Store.write(COMP_KEYS.rules, Comp.imported);
  }
}
const compUid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function currentPlan() { return Comp.plans.find(p => p.id === Comp.planId) || null; }

/* ===================== 2. FICHA NORMALIZADA ===================== */
const KIND_ICON = { brewers: '☕', barista: '🏆', latte: '🎨', tasters: '👅', ibrik: '🫖', spirits: '🥃', aeropress: '🧪', roasting: '🔥', general: '📜', other: '📄' };
const RECIPE_BY_KIND = { brewers: 'filter', aeropress: 'filter', barista: 'espresso', spirits: 'espresso', latte: 'latte', ibrik: 'ibrik', tasters: 'none', roasting: 'none', general: 'none', other: 'filter' };

function svcLabel(id) {
  const k = { compulsory: 'cmpSvcCompulsory', open: 'cmpSvcOpen', main: 'cmpSvcMain' }[id];
  return k ? tEs(k) : id;
}
function flagService(s, kind) {
  s.coffeeProvided = s.id === 'compulsory' || kind === 'latte' || kind === 'tasters';
  s.presentation = (kind === 'brewers' && s.id === 'open') || ((kind === 'barista' || kind === 'ibrik' || kind === 'spirits') && s.id !== 'spiritbar');
  return s;
}

function compRules(id) {
  if (!id) return null;
  const preset = COMPS.byId(id);
  if (preset && !preset.general) {
    return {
      id: preset.id, imported: false, kind: preset.kind, recipe: preset.recipe, level: preset.level, year: preset.year,
      name: LEs(preset.name), org: preset.org, url: preset.url, source: LEs(preset.source), summary: LEs(preset.summary),
      services: preset.services.map(s => flagService(Object.assign({}, s, {
        name: LEs(s.name), drinksText: LEs(s.drinksText), coffee: LEs(s.coffee), notes: (s.notes || []).map(L)
      }), preset.kind)),
      water: preset.water, electricalMax: preset.electricalMax, electricalNotice: LEs(preset.electricalNotice), roast: LEs(preset.roast),
      bring: preset.bring.map(L), optional: preset.optional.map(L), forbidden: preset.forbidden.map(L),
      scoring: preset.scoring.map(L), dq: preset.dq.map(L), tips: preset.tips.map(L),
      general: preset.generalRef ? COMPS.byId(preset.generalRef) : null, penaltiesText: [], musts: [], sections: []
    };
  }
  const imp = Comp.imported.find(r => r.id === id);
  if (!imp) return null;
  const kind = imp.kind || 'other';
  const sameKind = COMPS.LIST.find(c => c.kind === kind);
  const tr = imp.translated && imp.translated.lang === 'es' ? imp.translated : null;
  return {
    id: imp.id, imported: true, kind, recipe: RECIPE_BY_KIND[kind] || 'filter', level: 'import', year: null,
    name: imp.title || imp.fileName || tEs('cmpImportedName'), org: imp.fileName || '', url: null,
    source: tEs('cmpImportedSource', { file: imp.fileName || tEs('cmpPastedText') }), summary: '',
    services: (imp.services || []).map(s => flagService(Object.assign({}, s, { name: s.label || svcLabel(s.id), drinksText: '', coffee: '', notes: [] }), kind)),
    water: imp.water || null, electricalMax: imp.misc && imp.misc.electricalMax != null ? imp.misc.electricalMax : null, electricalNotice: '',
    roast: imp.misc && imp.misc.roastDays ? tEs('cmpRoastDetected', { v: imp.misc.roastDays }) : '',
    bring: (imp.lists && imp.lists.bring) || [], optional: (imp.lists && imp.lists.optional) || [], forbidden: (imp.lists && imp.lists.forbidden) || [],
    scoring: [], dq: (tr && tr.dq) || (imp.keys && imp.keys.dq) || [], tips: sameKind ? sameKind.tips.map(L) : [],
    penaltiesText: (tr && tr.penalties) || (imp.keys && imp.keys.penalties) || [], musts: (tr && tr.musts) || (imp.keys && imp.keys.musts) || [],
    sections: imp.sections || [], sectionsTr: tr ? tr.sections : null, lang: imp.lang, misc: imp.misc || {}, minAge: imp.misc && imp.misc.minAge,
    general: null
  };
}
function allRulesList() {
  return COMPS.LIST.map(c => ({ id: c.id, name: LEs(c.name), kind: c.kind, level: c.level, year: c.year, imported: false }))
    .concat(Comp.imported.map(r => ({ id: r.id, name: r.title || r.fileName, kind: r.kind || 'other', level: 'import', imported: true })));
}

/* ===================== 3. PANTALLA PRINCIPAL ===================== */
function goToComps() { loadComps(); renderComps(); showScreen('screen-comps'); }

function daysUntil(date) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  if (!m) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((new Date(+m[1], +m[2] - 1, +m[3]) - today) / 86400000);
}
function todayIso() {
  const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function levelBadge(level) {
  const key = { world: 'cmpLevelWorld', local: 'cmpLevelLocal', import: 'cmpLevelImport' }[level];
  return key ? `<span class="cmp-badge cmp-${level}">${esc(tEs(key))}</span>` : '';
}

function renderComps() {
  const box = document.getElementById('comps-body');
  if (!box) return;
  const plans = Comp.plans.slice().sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1);
  const planCards = plans.map(p => {
    const r = compRules(p.compId);
    const check = RULES.checkPlan(p, r, todayIso());
    const d = daysUntil(p.date);
    const when = d == null ? tEs('cmpNoDate') : d > 0 ? tEs('cmpDaysLeft', { d }) : d === 0 ? tEs('cmpToday') : tEs('cmpDaysAgo', { d: -d });
    return `<div class="cmp-plan">
      <div class="cmp-plan-head"><span class="cmp-ico" aria-hidden="true">${KIND_ICON[r ? r.kind : 'other']}</span>
        <div><div class="cmp-plan-name">${esc(r ? r.name : tEs('cmpMissingRules'))}</div>
        <div class="cmp-plan-sub">${esc(p.serviceId && r ? (r.services.find(s => s.id === p.serviceId) || {}).name || '' : '')}${p.place ? ' · ' + esc(p.place) : ''} · <strong>${esc(when)}</strong></div></div></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${check.progress}" aria-label="${esc(tEs('cmpProgress'))}"><div class="progress-fill" style="width:${check.progress}%"></div></div>
      <div class="cmp-plan-meta">${esc(tEs('cmpProgressPct', { p: check.progress }))}</div>
      <div class="btn-row">
        <button type="button" class="next-btn enabled small" onclick="openPlan('${p.id}')">${esc(tEs('cmpContinue'))}</button>
        <button type="button" class="go-free-btn small" onclick="startPractice('${p.id}')">⏱ ${esc(tEs('cmpPractice'))}</button>
        <button type="button" class="mini-btn ghost" onclick="deletePlan('${p.id}')" aria-label="${esc(tEs('cmpDeletePlan'))}">🗑</button>
      </div>
    </div>`;
  }).join('');
  const rulesCards = allRulesList().map(c => `
    <button type="button" class="cmp-rule" onclick="openCompRules('${c.id}')">
      <span class="cmp-ico" aria-hidden="true">${KIND_ICON[c.kind] || '📄'}</span>
      <span class="cmp-rule-txt"><b>${esc(c.name)}</b><span>${esc(tEs('cmpKind_' + (KIND_ICON[c.kind] ? c.kind : 'other')))}${c.year ? ' · ' + c.year : ''}</span></span>
      ${levelBadge(c.level)}
    </button>`).join('');
  box.innerHTML = `
    <p class="cmp-intro">${esc(tEs('cmpIntro'))}</p>
    <button type="button" class="next-btn enabled" onclick="newPlan()">＋ ${esc(tEs('cmpNewPlan'))}</button>
    ${plans.length ? `<div class="free-card-title light">${esc(tEs('cmpMyPlans'))}</div>${planCards}` : ''}
    <div class="free-card-title light">${esc(tEs('cmpRulesTitle'))}</div>
    <button type="button" class="go-free-btn" onclick="openCompImport()">📄 ${esc(tEs('cmpImportBtn'))}</button>
    <div class="cmp-rules">${rulesCards}</div>
    <p class="cmp-disclaimer">${esc(tEs('cmpDisclaimer'))}</p>`;
}

function deletePlan(id) {
  const idx = Comp.plans.findIndex(p => p.id === id);
  if (idx < 0) return;
  const removed = Comp.plans.splice(idx, 1)[0];
  persistCompPlans(); renderComps();
  toast(tEs('cmpPlanDeleted'), { action: { label: tEs('undo'), fn: () => { Comp.plans.splice(idx, 0, removed); persistCompPlans(); renderComps(); } } });
}
function deleteImportedRules(id) {
  const idx = Comp.imported.findIndex(r => r.id === id);
  if (idx < 0) return;
  const removed = Comp.imported.splice(idx, 1)[0];
  persistCompRules(); goToComps();
  toast(tEs('cmpRulesDeleted'), { action: { label: tEs('undo'), fn: () => { Comp.imported.splice(idx, 0, removed); persistCompRules(); renderComps(); } } });
}

/* ===================== 4. FICHA DEL REGLAMENTO ===================== */
function openCompRules(id) { Comp.rulesId = id; Comp.rulesTab = 'summary'; Comp.textQuery = ''; renderCompRules(); showScreen('screen-comp-rules'); }

const fmtMin = (m) => m == null ? '–' : (Number.isInteger(m) ? m + ' min' : String(m).replace('.', ',') + ' min');
function serviceFacts(s) {
  const facts = [];
  const add = (label, value, warn) => { if (value != null && value !== '') facts.push(`<div class="cmp-fact${warn ? ' warn' : ''}"><span>${esc(label)}</span><b>${esc(value)}</b></div>`); };
  if (s.tableSetMin) add(tEs('cmpTableSet'), fmtMin(s.tableSetMin));
  add(tEs('cmpSetup'), s.setupMin != null ? fmtMin(s.setupMin) : null);
  add(tEs('cmpCompTime'), s.compMin != null ? fmtMin(s.compMin) : null);
  if (s.cleanupMin) add(tEs('cmpCleanup'), fmtMin(s.cleanupMin));
  add(tEs('cmpDrinks'), s.drinks);
  add(tEs('cmpMinVol'), s.minVolMl ? s.minVolMl + ' ml' : null);
  add(tEs('cmpMaxTds'), s.maxTDS ? String(s.maxTDS).replace('.', ',') + ' %' : null);
  if (s.penalty && s.penalty.perSec) add(tEs('cmpPenalty'), tEs('cmpPenaltyVal', { p: String(s.penalty.perSec).replace('.', ','), max: s.penalty.max != null ? s.penalty.max : '–' }), true);
  if (s.setupDqMin) add(tEs('cmpDqSetup'), tEs('cmpDqAfter', { m: s.setupDqMin }), true);
  add(tEs('cmpDq'), s.dqAfterMin ? tEs('cmpDqAfter', { m: s.dqAfterMin }) : null, true);
  add(tEs('cmpMaxScore'), s.maxScore);
  return facts.join('');
}
const liList = (arr, cls) => arr && arr.length ? `<ul class="cmp-list ${cls || ''}">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="muted">${esc(tEs('cmpNothingDetected'))}</p>`;

function waterTable(w) {
  if (!w) return `<p class="muted">${esc(tEs('cmpNoWater'))}</p>`;
  const rows = [];
  const range = (r) => Array.isArray(r) ? r.map(v => String(v).replace('.', ',')).join(' – ') : String(r).replace('.', ',');
  if (w.tds) rows.push([tEs('cmpWaterTds'), range(w.tds) + ' mg/L']);
  if (w.hardness) rows.push([tEs('cmpWaterHard'), range(w.hardness) + ' mg/L']);
  if (w.alkalinity) rows.push([tEs('cmpWaterAlk'), '≈ ' + w.alkalinity + ' mg/L']);
  if (w.ph) rows.push(['pH', range(w.ph)]);
  if (w.sodium) rows.push([tEs('cmpWaterNa'), '≈ ' + w.sodium + ' mg/L']);
  if (w.temp) rows.push([tEs('cmpWaterTemp'), range(w.temp) + ' °C']);
  return `<table class="cmp-table"><tbody>${rows.map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>`;
}

function renderCompRules() {
  const r = compRules(Comp.rulesId);
  const box = document.getElementById('comp-rules-body');
  if (!box) return;
  if (!r) { box.innerHTML = `<p class="muted">${esc(tEs('cmpMissingRules'))}</p>`; return; }
  const tabs = [['summary', 'cmpTabSummary'], ['equip', 'cmpTabEquip'], ['rules', 'cmpTabRules']].concat(r.imported ? [['text', 'cmpTabText']] : []);
  let body = '';
  if (Comp.rulesTab === 'summary') {
    body = `
      ${r.summary ? `<p class="cmp-summary">${esc(r.summary)}</p>` : ''}
      ${r.imported ? `<div class="cmp-note">🔎 ${esc(tEs('cmpAutoNote'))} <button type="button" class="link-btn" onclick="openCompEdit()">${esc(tEs('cmpEditDetected'))}</button></div>` : ''}
      ${r.services.length ? r.services.map(s => `
        <div class="free-card cmp-svc">
          <div class="free-card-title">${esc(s.name)}</div>
          <div class="cmp-facts">${serviceFacts(s) || `<p class="muted">${esc(tEs('cmpNothingDetected'))}</p>`}</div>
          ${s.drinksText ? `<p class="cmp-p">🥤 ${esc(s.drinksText)}</p>` : ''}
          ${s.coffee ? `<p class="cmp-p">☕ ${esc(s.coffee)}</p>` : ''}
          ${s.notes && s.notes.length ? liList(s.notes) : ''}
          <button type="button" class="go-free-btn small" onclick="practiceFromRules('${r.id}','${s.id}')">⏱ ${esc(tEs('cmpPracticeThis'))}</button>
        </div>`).join('') : ''}
      ${r.roast ? `<div class="free-card"><div class="free-card-title">${esc(tEs('cmpCoffeeRules'))}</div><p class="cmp-p">${esc(r.roast)}</p></div>` : ''}
      ${r.minAge ? `<p class="cmp-p">${esc(tEs('cmpMinAge', { n: r.minAge }))}</p>` : ''}
      <div class="free-card"><div class="free-card-title">${esc(tEs('cmpWaterTitle'))}</div>${waterTable(r.water)}</div>
      ${r.tips && r.tips.length ? `<div class="free-card"><div class="free-card-title">💡 ${esc(tEs('cmpTips'))}</div>${liList(r.tips)}</div>` : ''}`;
  } else if (Comp.rulesTab === 'equip') {
    body = `
      <div class="free-card"><div class="free-card-title">✅ ${esc(tEs('cmpBring'))}</div>${liList(r.bring)}</div>
      <div class="free-card"><div class="free-card-title">➕ ${esc(tEs('cmpOptional'))}</div>${liList(r.optional)}
        ${r.electricalMax != null ? `<p class="cmp-p">⚡ ${esc(tEs('cmpElecMax', { n: r.electricalMax }))}${r.electricalNotice ? ' ' + esc(r.electricalNotice) : ''}</p>` : ''}</div>
      <div class="free-card cmp-forbidden"><div class="free-card-title">⛔ ${esc(tEs('cmpForbidden'))}</div>${liList(r.forbidden, 'bad')}</div>`;
  } else if (Comp.rulesTab === 'rules') {
    body = `
      ${r.scoring.length ? `<div class="free-card"><div class="free-card-title">📊 ${esc(tEs('cmpScoring'))}</div>${liList(r.scoring)}</div>` : ''}
      <div class="free-card cmp-forbidden"><div class="free-card-title">🚫 ${esc(tEs('cmpDqTitle'))}</div>${liList(r.dq, 'bad')}</div>
      ${r.penaltiesText.length ? `<div class="free-card"><div class="free-card-title">⏱ ${esc(tEs('cmpPenaltiesTitle'))}</div>${liList(r.penaltiesText)}</div>` : ''}
      ${r.musts.length ? `<div class="free-card"><div class="free-card-title">📌 ${esc(tEs('cmpMustsTitle'))}</div>${liList(r.musts)}</div>` : ''}
      ${r.general ? `<details class="free-card cmp-general"><summary class="free-card-title">🌍 ${esc(LEs(r.general.name))}</summary>${liList(r.general.points.map(L))}
        <a class="cmp-link" href="${esc(r.general.url)}" target="_blank" rel="noopener">${esc(tEs('cmpOfficialDocs'))} ↗</a></details>` : ''}
      ${r.imported && r.lang && r.lang !== 'es' ? translateBox(r) : ''}`;
  } else {
    body = renderRulesText(r);
  }
  box.innerHTML = `
    <div class="cmp-head"><span class="cmp-ico big" aria-hidden="true">${KIND_ICON[r.kind] || '📄'}</span>
      <div><h2 class="cmp-title">${esc(r.name)}</h2><div class="cmp-plan-sub">${esc(r.org || '')} ${levelBadge(r.level)}</div></div></div>
    <div class="seg cmp-tabs" role="tablist" aria-label="${esc(r.name)}">${tabs.map(([k, key]) => `<button type="button" class="seg-btn" role="tab" aria-selected="${Comp.rulesTab === k}" onclick="setRulesTab('${k}')">${esc(tEs(key))}</button>`).join('')}</div>
    ${body}
    <button type="button" class="next-btn enabled" onclick="newPlan('${r.id}')">🏁 ${esc(tEs('cmpPrepareThis'))}</button>
    <p class="cmp-source">${esc(r.source)} ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(tEs('cmpOfficialDoc'))} ↗</a>` : ''}</p>
    ${r.imported ? `<button type="button" class="link-btn danger" onclick="deleteImportedRules('${r.id}')">🗑 ${esc(tEs('cmpDeleteRules'))}</button>` : ''}`;
}
function setRulesTab(tab) { Comp.rulesTab = tab; renderCompRules(); const h = document.querySelector('#screen-comp-rules .cmp-tabs'); if (h) h.scrollIntoView({ block: 'nearest' }); }

function renderRulesText(r) {
  const q = (Comp.textQuery || '').trim().toLowerCase();
  const sections = r.sections.map((s, i) => {
    const trs = r.sectionsTr && r.sectionsTr[i];
    const title = trs ? trs.title : (RULES.glossTitle(s.title, r.lang) || s.title);
    return { title: title || tEs('cmpSection', { n: i + 1 }), text: trs ? trs.text : s.text, orig: s.text };
  });
  const hits = q ? sections.filter(s => (s.title + ' ' + s.text + ' ' + s.orig).toLowerCase().includes(q)) : sections;
  const mark = (txt) => {
    const safe = esc(txt);
    if (!q) return safe;
    const rx = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return safe.replace(rx, '<mark>$1</mark>');
  };
  return `
    ${r.lang && r.lang !== 'es' ? translateBox(r) : ''}
    <label class="field"><span>${esc(tEs('cmpSearchText'))}</span>
      <input type="search" class="search-input" value="${esc(Comp.textQuery)}" oninput="Comp.textQuery=this.value; renderCompRulesTextOnly()" placeholder="${esc(tEs('cmpSearchPh'))}"></label>
    <div id="cmp-text-results">${renderTextResults(hits, mark, q)}</div>`;
}
function renderTextResults(hits, mark, q) {
  if (!hits.length) return `<p class="muted">${esc(tEs('cmpNoResults'))}</p>`;
  return `<p class="muted">${esc(tEs('cmpSectionsCount', { n: hits.length }))}</p>` + hits.map(s => `
    <details class="cmp-section"${q ? ' open' : ''}><summary>${mark(s.title)}</summary><div class="cmp-section-text">${mark(s.text).replace(/\n/g, '<br>')}</div></details>`).join('');
}
function renderCompRulesTextOnly() {
  const r = compRules(Comp.rulesId);
  const out = document.getElementById('cmp-text-results');
  if (!r || !out) return;
  const html = renderRulesText(r);
  const tmp = document.createElement('div'); tmp.innerHTML = html;
  const fresh = tmp.querySelector('#cmp-text-results');
  if (fresh) out.innerHTML = fresh.innerHTML;
}

/* ---------- Corregir lo detectado ---------- */
function openCompEdit() {
  const imp = Comp.imported.find(r => r.id === Comp.rulesId);
  if (!imp) return;
  const svcRows = (imp.services || []).map((s, i) => `
    <fieldset class="field cmp-edit-svc"><legend>${esc(s.label || svcLabel(s.id))}</legend>
      <label class="field"><span>${esc(tEs('cmpSvcName'))}</span><input type="text" data-svc="${i}" data-k="label" value="${esc(s.label || svcLabel(s.id))}" maxlength="60"></label>
      <div class="field-row">
        <label class="field"><span>${esc(tEs('cmpSetup'))} (min)</span><input type="number" inputmode="decimal" step="0.5" min="0" data-svc="${i}" data-k="setupMin" value="${s.setupMin ?? ''}"></label>
        <label class="field"><span>${esc(tEs('cmpCompTime'))} (min)</span><input type="number" inputmode="decimal" step="0.5" min="0" data-svc="${i}" data-k="compMin" value="${s.compMin ?? ''}"></label>
      </div>
      <div class="field-row">
        <label class="field"><span>${esc(tEs('cmpDrinks'))}</span><input type="number" inputmode="numeric" min="0" data-svc="${i}" data-k="drinks" value="${s.drinks ?? ''}"></label>
        <label class="field"><span>${esc(tEs('cmpMinVol'))} (ml)</span><input type="number" inputmode="numeric" min="0" data-svc="${i}" data-k="minVolMl" value="${s.minVolMl ?? ''}"></label>
      </div>
      <div class="field-row">
        <label class="field"><span>${esc(tEs('cmpMaxTds'))} (%)</span><input type="number" inputmode="decimal" step="0.01" min="0" data-svc="${i}" data-k="maxTDS" value="${s.maxTDS ?? ''}"></label>
        <label class="field"><span>${esc(tEs('cmpDq'))} (min)</span><input type="number" inputmode="decimal" step="0.5" min="0" data-svc="${i}" data-k="dqAfterMin" value="${s.dqAfterMin ?? ''}"></label>
      </div>
    </fieldset>`).join('');
  const listArea = (k, label) => `<label class="field"><span>${esc(label)} · ${esc(tEs('cmpOnePerLine'))}</span><textarea rows="4" data-list="${k}">${esc(((imp.lists || {})[k] || []).join('\n'))}</textarea></label>`;
  document.getElementById('comp-edit-body').innerHTML = `
    <form class="form-grid" onsubmit="saveCompEdit(event)">
      <label class="field"><span>${esc(tEs('cmpRulesName'))}</span><input type="text" id="ce-title" value="${esc(imp.title || '')}" maxlength="120"></label>
      <label class="field"><span>${esc(tEs('cmpKindLabel'))}</span><select id="ce-kind">${Object.keys(KIND_ICON).map(k => `<option value="${k}"${imp.kind === k ? ' selected' : ''}>${esc(tEs('cmpKind_' + k))}</option>`).join('')}</select></label>
      ${svcRows}
      <button type="button" class="link-btn" onclick="addEditService()">＋ ${esc(tEs('cmpAddService'))}</button>
      ${listArea('bring', tEs('cmpBring'))}${listArea('optional', tEs('cmpOptional'))}${listArea('forbidden', tEs('cmpForbidden'))}
      <label class="field"><span>${esc(tEs('cmpElecMaxLabel'))}</span><input type="number" min="0" max="10" id="ce-elec" value="${imp.misc && imp.misc.electricalMax != null ? imp.misc.electricalMax : ''}"></label>
      <button type="submit" class="next-btn enabled">${esc(tEs('cmpSave'))}</button>
    </form>`;
  openSheet('sheet-comp-edit');
}
function addEditService() {
  const imp = Comp.imported.find(r => r.id === Comp.rulesId);
  if (!imp) return;
  imp.services = imp.services || [];
  imp.services.push({ id: 'svc' + (imp.services.length + 1), label: tEs('cmpSvcMain') + ' ' + (imp.services.length + 1) });
  persistCompRules(); openCompEdit();
}
function saveCompEdit(ev) {
  ev.preventDefault();
  const imp = Comp.imported.find(r => r.id === Comp.rulesId);
  if (!imp) return;
  const body = document.getElementById('comp-edit-body');
  imp.title = (document.getElementById('ce-title').value || '').trim().slice(0, 120) || imp.title;
  imp.kind = document.getElementById('ce-kind').value;
  body.querySelectorAll('[data-svc]').forEach(inp => {
    const s = imp.services[+inp.dataset.svc]; if (!s) return;
    const k = inp.dataset.k;
    if (k === 'label') s.label = inp.value.trim().slice(0, 60);
    else { const v = parseFloat(String(inp.value).replace(',', '.')); s[k] = isFinite(v) ? v : null; }
  });
  imp.lists = imp.lists || {};
  body.querySelectorAll('[data-list]').forEach(ta => { imp.lists[ta.dataset.list] = ta.value.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 40); });
  imp.misc = imp.misc || {};
  const e = parseInt(document.getElementById('ce-elec').value, 10); imp.misc.electricalMax = isFinite(e) ? e : null;
  imp.edited = true;
  persistCompRules();
  closeSheet('sheet-comp-edit');
  renderCompRules();
  toast(tEs('cmpSaved'));
}

/* ---------- Traducción en el dispositivo (Translator API de Chrome) ---------- */
function translateBox(r) {
  const supported = 'Translator' in self;
  const langName = tEs('cmpLang_' + (r.lang || 'en'));
  if (r.sectionsTr) return `<div class="cmp-note">🌐 ${esc(tEs('cmpTranslatedNote', { lang: langName }))} <button type="button" class="link-btn" onclick="clearTranslation()">${esc(tEs('cmpShowOriginal'))}</button></div>`;
  return `<div class="cmp-note">🌐 ${esc(tEs('cmpForeignNote', { lang: langName }))}
    ${supported ? `<button type="button" class="go-free-btn small" onclick="translateRules()" ${Comp.translating ? 'disabled' : ''}>${esc(Comp.translating ? tEs('cmpTranslating') : tEs('cmpTranslateBtn'))}</button>`
      : `<span class="muted">${esc(tEs('cmpNoTranslator'))}</span>`}</div>`;
}
async function translateRules() {
  const imp = Comp.imported.find(r => r.id === Comp.rulesId);
  if (!imp || Comp.translating) return;
  const target = 'es';   // siempre al español
  const opts = { sourceLanguage: imp.lang || 'en', targetLanguage: target };
  try {
    const avail = await Translator.availability(opts);
    if (avail === 'unavailable') { toast(tEs('cmpNoTranslator')); return; }
    Comp.translating = true; renderCompRules();
    const tr = await Translator.create(opts);
    const go = async (s) => (s ? await tr.translate(String(s).slice(0, 4000)) : s);
    const out = { lang: target, sections: [], dq: [], penalties: [], musts: [] };
    for (const s of imp.sections || []) {
      out.sections.push({ title: await go(s.title), text: await go(s.text) });
      const status = document.querySelector('#screen-comp-rules .cmp-note .go-free-btn');
      if (status) status.textContent = tEs('cmpTranslatingN', { n: out.sections.length, total: imp.sections.length });
    }
    for (const k of ['dq', 'penalties', 'musts']) for (const s of ((imp.keys || {})[k] || [])) out[k].push(await go(s));
    imp.translated = out;
    persistCompRules();
    toast(tEs('cmpTranslatedToast'));
  } catch (e) {
    toast(tEs('cmpTranslateFail'));
  } finally {
    Comp.translating = false;
    renderCompRules();
  }
}
function clearTranslation() {
  const imp = Comp.imported.find(r => r.id === Comp.rulesId);
  if (!imp) return;
  imp.translated = null; persistCompRules(); renderCompRules();
}

/* ===================== 5. ARMADO PASO A PASO ===================== */
const PLAN_STEPS = ['comp', 'coffee', 'recipe', 'equip', 'water', 'script', 'practice', 'review'];

function newPlan(compId) {
  loadComps();
  const id = compUid('plan-');
  const plan = { id, compId: compId || COMPS.LIST[0].id, serviceId: null, date: '', place: '', notes: '', coffee: {}, recipe: {}, equipment: [], water: { source: 'provided' }, script: {}, practices: [], createdAt: new Date().toISOString() };
  const r = compRules(plan.compId);
  plan.serviceId = r && r.services[0] ? r.services[0].id : null;
  plan.equipment = buildEquipment(r, []);
  Comp.plans.push(plan);
  persistCompPlans();
  Comp.planId = id; Comp.step = 0;
  renderPlan(); showScreen('screen-comp-plan');
}
function openPlan(id) { Comp.planId = id; Comp.step = 0; renderPlan(); showScreen('screen-comp-plan'); }

// Lista de equipos a partir del reglamento: "traer" = obligatorio; "opcional" = elegible.
// Conserva lo que el usuario ya tildó o agregó.
function buildEquipment(r, prev) {
  const old = new Map((prev || []).map(e => [e.label, e]));
  const isElec = (s) => /el[eé]ctric|pava|hervidor|kettle|chaleira|placa|balanza el|molino el|grinder/i.test(s) && !/manual/i.test(s);
  const items = [];
  (r ? r.bring : []).forEach(label => items.push(Object.assign({ label, required: true, checked: false, electric: false, custom: false }, old.get(label) || {}, { required: true })));
  (r ? r.optional : []).forEach(label => items.push(Object.assign({ label, required: false, checked: false, electric: isElec(label), custom: false }, old.get(label) || {}, { required: false })));
  (prev || []).filter(e => e.custom).forEach(e => items.push(e));
  return items;
}

function planField(path, value) {
  const p = currentPlan(); if (!p) return;
  const keys = path.split('.');
  let o = p;
  for (let i = 0; i < keys.length - 1; i++) { o[keys[i]] = o[keys[i]] || {}; o = o[keys[i]]; }
  o[keys[keys.length - 1]] = value;
  if (path === 'compId') {
    const r = compRules(value);
    p.serviceId = r && r.services[0] ? r.services[0].id : null;
    p.equipment = buildEquipment(r, p.equipment);
  }
  persistCompPlans();
  if (path === 'compId' || path === 'serviceId' || path === 'water.source') renderPlan();
  else updatePlanLive();
}
function setPlanStep(i) { Comp.step = Math.max(0, Math.min(PLAN_STEPS.length - 1, i)); renderPlan(); const s = document.getElementById('screen-comp-plan'); if (s) s.scrollIntoView({ block: 'start' }); }

function stepRelevant(step, r, svc) {
  if (!r) return step === 'comp';
  if (step === 'recipe') return r.recipe !== 'none';
  if (step === 'water') return !!r.water;
  return true;
}

const inp = (path, value, attrs) => `<input ${attrs || 'type="text"'} value="${esc(value == null ? '' : value)}" oninput="planField('${path}', this.value)" onchange="planField('${path}', this.value)">`;
const fieldHtml = (label, inner, hint) => `<label class="field"><span>${esc(label)}</span>${inner}${hint ? `<small class="cmp-hint">${esc(hint)}</small>` : ''}</label>`;

function renderPlan() {
  const p = currentPlan();
  const box = document.getElementById('comp-plan-body');
  if (!p || !box) return;
  const r = compRules(p.compId);
  const svc = r ? (r.services.find(s => s.id === p.serviceId) || r.services[0]) : null;
  const check = RULES.checkPlan(p, r, todayIso());
  const step = PLAN_STEPS[Comp.step];
  const nav = PLAN_STEPS.map((k, i) => {
    const rel = stepRelevant(k, r, svc);
    return `<button type="button" class="cmp-step${i === Comp.step ? ' on' : ''}${rel ? '' : ' off'}" onclick="setPlanStep(${i})" aria-current="${i === Comp.step ? 'step' : 'false'}">${i + 1}. ${esc(tEs('cmpStep_' + k))}</button>`;
  }).join('');
  box.innerHTML = `
    <div class="cmp-steps" role="navigation" aria-label="${esc(tEs('cmpStepsAria'))}">${nav}</div>
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${check.progress}" aria-label="${esc(tEs('cmpProgress'))}"><div class="progress-fill" id="cmp-plan-progress" style="width:${check.progress}%"></div></div>
    <div class="free-card cmp-step-card">
      <div class="free-card-title">${Comp.step + 1}. ${esc(tEs('cmpStep_' + step))}</div>
      ${stepRelevant(step, r, svc) ? renderStep(step, p, r, svc) : `<p class="muted">${esc(tEs('cmpStepNotNeeded'))}</p>`}
      <div id="cmp-live" class="cmp-live" aria-live="polite">${liveChecks(step, check)}</div>
    </div>
    <div class="btn-row">
      ${Comp.step > 0 ? `<button type="button" class="go-free-btn small" onclick="setPlanStep(${Comp.step - 1})">← ${esc(tEs('cmpPrev'))}</button>` : ''}
      ${Comp.step < PLAN_STEPS.length - 1 ? `<button type="button" class="next-btn enabled small" onclick="setPlanStep(${Comp.step + 1})">${esc(tEs('cmpNext'))} →</button>` : ''}
    </div>`;
}
const STEP_CHECKS = { comp: ['date'], coffee: ['coffee', 'rest'], recipe: ['recipe', 'vol', 'tds', 'ey', 'pattern'], equip: ['equip', 'elec'], water: ['water', 'water-tds', 'water-hardness', 'water-ph'], script: ['script', 'story'], practice: ['practice'], review: null };
const STATUS_ICON = { ok: '✅', warn: '⚠️', bad: '❌', todo: '⬜', info: 'ℹ️' };
function liveChecks(step, check) {
  const ids = STEP_CHECKS[step];
  if (ids === null) return '';
  const items = check.items.filter(i => ids.includes(i.id));
  return items.map(i => `<div class="cmp-check ${i.status}"><span aria-hidden="true">${STATUS_ICON[i.status]}</span> ${esc(tEs(i.key, i.vars))}</div>`).join('');
}
function updatePlanLive() {
  const p = currentPlan(); if (!p) return;
  const r = compRules(p.compId);
  const check = RULES.checkPlan(p, r, todayIso());
  const live = document.getElementById('cmp-live');
  if (live) live.innerHTML = liveChecks(PLAN_STEPS[Comp.step], check);
  const bar = document.getElementById('cmp-plan-progress');
  if (bar) { bar.style.width = check.progress + '%'; bar.parentElement.setAttribute('aria-valuenow', check.progress); }
  const ratio = document.getElementById('cmp-ratio');
  if (ratio) ratio.textContent = recipeRatioText(p, r);
  const elec = document.getElementById('cmp-elec-count');
  if (elec) elec.textContent = elecCountText(p, r);
}

function recipeRatioText(p, r) {
  const rc = p.recipe || {};
  const n = (v) => parseFloat(String(v || '').replace(',', '.'));
  if (r && r.recipe === 'filter' && n(rc.dose) && n(rc.water)) return tEs('cmpRatioIs', { r: '1:' + (Math.round(n(rc.water) / n(rc.dose) * 10) / 10) });
  if (r && (r.recipe === 'espresso' || r.recipe === 'latte') && n(rc.dose) && n(rc.yieldG)) return tEs('cmpRatioIs', { r: '1:' + (Math.round(n(rc.yieldG) / n(rc.dose) * 10) / 10) });
  return '';
}
function elecCountText(p, r) {
  const n = (p.equipment || []).filter(e => e.electric && e.checked).length;
  return tEs('cmpElecCount', { n, max: r && r.electricalMax != null ? r.electricalMax : '–' });
}

function renderStep(step, p, r, svc) {
  const c = p.coffee || {}, rc = p.recipe || {}, w = p.water || {}, sc = p.script || {};
  if (step === 'comp') {
    const opts = allRulesList().map(x => `<option value="${x.id}"${x.id === p.compId ? ' selected' : ''}>${esc(x.name)}${x.imported ? ' · ' + esc(tEs('cmpLevelImport')) : ''}</option>`).join('');
    const svcs = r ? r.services.map(s => `<option value="${s.id}"${s.id === p.serviceId ? ' selected' : ''}>${esc(s.name)}</option>`).join('') : '';
    return `<div class="form-grid">
      ${fieldHtml(tEs('cmpWhichComp'), `<select onchange="planField('compId', this.value)">${opts}</select>`)}
      ${r && r.services.length > 1 ? fieldHtml(tEs('cmpWhichService'), `<select onchange="planField('serviceId', this.value)">${svcs}</select>`, tEs('cmpServiceHint')) : ''}
      ${svc ? `<div class="cmp-facts">${serviceFacts(svc)}</div>` : ''}
      <div class="field-row">
        ${fieldHtml(tEs('cmpDate'), inp('date', p.date, 'type="date"'))}
        ${fieldHtml(tEs('cmpPlace'), inp('place', p.place, 'type="text" maxlength="60" placeholder="' + esc(tEs('cmpPlacePh')) + '"'))}
      </div>
      <button type="button" class="link-btn" onclick="openCompRules('${p.compId}')">📖 ${esc(tEs('cmpSeeRules'))}</button>
    </div>`;
  }
  if (step === 'coffee') {
    const proc = ['washed', 'natural', 'honey', 'anaerobic', 'other'].map(k => `<option value="${k}"${c.process === k ? ' selected' : ''}>${esc(tEs('cmpProc_' + k))}</option>`).join('');
    return `${svc && svc.coffeeProvided ? `<div class="cmp-note">ℹ️ ${esc(tEs('cmpCoffeeProvidedNote'))}</div>` : ''}
      <div class="form-grid">
      ${fieldHtml(tEs('cmpCoffeeName'), inp('coffee.name', c.name, 'type="text" maxlength="80" placeholder="' + esc(tEs('cmpCoffeeNamePh')) + '"'))}
      <div class="field-row">${fieldHtml(tEs('cmpOrigin'), inp('coffee.origin', c.origin, 'type="text" maxlength="60"'))}${fieldHtml(tEs('cmpProducer'), inp('coffee.producer', c.producer, 'type="text" maxlength="60"'))}</div>
      <div class="field-row">${fieldHtml(tEs('cmpVariety'), inp('coffee.variety', c.variety, 'type="text" maxlength="60"'))}
        ${fieldHtml(tEs('cmpProcess'), `<select onchange="planField('coffee.process', this.value)"><option value="">–</option>${proc}</select>`)}</div>
      <div class="field-row">${fieldHtml(tEs('cmpRoaster'), inp('coffee.roaster', c.roaster, 'type="text" maxlength="60"'))}${fieldHtml(tEs('cmpRoastDate'), inp('coffee.roastDate', c.roastDate, 'type="date"'), tEs('cmpRoastHint'))}</div>
      ${r && r.roast ? `<p class="cmp-p">☕ ${esc(r.roast)}</p>` : ''}
    </div>`;
  }
  if (step === 'recipe') {
    if (r.recipe === 'filter') {
      const devices = ['V60', 'Chemex', 'Kalita Wave', 'Origami', 'AeroPress', 'Clever', 'Orea', 'April', tEs('cmpOther')];
      return `<div class="form-grid">
        ${fieldHtml(tEs('cmpDevice'), `<input type="text" list="cmp-devices" maxlength="40" value="${esc(rc.device || '')}" oninput="planField('recipe.device', this.value)"><datalist id="cmp-devices">${devices.map(d => `<option value="${esc(d)}">`).join('')}</datalist>`)}
        <div class="field-row">${fieldHtml(tEs('cmpDose') + ' (g)', inp('recipe.dose', rc.dose, 'type="number" inputmode="decimal" step="0.1" min="0"'))}${fieldHtml(tEs('cmpWater') + ' (g)', inp('recipe.water', rc.water, 'type="number" inputmode="decimal" step="1" min="0"'))}</div>
        <p class="lf-ratio" id="cmp-ratio">${esc(recipeRatioText(p, r))}</p>
        <div class="field-row">${fieldHtml(tEs('cmpTemp') + ' (°C)', inp('recipe.temp', rc.temp, 'type="number" inputmode="decimal" step="0.5" min="70" max="100"'))}${fieldHtml(tEs('cmpGrind'), inp('recipe.grind', rc.grind, 'type="text" maxlength="40" placeholder="' + esc(tEs('cmpGrindPh')) + '"'))}</div>
        ${fieldHtml(tEs('cmpPours'), `<textarea rows="3" maxlength="400" oninput="planField('recipe.pours', this.value)" placeholder="${esc(tEs('cmpPoursPh'))}">${esc(rc.pours || '')}</textarea>`)}
        <div class="field-row">${fieldHtml(tEs('cmpCups'), inp('recipe.cups', rc.cups, 'type="number" inputmode="numeric" min="1" max="6"'), tEs('cmpCupsHint'))}${fieldHtml(tEs('cmpYield') + ' (ml)', inp('recipe.yieldMl', rc.yieldMl, 'type="number" inputmode="numeric" min="0"'), svc && svc.minVolMl ? tEs('cmpYieldHint', { min: svc.minVolMl }) : '')}</div>
        <div class="field-row">${fieldHtml('TDS (%)', inp('recipe.tds', rc.tds, 'type="number" inputmode="decimal" step="0.01" min="0" max="5"'), svc && svc.maxTDS ? tEs('cmpTdsHint', { max: svc.maxTDS }) : '')}${fieldHtml(tEs('cmpTotalTime'), inp('recipe.time', rc.time, 'type="text" maxlength="8" placeholder="3:00"'))}</div>
      </div>`;
    }
    if (r.recipe === 'espresso' || r.recipe === 'latte') {
      return `<div class="form-grid">
        <div class="field-row">${fieldHtml(tEs('cmpDose') + ' (g)', inp('recipe.dose', rc.dose, 'type="number" inputmode="decimal" step="0.1" min="0"'))}${fieldHtml(tEs('cmpYieldG') + ' (g)', inp('recipe.yieldG', rc.yieldG, 'type="number" inputmode="decimal" step="0.1" min="0"'))}</div>
        <p class="lf-ratio" id="cmp-ratio">${esc(recipeRatioText(p, r))}</p>
        <div class="field-row">${fieldHtml(tEs('cmpShotTime') + ' (s)', inp('recipe.time', rc.time, 'type="number" inputmode="numeric" min="0" max="90"'))}${fieldHtml(tEs('cmpTemp') + ' (°C)', inp('recipe.temp', rc.temp, 'type="number" inputmode="decimal" step="0.5" min="85" max="97"'))}</div>
        ${fieldHtml(tEs('cmpMilk'), inp('recipe.milk', rc.milk, 'type="text" maxlength="60" placeholder="' + esc(tEs('cmpMilkPh')) + '"'))}
        ${r.recipe === 'latte' ? `<div class="field-row">${fieldHtml(tEs('cmpPatternFree'), inp('recipe.patternFree', rc.patternFree, 'type="text" maxlength="60"'))}${fieldHtml(tEs('cmpPatternDesign'), inp('recipe.patternDesign', rc.patternDesign, 'type="text" maxlength="60"'))}</div>` :
          fieldHtml(tEs('cmpSignature'), `<textarea rows="3" maxlength="500" oninput="planField('recipe.signature', this.value)" placeholder="${esc(tEs('cmpSignaturePh'))}">${esc(rc.signature || '')}</textarea>`)}
      </div>`;
    }
    if (r.recipe === 'ibrik') {
      return `<div class="form-grid">
        <div class="field-row">${fieldHtml(tEs('cmpDose') + ' (g)', inp('recipe.dose', rc.dose, 'type="number" inputmode="decimal" step="0.1" min="0"'))}${fieldHtml(tEs('cmpWater') + ' (ml)', inp('recipe.water', rc.water, 'type="number" inputmode="numeric" min="0"'))}</div>
        <div class="field-row">${fieldHtml(tEs('cmpGrind'), inp('recipe.grind', rc.grind, 'type="text" maxlength="40"'))}${fieldHtml(tEs('cmpHeat'), inp('recipe.heat', rc.heat, 'type="text" maxlength="40" placeholder="' + esc(tEs('cmpHeatPh')) + '"'))}</div>
        ${fieldHtml(tEs('cmpSignature'), `<textarea rows="3" maxlength="500" oninput="planField('recipe.signature', this.value)">${esc(rc.signature || '')}</textarea>`)}
      </div>`;
    }
    return '';
  }
  if (step === 'equip') {
    const eq = p.equipment || [];
    const row = (e, i) => `<li class="cmp-eq${e.checked ? ' on' : ''}">
      <label><input type="checkbox" ${e.checked ? 'checked' : ''} onchange="toggleEquip(${i}, this.checked)"> <span>${esc(e.label)}</span></label>
      <span class="cmp-eq-tags">${e.required ? `<span class="cmp-tag req">${esc(tEs('cmpRequired'))}</span>` : ''}
        <button type="button" class="cmp-tag elec${e.electric ? ' on' : ''}" onclick="toggleEquipElec(${i})" aria-pressed="${!!e.electric}" title="${esc(tEs('cmpIsElectric'))}">⚡</button>
        ${e.custom ? `<button type="button" class="cmp-tag del" onclick="removeEquip(${i})" aria-label="${esc(tEs('cmpRemove'))}">✕</button>` : ''}</span></li>`;
    return `<p class="muted">${esc(tEs('cmpEquipIntro'))}</p>
      <ul class="cmp-eq-list">${eq.map(row).join('')}</ul>
      <form class="field-row" onsubmit="addEquip(event)"><label class="field"><span>${esc(tEs('cmpAddItem'))}</span><input type="text" id="cmp-new-item" maxlength="80" placeholder="${esc(tEs('cmpAddItemPh'))}"></label><button type="submit" class="mini-btn" style="align-self:flex-end;">＋</button></form>
      <p class="cmp-p" id="cmp-elec-count">${esc(elecCountText(p, r))}</p>
      ${r.forbidden.length ? `<div class="cmp-forbidden-box"><b>⛔ ${esc(tEs('cmpForbidden'))}</b>${liList(r.forbidden, 'bad')}</div>` : ''}`;
  }
  if (step === 'water') {
    const own = w.source === 'own';
    return `<div class="seg" role="group" aria-label="${esc(tEs('cmpStep_water'))}">
        <button type="button" class="seg-btn" aria-pressed="${!own}" onclick="planField('water.source','provided')">${esc(tEs('cmpWaterProvided'))}</button>
        <button type="button" class="seg-btn" aria-pressed="${own}" onclick="planField('water.source','own')">${esc(tEs('cmpWaterOwn'))}</button></div>
      ${waterTable(r.water)}
      ${own ? `<div class="form-grid" style="margin-top:12px;">
        ${fieldHtml(tEs('cmpWaterBrand'), inp('water.brand', w.brand, 'type="text" maxlength="60"'))}
        <div class="field-row">${fieldHtml(tEs('cmpWaterTds') + ' (mg/L)', inp('water.tds', w.tds, 'type="number" inputmode="numeric" min="0"'))}${fieldHtml(tEs('cmpWaterHard') + ' (mg/L)', inp('water.hardness', w.hardness, 'type="number" inputmode="numeric" min="0"'))}</div>
        <div class="field-row">${fieldHtml(tEs('cmpWaterAlk') + ' (mg/L)', inp('water.alkalinity', w.alkalinity, 'type="number" inputmode="numeric" min="0"'))}${fieldHtml('pH', inp('water.ph', w.ph, 'type="number" inputmode="decimal" step="0.1" min="0" max="14"'))}</div>
        <p class="cmp-p">${esc(tEs('cmpOwnWaterNote'))}</p></div>` : `<p class="cmp-p">${esc(tEs('cmpProvidedWaterNote'))}</p>`}`;
  }
  if (step === 'script') {
    if (!svc || !svc.presentation) {
      return `<p class="muted">${esc(tEs('cmpNoPresentation'))}</p>${fieldHtml(tEs('cmpRoutineNotes'), `<textarea rows="5" maxlength="1500" oninput="planField('script.routine', this.value)" placeholder="${esc(tEs('cmpRoutinePh'))}">${esc(sc.routine || '')}</textarea>`)}`;
    }
    const d = ['aroma', 'flavor', 'aftertaste', 'acidity', 'sweetness', 'body'];
    return `<p class="muted">${esc(tEs('cmpScriptIntro'))}</p><div class="form-grid">
      ${d.map(k => fieldHtml(tEs('cmpDesc_' + k), inp('script.' + k, sc[k], 'type="text" maxlength="120" placeholder="' + esc(tEs('cmpDescPh_' + k)) + '"'))).join('')}
      ${fieldHtml(tEs('cmpStory'), `<textarea rows="5" maxlength="2000" oninput="planField('script.story', this.value)" placeholder="${esc(tEs('cmpStoryPh'))}">${esc(sc.story || '')}</textarea>`)}
      ${fieldHtml(tEs('cmpServeInstr'), inp('script.serve', sc.serve, 'type="text" maxlength="200" placeholder="' + esc(tEs('cmpServeInstrPh')) + '"'))}
      <button type="button" class="link-btn" onclick="openWheel('comp')">🎡 ${esc(tEs('cmpUseWheel'))}</button>
    </div>`;
  }
  if (step === 'practice') {
    const runs = (p.practices || []).slice().reverse();
    return `<p class="muted">${esc(tEs('cmpPracticeIntro'))}</p>
      <button type="button" class="next-btn enabled" onclick="startPractice('${p.id}')">⏱ ${esc(tEs('cmpStartPractice'))}</button>
      ${runs.length ? `<ul class="cmp-runs">${runs.map(x => `<li><b>${esc(fmtDateEs(x.date))}</b> · ${esc(x.serviceName || '')} · ${esc(tEs('cmpRunComp'))} ${BL.fmtClock(x.compSec)}${x.points ? ` · <span class="bad">−${String(x.points).replace('.', ',')} ${esc(tEs('cmpPts'))}</span>` : ''}${x.dq ? ` · <span class="bad">${esc(tEs('cmpRunDq'))}</span>` : ''}${x.note ? `<br><span class="muted">${esc(x.note)}</span>` : ''}</li>`).join('')}</ul>` : ''}`;
  }
  if (step === 'review') {
    const check = RULES.checkPlan(p, r, todayIso());
    const order = { bad: 0, todo: 1, warn: 2, info: 3, ok: 4 };
    const items = check.items.slice().sort((a, b) => order[a.status] - order[b.status]);
    return `<p class="cmp-big">${esc(tEs('cmpReadyPct', { p: check.progress }))}</p>
      ${items.map(i => `<div class="cmp-check ${i.status}"><span aria-hidden="true">${STATUS_ICON[i.status]}</span> ${esc(tEs(i.key, i.vars))}</div>`).join('')}
      ${fieldHtml(tEs('cmpNotes'), `<textarea rows="3" maxlength="1500" oninput="planField('notes', this.value)">${esc(p.notes || '')}</textarea>`)}
      <div class="btn-row"><button type="button" class="go-free-btn small" onclick="copyPlanSummary()">📋 ${esc(tEs('cmpCopySummary'))}</button>
        <button type="button" class="go-free-btn small" onclick="sharePlanSummary()">↗ ${esc(tEs('cmpShareSummary'))}</button></div>`;
  }
  return '';
}

function toggleEquip(i, v) { const p = currentPlan(); if (!p || !p.equipment[i]) return; p.equipment[i].checked = v; persistCompPlans(); const li = document.querySelectorAll('.cmp-eq')[i]; if (li) li.classList.toggle('on', v); updatePlanLive(); }
function toggleEquipElec(i) { const p = currentPlan(); if (!p || !p.equipment[i]) return; p.equipment[i].electric = !p.equipment[i].electric; persistCompPlans(); renderPlan(); }
function removeEquip(i) { const p = currentPlan(); if (!p) return; p.equipment.splice(i, 1); persistCompPlans(); renderPlan(); }
function addEquip(ev) {
  ev.preventDefault();
  const p = currentPlan(); const input = document.getElementById('cmp-new-item');
  const label = (input.value || '').trim().slice(0, 80);
  if (!p || !label) return;
  p.equipment.push({ label, required: false, checked: true, electric: /el[eé]ctric|pava|hervidor|kettle|placa/i.test(label), custom: true });
  persistCompPlans(); renderPlan();
  const again = document.getElementById('cmp-new-item'); if (again) again.focus();
}

function planSummaryText() {
  const p = currentPlan(); if (!p) return '';
  const r = compRules(p.compId);
  const svc = r ? (r.services.find(s => s.id === p.serviceId) || r.services[0]) : null;
  const check = RULES.checkPlan(p, r, todayIso());
  const c = p.coffee || {}, rc = p.recipe || {}, sc = p.script || {};
  const lines = [
    '🏆 ' + (r ? r.name : '') + (svc ? ' — ' + svc.name : ''),
    p.date ? '📅 ' + p.date + (p.place ? ' · ' + p.place : '') : '',
    svc ? '⏱ ' + [svc.setupMin != null ? tEs('cmpSetup') + ' ' + fmtMin(svc.setupMin) : '', svc.compMin != null ? tEs('cmpCompTime') + ' ' + fmtMin(svc.compMin) : ''].filter(Boolean).join(' · ') : '',
    c.name ? '☕ ' + [c.name, c.origin, c.variety, c.process ? tEs('cmpProc_' + c.process) : '', c.roastDate ? tEs('cmpRoastDate') + ' ' + c.roastDate : ''].filter(Boolean).join(' · ') : '',
    rc.dose ? '⚖️ ' + [rc.device, rc.dose + ' g', rc.water ? rc.water + ' g' : '', rc.yieldG ? rc.yieldG + ' g' : '', rc.temp ? rc.temp + ' °C' : '', rc.grind, rc.time, rc.tds ? 'TDS ' + rc.tds + '%' : ''].filter(Boolean).join(' · ') : '',
    rc.pours ? '💧 ' + rc.pours : '',
    sc.aroma || sc.flavor ? '👃 ' + ['aroma', 'flavor', 'aftertaste', 'acidity', 'sweetness', 'body'].filter(k => sc[k]).map(k => tEs('cmpDesc_' + k) + ': ' + sc[k]).join(' · ') : '',
    '🧰 ' + (p.equipment || []).filter(e => e.checked).map(e => e.label + (e.electric ? ' ⚡' : '')).join(', '),
    '✅ ' + tEs('cmpReadyPct', { p: check.progress }),
    ...check.items.filter(i => i.status !== 'ok').map(i => STATUS_ICON[i.status] + ' ' + tEs(i.key, i.vars)),
    p.notes ? '📝 ' + p.notes : '',
    '— Barista de Bolsillo'
  ];
  return lines.filter(Boolean).join('\n');
}
async function copyPlanSummary() {
  const text = planSummaryText();
  try { await navigator.clipboard.writeText(text); toast(tEs('cmpCopied')); }
  catch (e) { prompt(tEs('shareManual'), text); }
}
async function sharePlanSummary() {
  const text = planSummaryText();
  if (navigator.share) { try { await navigator.share({ title: 'Barista de Bolsillo', text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  copyPlanSummary();
}

/* ===================== 6. ENSAYO CON LOS TIEMPOS OFICIALES ===================== */
const CompPractice = { planId: null, rulesId: null, serviceId: null, phase: 'idle', running: false, anchor: 0, baseMs: 0, interval: null, warned: new Set(), setupUsed: 0, result: null };

function startPractice(planId) {
  const p = Comp.plans.find(x => x.id === planId); if (!p) return;
  Comp.planId = planId;
  openPractice(p.compId, p.serviceId, planId);
}
function practiceFromRules(rulesId, serviceId) { openPractice(rulesId, serviceId, null); }
function openPractice(rulesId, serviceId, planId) {
  practiceStop(true);
  Object.assign(CompPractice, { planId, rulesId, serviceId, phase: 'ready', running: false, baseMs: 0, setupUsed: 0, result: null, warned: new Set() });
  renderPractice();
  showScreen('screen-comp-practice');
}
function practiceSvc() {
  const r = compRules(CompPractice.rulesId);
  return r ? (r.services.find(s => s.id === CompPractice.serviceId) || r.services[0]) : null;
}
function practiceElapsedSec() { return (CompPractice.baseMs + (CompPractice.running ? Date.now() - CompPractice.anchor : 0)) / 1000; }

function practiceBegin(phase) {
  Feedback.unlock();
  Alarm.stop();
  CompPractice.phase = phase; CompPractice.baseMs = 0; CompPractice.running = true; CompPractice.anchor = Date.now(); CompPractice.warned = new Set();
  clearInterval(CompPractice.interval);
  CompPractice.interval = setInterval(practiceTick, 250);
  syncWakeLock();
  renderPractice();
}
function practiceToggle() {
  if (CompPractice.running) { CompPractice.baseMs += Date.now() - CompPractice.anchor; CompPractice.running = false; clearInterval(CompPractice.interval); Alarm.stop(); }
  else { Feedback.unlock(); CompPractice.running = true; CompPractice.anchor = Date.now(); clearInterval(CompPractice.interval); CompPractice.interval = setInterval(practiceTick, 250); }
  syncWakeLock(); renderPractice();
}
function practiceStop(silent) {
  clearInterval(CompPractice.interval);
  if (CompPractice.running) CompPractice.baseMs += Date.now() - CompPractice.anchor;
  CompPractice.running = false;
  Alarm.stop();
  if (!silent) syncWakeLock();
}
function practiceTick() {
  const svc = practiceSvc(); if (!svc) return;
  const el = practiceElapsedSec();
  const ph = CompPractice.phase;
  if (ph === 'tableSet' || ph === 'setup') {
    const total = ((ph === 'tableSet' ? svc.tableSetMin : svc.setupMin) || 0) * 60;
    const left = total - el;
    // avisos como los del cronometrista: 5, 3, 1 min y 30 s (si la preparación es larga)
    [300, 180, 60, 30].forEach(w => {
      if (total > w && left <= w && !CompPractice.warned.has(w)) { CompPractice.warned.add(w); notifyEvent('phase', tEs('cmpWarnLeft', { t: w >= 60 ? (w / 60) + ' min' : w + ' s' })); }
    });
    if (left <= 0 && !CompPractice.warned.has(0)) {
      CompPractice.warned.add(0);
      notifyEvent('done', tEs('cmpSetupOver'));
      if (ph === 'tableSet') { practiceStop(true); CompPractice.phase = 'betweenTable'; }
      else { CompPractice.setupUsed = el; practiceStop(true); CompPractice.phase = 'between'; }
      syncWakeLock();
      renderPractice();
      return;
    }
  } else if (ph === 'comp') {
    const limit = (svc.compMin || 0) * 60;
    [60, 30].forEach(w => { if (limit > w * 2 && limit - el <= w && !CompPractice.warned.has('c' + w)) { CompPractice.warned.add('c' + w); notifyEvent('phase', tEs('cmpWarnLeft', { t: w >= 60 ? '1 min' : '30 s' })); } });
    if (limit && el >= limit && !CompPractice.warned.has('over')) { CompPractice.warned.add('over'); notifyEvent('done', tEs('cmpTimeUp')); }
    if (svc.dqAfterMin && el >= svc.dqAfterMin * 60 && !CompPractice.warned.has('dq')) { CompPractice.warned.add('dq'); notifyEvent('done', tEs('cmpDqReached')); }
  }
  renderPracticeClock();
}
function practiceEndSetup() {
  // terminar la preparación antes de tiempo
  CompPractice.setupUsed = practiceElapsedSec();
  practiceStop(); CompPractice.phase = 'between'; renderPractice();
}
function practiceFinish() {
  const svc = practiceSvc();
  const compSec = practiceElapsedSec();
  practiceStop();
  const pen = RULES.penaltyFor(compSec, svc);
  CompPractice.result = { compSec: Math.round(compSec), setupSec: Math.round(CompPractice.setupUsed), over: pen.over, points: pen.points, dq: pen.dq };
  CompPractice.phase = 'done';
  renderPractice();
}
function practiceSave() {
  const res = CompPractice.result; if (!res) return;
  const p = Comp.plans.find(x => x.id === CompPractice.planId);
  if (!p) { toast(tEs('cmpNeedPlan')); return; }
  const svc = practiceSvc();
  const note = (document.getElementById('cmp-run-note') || {}).value || '';
  p.practices = p.practices || [];
  p.practices.push(Object.assign({ date: new Date().toISOString(), serviceId: CompPractice.serviceId, serviceName: svc ? svc.name : '', note: note.trim().slice(0, 300) }, res));
  persistCompPlans();
  toast(tEs('cmpRunSaved'));
  Comp.step = PLAN_STEPS.indexOf('practice');
  renderPlan(); showScreen('screen-comp-plan');
}
function exitPractice() {
  practiceStop();
  if (CompPractice.planId) { Comp.planId = CompPractice.planId; renderPlan(); showScreen('screen-comp-plan'); }
  else { renderCompRules(); showScreen('screen-comp-rules'); }
}

function renderPractice() {
  const box = document.getElementById('comp-practice-body');
  const r = compRules(CompPractice.rulesId);
  const svc = practiceSvc();
  if (!box) return;
  if (!r || !svc) { box.innerHTML = `<p class="muted">${esc(tEs('cmpMissingRules'))}</p>`; return; }
  const ph = CompPractice.phase;
  let controls = '', label = '';
  if (ph === 'ready') {
    label = tEs('cmpPhReady');
    controls = svc.tableSetMin ? `<button type="button" class="timer-start guided-play" onclick="practiceBegin('tableSet')">▶ ${esc(tEs('cmpStartTableSet'))}</button>`
      : svc.setupMin ? `<button type="button" class="timer-start guided-play" onclick="practiceBegin('setup')">▶ ${esc(tEs('cmpStartSetup'))}</button>`
        : `<button type="button" class="timer-start guided-play" onclick="practiceBegin('comp')">▶ ${esc(tEs('cmpStartComp'))}</button>`;
  } else if (ph === 'tableSet' || ph === 'setup') {
    label = ph === 'tableSet' ? tEs('cmpPhTableSet') : tEs('cmpPhSetup');
    controls = `<button type="button" class="timer-start guided-play" onclick="practiceToggle()">${CompPractice.running ? '⏸ ' + esc(tEs('timerPauseLabel')) : '▶ ' + esc(tEs('timerResumeLabel'))}</button>
      ${ph === 'setup' ? `<button type="button" class="timer-reset wide" onclick="practiceEndSetup()">${esc(tEs('cmpEndSetupEarly'))}</button>` : ''}`;
  } else if (ph === 'betweenTable') {
    label = tEs('cmpPhBetween');
    controls = `<button type="button" class="timer-start guided-play" onclick="practiceBegin('setup')">▶ ${esc(tEs('cmpStartSetup'))}</button>`;
  } else if (ph === 'between') {
    label = tEs('cmpPhBetween');
    controls = `<p class="cmp-p">${esc(tEs('cmpBetweenNote'))}</p><button type="button" class="timer-start guided-play" onclick="practiceBegin('comp')">▶ ${esc(tEs('cmpStartComp'))}</button>`;
  } else if (ph === 'comp') {
    label = tEs('cmpPhComp');
    controls = `<button type="button" class="timer-start guided-play stop" onclick="practiceFinish()">✋ ${esc(tEs('cmpSayTime'))}</button>`;
  } else if (ph === 'done') {
    const res = CompPractice.result;
    label = tEs('cmpPhDone');
    controls = `<div class="cmp-result ${res.dq ? 'bad' : res.points ? 'warn' : 'ok'}">
        <div>${esc(tEs('cmpRunComp'))}: <b>${BL.fmtClock(res.compSec)}</b>${svc.compMin ? ' / ' + fmtMin(svc.compMin) : ''}</div>
        ${res.setupSec ? `<div>${esc(tEs('cmpSetup'))}: ${BL.fmtClock(res.setupSec)}</div>` : ''}
        <div>${res.dq ? '❌ ' + esc(tEs('cmpRunDqLong')) : res.points ? '⚠️ ' + esc(tEs('cmpRunPenalty', { s: res.over, p: String(res.points).replace('.', ',') })) : '✅ ' + esc(tEs('cmpRunInTime'))}</div></div>
      ${CompPractice.planId ? `${fieldHtml(tEs('cmpRunNote'), '<input type="text" id="cmp-run-note" maxlength="300" placeholder="' + esc(tEs('cmpRunNotePh')) + '">')}
        <button type="button" class="next-btn enabled" onclick="practiceSave()">💾 ${esc(tEs('cmpSaveRun'))}</button>` : `<p class="muted">${esc(tEs('cmpRunNoPlan'))}</p>`}
      <button type="button" class="go-free-btn" onclick="openPractice('${CompPractice.rulesId}','${CompPractice.serviceId}', ${CompPractice.planId ? `'${CompPractice.planId}'` : 'null'})">↺ ${esc(tEs('cmpAgain'))}</button>`;
  }
  box.innerHTML = `
    <div class="brewer-tag">${esc(r.name)} · ${esc(svc.name)}</div>
    <div class="guided-card cmp-practice-card" id="cmp-practice-card" data-type="${ph === 'comp' ? 'pour' : ph === 'setup' || ph === 'tableSet' ? 'bloom' : 'wait'}">
      <div class="guided-count">${esc(label)}</div>
      <div class="cmp-clock" id="cmp-clock" role="timer" aria-atomic="true">0:00</div>
      <div class="guided-elapsed" id="cmp-clock-sub"></div>
      <div class="progress"><div class="progress-fill" id="cmp-clock-bar"></div></div>
    </div>
    <div class="cmp-facts">${serviceFacts(svc)}</div>
    <div class="cmp-practice-controls">${controls}</div>
    <button type="button" class="alarm-chip" onclick="openSettings()"><span aria-hidden="true">🔔</span> ${esc(tEs('alarmChipLabel'))} <span>${esc(alarmSummaryEs())}</span> · ${esc(tEs('alarmChipChange'))}</button>`;
  renderPracticeClock();
}
function renderPracticeClock() {
  const svc = practiceSvc(); if (!svc) return;
  const clock = document.getElementById('cmp-clock'), sub = document.getElementById('cmp-clock-sub'), bar = document.getElementById('cmp-clock-bar'), card = document.getElementById('cmp-practice-card');
  if (!clock) return;
  const el = practiceElapsedSec();
  const ph = CompPractice.phase;
  if (ph === 'tableSet' || ph === 'setup') {
    const total = ((ph === 'tableSet' ? svc.tableSetMin : svc.setupMin) || 0) * 60;
    clock.textContent = BL.fmtClock(Math.max(0, total - el));
    sub.textContent = tEs('cmpLeftOf', { t: fmtMin(total / 60) });
    bar.style.width = Math.min(100, el / total * 100) + '%';
  } else if (ph === 'comp') {
    const limit = (svc.compMin || 0) * 60;
    clock.textContent = BL.fmtClock(el);
    const pen = RULES.penaltyFor(el, svc);
    const over = limit && el > limit;
    card.classList.toggle('over', !!over);
    sub.textContent = pen.dq ? tEs('cmpDqReached') : over ? tEs('cmpOverLive', { s: pen.over, p: String(pen.points).replace('.', ',') }) : limit ? tEs('cmpRemaining', { t: BL.fmtClock(limit - el) }) : '';
    bar.style.width = limit ? Math.min(100, el / limit * 100) + '%' : '0';
  } else if (ph === 'done' && CompPractice.result) {
    clock.textContent = BL.fmtClock(CompPractice.result.compSec); sub.textContent = ''; bar.style.width = '100%';
  } else {
    clock.textContent = BL.fmtClock(((ph === 'between' || ph === 'ready') && svc.compMin ? svc.compMin * 60 : 0));
    sub.textContent = ''; bar.style.width = '0';
  }
}

/* ===================== 7. IMPORTAR UN REGLAMENTO ===================== */
function openCompImport() {
  const st = document.getElementById('cmp-import-status'); if (st) st.textContent = '';
  const f = document.getElementById('cmp-import-file'); if (f) f.value = '';
  const ta = document.getElementById('cmp-import-text'); if (ta) ta.value = '';
  const nm = document.getElementById('cmp-import-name'); if (nm) nm.value = '';
  openSheet('sheet-comp-import');
}
function importStatus(text) { const st = document.getElementById('cmp-import-status'); if (st) st.textContent = text; announce(text); }

let pdfjsLibPromise = null;
function loadPdfJs() {
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = import('./vendor/pdfjs/pdf.min.mjs').then(lib => {
      lib.GlobalWorkerOptions.workerSrc = new URL('js/vendor/pdfjs/pdf.worker.min.mjs', location.href).href;
      return lib;
    }).catch(e => { pdfjsLibPromise = null; throw e; });
  }
  return pdfjsLibPromise;
}
// Texto de un PDF respetando renglones (hasEOL) y saltos de párrafo por posición
async function pdfToText(file) {
  const lib = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await lib.getDocument({ data, isEvalSupported: false }).promise;
  const pages = Math.min(doc.numPages, 150);
  let out = '';
  for (let i = 1; i <= pages; i++) {
    importStatus(tEs('cmpReadingPage', { n: i, total: pages }));
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    let lastY = null, line = '';
    tc.items.forEach(it => {
      const y = it.transform ? Math.round(it.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 2 && line) { out += line + '\n'; if (Math.abs(y - lastY) > 18) out += '\n'; line = ''; }
      line += it.str;
      if (it.hasEOL) { out += line + '\n'; line = ''; }
      if (y !== null) lastY = y;
    });
    if (line) out += line + '\n';
    out += '\n';
  }
  try { await doc.destroy(); } catch (e) {}
  return out;
}
async function runCompImport(ev) {
  if (ev) ev.preventDefault();
  const fileInput = document.getElementById('cmp-import-file');
  const file = fileInput && fileInput.files && fileInput.files[0];
  const pasted = (document.getElementById('cmp-import-text').value || '').trim();
  const name = (document.getElementById('cmp-import-name').value || '').trim();
  let text = '', fileName = '';
  try {
    if (file) {
      if (file.size > 20 * 1024 * 1024) { importStatus(tEs('cmpFileTooBig')); return; }
      fileName = file.name;
      if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
        importStatus(tEs('cmpLoadingReader'));
        text = await pdfToText(file);
      } else {
        text = await file.text();
      }
    } else text = pasted;
  } catch (e) {
    importStatus(navigator.onLine === false ? tEs('cmpReaderOffline') : tEs('cmpPdfError'));
    return;
  }
  if (!text || text.replace(/\s/g, '').length < 200) { importStatus(file ? tEs('cmpPdfNoText') : tEs('cmpPasteMore')); return; }
  importStatus(tEs('cmpAnalyzing'));
  const res = RULES.parse(text, { title: name || undefined });
  const imp = {
    id: compUid('imp-'), createdAt: new Date().toISOString(), fileName: fileName || '', title: name || res.title || fileName || tEs('cmpImportedName'),
    lang: res.lang, kind: res.kind, services: res.services, water: res.water, misc: res.misc, lists: res.lists, keys: res.keys,
    sections: res.sections.map(s => ({ title: s.title.slice(0, 160), text: s.text.slice(0, 12000) })).slice(0, 250), translated: null
  };
  loadComps();
  Comp.imported.push(imp);
  persistCompRules();
  closeSheet('sheet-comp-import');
  const found = res.services.filter(s => s.setupMin || s.compMin).length;
  toast(tEs('cmpImportedToast', { n: res.sections.length, s: found }));
  openCompRules(imp.id);
}

/* ===================== ARRANQUE ===================== */
function initComps() { loadComps(); }
