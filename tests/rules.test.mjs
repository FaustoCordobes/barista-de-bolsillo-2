// Tests del lector de reglamentos y del revisor de preparaciones (js/rules.js).
// Uso: node tests/rules.test.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = vm.createContext({ console, Date, Math, JSON });
vm.runInContext(readFileSync(join(root, 'js/rules.js'), 'utf8') + '\nthis.__R = RULES;', ctx);
vm.runInContext(readFileSync(join(root, 'js/competitions.js'), 'utf8') + '\nthis.__C = COMPS;', ctx);
const R = ctx.__R, C = ctx.__C;
const plain = (v) => JSON.parse(JSON.stringify(v));

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { failed++; console.log('  ✗ ' + name + '\n    ' + e.message); }
}

// Reglamento inventado en español, con el formato típico de los torneos de filtrado
const ES = `REGLAMENTO
COPA DE FILTRADO DEL SUR 2027
Resumen de la competición
A. La competencia se divide en 2 rondas. Los 3 mejores pasan a la final.
B. Para el Servicio Obligatorio, los competidores tendrán 8 minutos de Tiempo de Preparación. Durante el Servicio Obligatorio, los competidores tendrán 7 minutos de Tiempo de Competencia para preparar y servir sus bebidas.
C. En el Servicio Libre, los competidores tendrán 10 minutos de Tiempo de Competencia para preparar y servir 3 tazas de café.
La bebida
A. La bebida puede tener un contenido total de sólidos disueltos menor o igual al 2,00 %.
B. Para el Servicio Abierto, cada una de las 3 bebidas debe tener un mínimo de 100 ml. Para el Servicio Obligatorio, cada una de las 3 bebidas debe tener un mínimo de 140 ml.
Agua
• TDS: rango aceptable 50-125 mg/L
• pH: rango aceptable de 6.5 a 7.5
• Alcalinidad total: rango aceptable en o cerca de 40 mg/L
Equipos eléctricos adicionales
A. Los competidores pueden traer hasta dos equipos eléctricos adicionales.
Los competidores deberán traer lo siguiente:
• Dispositivos de elaboración de café
• Filtros de papel
Los siguientes elementos son opcionales:
• Balanzas
• Termómetros
Lo siguiente no está permitido:
• Decoración de mesa sin función
Servicio Abierto
Penalizaciones de Tiempo
A. Se deducirá 0.5 puntos por cada 1 segundo que se exceda, hasta una penalización máxima de 30 puntos. B. Cualquier competidor cuyo período de preparación supere los 9 minutos o cuyo período de presentación supere los 11 minutos será descalificado.
Servicio Obligatorio
Penalizaciones de Tiempo
A. Cualquier competidor cuyo período de preparación o presentación supere los 8 minutos será descalificado.
Puntuación
La puntuación máxima posible del Servicio Abierto Final es 411. La puntuación máxima posible del Servicio Obligatorio Final es 213.`;

const EN = `World Example Cup 2027 Official Rules and Regulations
Competition Summary
Competitors will have 5 minutes of setup time and 10 minutes of competition time to prepare and serve 4 drinks.
Each beverage must be a minimum of 120 ml. Competitors must bring the following:
• Brewing devices
• Filters
The following items are not allowed:
• Food for the judges
Time Penalties
1 point will be deducted for every 1 second over time, up to a maximum of 60 points. Any competitor whose performance exceeds 11 minutes will be disqualified.
Competitors must be at least 18 years old at the time of competing.`;

console.log('\nLector de reglamentos');
const es = R.parse(ES);
test('Idioma y tipo: español, filtrado', () => { assert.equal(es.lang, 'es'); assert.equal(es.kind, 'brewers'); });
test('Título detectado', () => assert.match(es.title, /COPA DE FILTRADO/));
test('Dos servicios: obligatorio y abierto', () => assert.deepEqual(plain(es.services.map(s => s.id)).sort(), ['compulsory', 'open']));
const comp = es.services.find(s => s.id === 'compulsory');
const open = es.services.find(s => s.id === 'open');
test('Obligatorio: 8 min prep / 7 min competencia / descalifica a los 8', () => { assert.equal(comp.setupMin, 8); assert.equal(comp.compMin, 7); assert.equal(comp.dqAfterMin, 8); });
test('Abierto: 10 min competencia, descalifica 9 prep / 11 competencia', () => { assert.equal(open.compMin, 10); assert.equal(open.setupDqMin, 9); assert.equal(open.dqAfterMin, 11); });
test('Volúmenes mínimos por servicio (140 / 100 ml)', () => { assert.equal(comp.minVolMl, 140); assert.equal(open.minVolMl, 100); });
test('TDS máximo 2 % y penalización 0,5/s con tope 30', () => { assert.equal(open.maxTDS, 2); assert.equal(open.penalty.perSec, 0.5); assert.equal(open.penalty.max, 30); });
test('Puntaje máximo por servicio (213 / 411)', () => { assert.equal(comp.maxScore, 213); assert.equal(open.maxScore, 411); });
test('Agua: TDS 50–125, pH 6,5–7,5, alcalinidad 40', () => { assert.deepEqual(plain(es.water.tds), [50, 125]); assert.deepEqual(plain(es.water.ph), [6.5, 7.5]); assert.equal(es.water.alkalinity, 40); });
test('Hasta 2 eléctricos y 2 rondas', () => { assert.equal(es.misc.electricalMax, 2); assert.equal(es.misc.rounds, 2); });
test('Listas: traer / opcional / prohibido', () => {
  assert.deepEqual(plain(es.lists.bring), ['Dispositivos de elaboración de café', 'Filtros de papel']);
  assert.deepEqual(plain(es.lists.optional), ['Balanzas', 'Termómetros']);
  assert.equal(es.lists.forbidden.length, 1);
});
test('Reglas que descalifican detectadas', () => assert.ok(es.keys.dq.length >= 2));
test('Secciones con títulos', () => assert.ok(es.sections.some(s => /Agua/.test(s.title))));

const en = R.parse(EN);
test('Inglés: idioma, tiempos, bebidas, volumen', () => {
  assert.equal(en.lang, 'en');
  const s = en.services[0];
  assert.equal(s.setupMin, 5); assert.equal(s.compMin, 10); assert.equal(s.drinks, 4); assert.equal(s.minVolMl, 120); assert.equal(s.dqAfterMin, 11);
  assert.equal(s.penalty.perSec, 1); assert.equal(s.penalty.max, 60);
});
test('Inglés: listas y edad mínima', () => { assert.equal(en.lists.bring.length, 2); assert.equal(en.lists.forbidden.length, 1); assert.equal(en.misc.minAge, 18); });
test('Glosario: títulos al español', () => { assert.equal(R.glossTitle('Time Penalties', 'en'), 'Penalizaciones de tiempo'); assert.equal(R.glossTitle('Compulsory Service', 'en'), 'Servicio obligatorio'); });
test('Texto vacío no rompe', () => { const r = R.parse(''); assert.equal(r.services.length, 1); assert.equal(r.sections.length, 0); });
test('Índice ("Título ....... 12") se descarta', () => assert.ok(!R.normalize('Agua ............. 12\nTexto').includes('....')));

console.log('\nRevisión de la preparación');
const svcOpen = { id: 'open', compMin: 10, dqAfterMin: 11, minVolMl: 120, maxTDS: 2, penalty: { perSec: 0.5, max: 30 }, presentation: true };
const rules = { recipe: 'filter', services: [svcOpen], electricalMax: 2, water: { tds: [50, 125], hardness: [17, 85], ph: [6.5, 7.5] } };
const base = { serviceId: 'open', date: '2027-03-20', coffee: { name: 'Huila', roastDate: '2027-03-05' }, recipe: { dose: 22, water: 380, yieldMl: 160, tds: 1.3, cups: 2 },
  equipment: [{ label: 'V60', required: true, checked: true }, { label: 'Pava', electric: true, checked: true }], water: { source: 'own', tds: 90, hardness: 40, ph: 7 },
  script: { aroma: 'jazmín', flavor: 'durazno', acidity: 'málica', body: 'sedoso', story: 'Finca en Huila' }, practices: [{ serviceId: 'open', compSec: 560 }, { serviceId: 'open', compSec: 590 }, { serviceId: 'open', compSec: 580 }] };
const st = (res, id) => (res.items.find(i => i.id === id) || {}).status;
test('Preparación completa → 100 %', () => { const r = R.checkPlan(base, rules, '2027-03-01'); assert.equal(r.progress, 100, JSON.stringify(r.items.filter(i => i.status !== 'ok'))); });
test('Días que faltan', () => { const r = R.checkPlan(base, rules, '2027-03-01'); assert.equal(r.items.find(i => i.id === 'date').vars.d, 19); });
test('Reposo del café el día de la competencia (15 días → ok)', () => assert.equal(st(R.checkPlan(base, rules, '2027-03-01'), 'rest'), 'ok'));
test('Café muy fresco → aviso', () => assert.equal(st(R.checkPlan(Object.assign({}, base, { coffee: { name: 'x', roastDate: '2027-03-18' } }), rules, '2027-03-01'), 'rest'), 'warn'));
test('Volumen bajo el mínimo → error', () => assert.equal(st(R.checkPlan(Object.assign({}, base, { recipe: Object.assign({}, base.recipe, { yieldMl: 110 }) }), rules, '2027-03-01'), 'vol'), 'bad'));
test('TDS sobre el máximo → error', () => assert.equal(st(R.checkPlan(Object.assign({}, base, { recipe: Object.assign({}, base.recipe, { tds: 2.3 }) }), rules, '2027-03-01'), 'tds'), 'bad'));
test('Más eléctricos que el máximo → error', () => {
  const eq = base.equipment.concat([{ label: 'Placa', electric: true, checked: true }, { label: 'Balanza', electric: true, checked: true }]);
  assert.equal(st(R.checkPlan(Object.assign({}, base, { equipment: eq }), rules, '2027-03-01'), 'elec'), 'bad');
});
test('Falta equipo obligatorio → pendiente', () => assert.equal(st(R.checkPlan(Object.assign({}, base, { equipment: [{ label: 'V60', required: true, checked: false }] }), rules, '2027-03-01'), 'equip'), 'todo'));
test('Agua fuera de rango → aviso', () => assert.equal(st(R.checkPlan(Object.assign({}, base, { water: { source: 'own', tds: 200 } }), rules, '2027-03-01'), 'water-tds'), 'warn'));
test('Ensayo pasado de tiempo → aviso; sin ensayos → pendiente', () => {
  assert.equal(st(R.checkPlan(Object.assign({}, base, { practices: [{ serviceId: 'open', compSec: 640 }] }), rules, '2027-03-01'), 'practice'), 'warn');
  assert.equal(st(R.checkPlan(Object.assign({}, base, { practices: [] }), rules, '2027-03-01'), 'practice'), 'todo');
});
test('Sin reglamento → solo "elegí la competencia"', () => assert.equal(R.checkPlan({}, null).items[0].key, 'ckNoComp'));
test('Penalización: 20 s de más a 0,5/s = 10 pts; tope y descalificación', () => {
  assert.deepEqual(plain(R.penaltyFor(620, svcOpen)), { over: 20, points: 10, dq: false });
  assert.equal(R.penaltyFor(700, svcOpen).points, 30);
  assert.equal(R.penaltyFor(700, svcOpen).dq, true);
  assert.equal(R.penaltyFor(500, svcOpen).points, 0);
});

console.log('\nFichas de fábrica');
test('Cada ficha tiene servicios con tiempos y fuente', () => {
  C.LIST.forEach(c => {
    assert.ok(c.services.length, c.id);
    c.services.forEach(s => assert.ok(s.compMin, c.id + ' ' + s.id));
    assert.ok(c.source && c.source.es, c.id);
  });
});
test('Brewers Cup 2026: abierto 8/10 min, 120 ml; obligatorio 7 min, 180 ml', () => {
  const w = C.byId('wbrc-2026');
  const o = w.services.find(s => s.id === 'open'), cp = w.services.find(s => s.id === 'compulsory');
  assert.equal(o.setupMin, 8); assert.equal(o.compMin, 10); assert.equal(o.minVolMl, 120); assert.equal(cp.compMin, 7); assert.equal(cp.minVolMl, 180);
});
test('Barista 2026: 15 min, 12 bebidas, 1 pt/s hasta 60', () => { const s = C.byId('wbc-2026').services[0]; assert.equal(s.compMin, 15); assert.equal(s.drinks, 12); assert.deepEqual(plain(s.penalty), { perSec: 1, max: 60 }); });

console.log(`\n${passed} OK · ${failed} fallaron`);
if (failed) process.exit(1);
