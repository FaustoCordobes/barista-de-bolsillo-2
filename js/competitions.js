/* =====================================================================
 * Barista de Bolsillo — FICHAS DE COMPETENCIAS (datos)
 * ---------------------------------------------------------------------
 * Resúmenes PROPIOS (no copias) de reglamentos oficiales, para preparar
 * una competencia. Los reglamentos son propiedad de sus organizadores
 * (los del World Coffee Championships son de la Specialty Coffee
 * Association – SCA). Cada ficha enlaza al documento oficial y la app
 * recuerda verificar siempre la versión vigente antes de competir.
 * Revisado: diciembre 2026.
 * ===================================================================== */
const COMPS = (function () {
  // Solo se usa el español: el apartado de competencias se muestra siempre en español.
  const tr = (es) => ({ es });

  const WCC_GENERAL = {
    id: 'wcc-general-2027', general: true, year: 2027, org: 'World Coffee Championships (SCA)',
    name: tr('Reglas generales WCC 2027', 'WCC General Rules 2027', 'Regras gerais WCC 2027'),
    url: 'https://wcc.coffee/rules-regulations',
    points: [
      tr('Valen para todos los campeonatos mundiales (Barista, Brewers Cup, Latte Art, Roasting, Cup Tasters, Cezve/Ibrik y Coffee in Good Spirits) y se suman al reglamento propio de cada uno.',
        'They apply to every world championship (Barista, Brewers Cup, Latte Art, Roasting, Cup Tasters, Cezve/Ibrik and Coffee in Good Spirits), on top of each one’s own rules.',
        'Valem para todos os campeonatos mundiais e se somam ao regulamento próprio de cada um.'),
      tr('Al mundial va el campeón de cada competencia nacional avalada (Competition Body). Si no puede ir, el organismo manda al siguiente en el ranking.',
        'The champion of each sanctioned national event (Competition Body) goes to the world event. If they can’t, the next placed competitor can be sent.',
        'Vai ao mundial o campeão de cada competição nacional chancelada. Se não puder, vai o próximo colocado.'),
      tr('Edad mínima: 18 años al momento de competir.', 'Minimum age: 18 at the time of competing.', 'Idade mínima: 18 anos ao competir.'),
      tr('Para representar a un país: pasaporte de ese país o 24 meses de residencia, trabajo o estudio allí (parte dentro de los 12 meses previos a la competencia clasificatoria). Un solo país por año.',
        'To represent a country: that country’s passport or 24 months of residency, work or study there (partly within the 12 months before the qualifier). One country per year.',
        'Para representar um país: passaporte ou 24 meses de residência, trabalho ou estudo (parte nos 12 meses anteriores). Um país por ano.'),
      tr('No se puede competir y ser juez en la misma competencia el mismo año, ni hablar del desempeño o puntajes con jueces hasta que termine.',
        'You can’t compete and judge the same competition in the same year, or discuss performances or scores with judges until it’s over.',
        'Não se pode competir e julgar a mesma competição no mesmo ano.'),
      tr('El formulario de inscripción llega por mail al menos 6 semanas antes; si el nacional es más cerca del mundial, hay 5 días para mandar todo.',
        'The registration form arrives by email at least 6 weeks before; if the national is closer to the world event, you have 5 days to send everything.',
        'O formulário chega por e-mail ao menos 6 semanas antes.'),
      tr('La reunión de orientación es obligatoria. Faltar sin avisar puede descalificar.', 'The orientation meeting is mandatory. Missing it without notice may disqualify you.', 'A reunião de orientação é obrigatória.'),
      tr('En el escenario: sin logos en la ropa (los del equipo deben aprobarse antes) y sin banderas en ropa ni equipos.',
        'On stage: no logos on apparel (equipment logos need prior approval) and no flags on apparel or equipment.',
        'No palco: sem logos na roupa e sem bandeiras.'),
      tr('Podés llevar intérprete (a tu cargo): solo traduce textual y no te da tiempo extra.', 'You may bring an interpreter (at your cost): they translate exactly and you get no extra time.', 'Pode levar intérprete (por sua conta), sem tempo extra.'),
      tr('Apelaciones: por escrito con el formulario oficial dentro de las 24 h del incidente o del debrief. La decisión llega en 30 días y es final.',
        'Appeals: in writing with the official form within 24 h of the incident or debrief. Decision within 30 days, final.',
        'Apelações: por escrito em até 24 h. Decisão em 30 dias, final.')
    ]
  };

  const BREWERS_BRING = [
    tr('Dispositivos de preparación (todos manuales)', 'Brewing devices (all manual)', 'Dispositivos de preparo (manuais)'),
    tr('Filtros / medios de filtrado', 'Filters / filtration media', 'Filtros'),
    tr('Tu café para el servicio abierto (práctica + competencia)', 'Your Open Service coffee (practice + competition)', 'Seu café do serviço aberto')
  ];
  const BREWERS_OPTIONAL = [
    tr('Dispositivos de repuesto', 'Spare brewing devices', 'Dispositivos reserva'),
    tr('Hasta 2 equipos eléctricos extra (avisar antes)', 'Up to 2 extra electrical items (notify in advance)', 'Até 2 equipamentos elétricos extras'),
    tr('Soportes y accesorios para los dispositivos', 'Stands and accessories for devices', 'Suportes e acessórios'),
    tr('Balanza', 'Scale', 'Balança'), tr('Termómetro', 'Thermometer', 'Termômetro'), tr('Timer', 'Timer', 'Timer'),
    tr('Cucharas de cata', 'Cupping spoons', 'Colheres de prova'),
    tr('Filtros extra', 'Extra filters', 'Filtros extras'),
    tr('Tazas propias para el servicio abierto', 'Own cups for Open Service', 'Xícaras próprias para o serviço aberto'),
    tr('Paños de limpieza', 'Cleaning cloths', 'Panos de limpeza')
  ];
  const BREWERS_FORBIDDEN = [
    tr('Decoración en la mesa de jueces sin función para el servicio', 'Judges’ table decoration with no function for the service', 'Decoração sem função na mesa dos juízes'),
    tr('Darles a los jueces cualquier cosa para comer, oler o tomar que no sea el café (ni agua ni café molido)', 'Giving judges anything to eat, smell or drink other than the brewed coffee (no water, no ground coffee)', 'Dar aos juízes qualquer coisa além do café (nem água nem café moído)')
  ];
  const BREWERS_SCORING = [
    tr('Café (cada juez sensorial): aroma, sabor, retrogusto, acidez, cuerpo, dulzor y general, de 0 a 9.', 'Coffee (each sensory judge): aroma, flavor, aftertaste, acidity, mouthfeel, sweetness and overall, 0–9.', 'Café: aroma, sabor, retrogosto, acidez, corpo, doçura e geral, 0–9.'),
    tr('Barista (solo servicio abierto): precisión de tus descriptores (0–3 ×2), atención al detalle (0–3 ×2), conocimiento de café y extracción (0–6 ×2) y presentación (0–6 ×2).', 'Barista (Open Service only): descriptor accuracy (0–3 ×2), attention to detail (0–3 ×2), coffee & brewing knowledge (0–6 ×2) and presentation (0–6 ×2).', 'Barista (só serviço aberto): precisão dos descritores, atenção aos detalhes, conhecimento e apresentação.'),
    tr('Juez principal: flujo de trabajo y uniformidad técnica (abierto, 0–3 ×4) o uniformidad sensorial (obligatorio, 0–3 ×8).', 'Head judge: workflow and technical uniformity (open, 0–3 ×4) or sensory uniformity (compulsory, 0–3 ×8).', 'Juiz principal: fluxo de trabalho e uniformidade.')
  ];
  const BREWERS_TIPS = [
    tr('Ensayá con el timer oficial: la preparación termina y no podés tocar nada (salvo el timer) hasta que arranque la competencia.', 'Rehearse with the official timer: when setup ends you can’t touch anything (except a timer) until competition starts.', 'Ensaie com o timer oficial.'),
    tr('El agua no puede tocar el café antes de que arranque tu tiempo: la bebida queda descalificada.', 'Water can’t touch the coffee before your time starts: the drink is disqualified.', 'A água não pode tocar o café antes do tempo começar.'),
    tr('Medí el volumen final de cada taza: si queda por debajo del mínimo, cuenta como "no servida".', 'Check each cup’s final volume: under the minimum it counts as "not served".', 'Meça o volume final de cada xícara.'),
    tr('En el abierto, tus descriptores tienen que coincidir con lo que prueban los jueces: menos y precisos rinde más que muchos y vagos.', 'In Open Service, your descriptors must match what judges taste: fewer and precise beats many and vague.', 'No aberto, poucos descritores precisos rendem mais.'),
    tr('Llevá solo lo funcional: lo que sobra resta en flujo de trabajo y lo prohibido te deja en 0 en atención al detalle.', 'Bring only what’s functional: extra items cost workflow points and forbidden ones give 0 in attention to detail.', 'Leve só o funcional.')
  ];

  const LIST = [
    {
      id: 'bbc-patagonia-2026', kind: 'brewers', recipe: 'filter', level: 'local', year: 2026,
      org: 'Brew Boot Camp Patagonia', generalRef: null,
      name: tr('Brew Boot Camp Patagonia 2026', 'Brew Boot Camp Patagonia 2026', 'Brew Boot Camp Patagonia 2026'),
      source: tr('Resumen del reglamento oficial del Brew Boot Camp Patagonia 2026 (basado en el formato de la World Brewers Cup). Pedí siempre el documento vigente a la organización.',
        'Summary of the official Brew Boot Camp Patagonia 2026 rules (based on the World Brewers Cup format). Always ask the organizers for the current document.',
        'Resumo do regulamento oficial do Brew Boot Camp Patagonia 2026.'),
      url: null,
      summary: tr('Café de filtro en 2 rondas: los 6 competidores hacen el Servicio Obligatorio y los 3 mejores pasan a la final con Servicio Abierto. 3 jueces sensoriales + 1 juez principal. Se suman obligatorio + abierto.',
        'Filter coffee in 2 rounds: all 6 competitors do the Compulsory Service and the top 3 go to the final with Open Service. 3 sensory judges + 1 head judge. Compulsory + open are added up.',
        'Café filtrado em 2 rodadas: 6 competidores no obrigatório e os 3 melhores na final com serviço aberto.'),
      services: [
        { id: 'compulsory', name: tr('Ronda 1 · Servicio Obligatorio', 'Round 1 · Compulsory Service', 'Rodada 1 · Serviço Obrigatório'),
          setupMin: 8, compMin: 7, dqAfterMin: 8, setupDqMin: null, drinks: 3, minVolMl: 140, maxTDS: 2, maxScore: 213, penalty: { perSec: 0.5, max: 30 },
          coffee: tr('Café provisto por la organización (bolsa de 200–300 g antes de la práctica), mismo para todos. Agua provista, sin agregados.', 'Coffee provided by the organizers (200–300 g bag before practice), same for everyone. Provided water, nothing added.', 'Café e água fornecidos.'),
          notes: [
            tr('Sin presentación: trabajás en silencio y no preparás en la mesa de jueces.', 'No presentation: work quietly and don’t brew at the judges’ table.', 'Sem apresentação.'),
            tr('Molés con tu molino manual (presentado y autorizado por el juez principal) durante la preparación o la competencia.', 'You grind with your own hand grinder (approved by the head judge) during setup or competition.', 'Moa com seu moedor manual aprovado.'),
            tr('Al terminar, servís ~100 ml de agua de tu pava en la taza que te dan y esperás para limpiar.', 'When done, pour ~100 ml of water from your kettle into the given cup and wait before cleaning.', 'Ao terminar, sirva ~100 ml de água da chaleira.'),
            tr('Tazas estandarizadas de 200–300 ml provistas.', 'Standardized 200–300 ml cups provided.', 'Xícaras padronizadas fornecidas.')
          ] },
        { id: 'open', name: tr('Final · Servicio Abierto', 'Final · Open Service', 'Final · Serviço Aberto'),
          setupMin: 8, compMin: 10, dqAfterMin: 11, setupDqMin: 9, drinks: 3, minVolMl: 100, maxTDS: 2, maxScore: 411, penalty: { perSec: 0.5, max: 30 },
          coffee: tr('Tu propio café en grano y, si querés, tu propia agua (avisá al juez principal y llevá cómo calentarla).', 'Your own whole-bean coffee and, optionally, your own water (tell the head judge and bring a way to heat it).', 'Seu próprio café e, se quiser, sua água.'),
          notes: [
            tr('Presentación obligatoria: experiencia sensorial, atención al detalle y conocimiento de café y extracción.', 'Presentation required: sensory experience, attention to detail and coffee & brewing knowledge.', 'Apresentação obrigatória.'),
            tr('Decí "tiempo" con la mano levantada para cortar el reloj.', 'Raise your hand and say "time" to stop the clock.', 'Diga "tempo" com a mão levantada.'),
            tr('Si usás tu agua: 2 muestras de ~100 ml (ambiente y caliente) al terminar la preparación.', 'If using your water: 2 samples of ~100 ml (room temp and hot) at the end of setup.', 'Se usar sua água: 2 amostras de ~100 ml.')
          ] }
      ],
      water: { tds: [50, 125], hardness: [17, 85], alkalinity: 40, ph: [6.5, 7.5], sodium: 10 },
      electricalMax: 2, electricalNotice: tr('Avisar con 72 h de anticipación (consumo y características).', 'Notify 72 h in advance (power use and specs).', 'Avisar com 72 h de antecedência.'),
      roast: tr('Café del obligatorio: tueste medio a medio-claro, lavado, tostado hasta 7 días antes.', 'Compulsory coffee: medium to medium-light, washed, roasted up to 7 days before.', 'Café do obrigatório: torra média, lavado, até 7 dias.'),
      bring: BREWERS_BRING, optional: BREWERS_OPTIONAL, forbidden: BREWERS_FORBIDDEN,
      scoring: BREWERS_SCORING,
      dq: [
        tr('Empezar a extraer antes de que arranque tu tiempo.', 'Starting extraction before your time starts.', 'Começar a extrair antes do tempo.'),
        tr('No servir dentro de los 8 min (obligatorio) u 11 min (abierto); pasarte de 9 min de preparación en el abierto.', 'Not serving within 8 min (compulsory) or 11 min (open); exceeding 9 min of setup in open.', 'Não servir em 8 min (obrigatório) ou 11 min (aberto).'),
        tr('Usar el celular para comunicarte; recibir coaching o cosas de otros en el escenario.', 'Using your phone to communicate; receiving coaching or items from others on stage.', 'Usar o celular para se comunicar; coaching no palco.'),
        tr('Faltar a la reunión de orientación sin avisar o no estar 30 min antes.', 'Missing the orientation meeting without notice or not being there 30 min before.', 'Faltar à reunião sem avisar ou chegar tarde.'),
        tr('Hacer "presentación" en el servicio obligatorio.', 'Presenting during the Compulsory Service.', 'Apresentar no serviço obrigatório.')
      ],
      tips: BREWERS_TIPS
    },
    {
      id: 'wbrc-2026', kind: 'brewers', recipe: 'filter', level: 'world', year: 2026,
      org: 'World Coffee Championships (SCA)', generalRef: 'wcc-general-2027',
      name: tr('World Brewers Cup 2026', 'World Brewers Cup 2026', 'World Brewers Cup 2026'),
      source: tr('Resumen propio del reglamento oficial 2026 de la World Brewers Cup (© SCA). Verificá el documento vigente.', 'Own summary of the official 2026 World Brewers Cup rules (© SCA). Check the current document.', 'Resumo próprio do regulamento oficial 2026 (© SCA).'),
      url: 'https://wcc.coffee/s/2026-World-Brewers-Cup-Rules-and-Regulations.pdf',
      summary: tr('Hasta 38 competidores: Ronda 1 (abierto) → 12 semifinalistas (obligatorio) → 6 finalistas (abierto, con el puntaje del obligatorio sumado). Con más de 38: Ronda 1 → 6 a la final (abierto + obligatorio).',
        'Up to 38 competitors: Round 1 (open) → 12 semi-finalists (compulsory) → 6 finalists (open, compulsory score carried over). Over 38: Round 1 → top 6 to the final (open + compulsory).',
        'Até 38: Rodada 1 (aberto) → 12 semifinalistas (obrigatório) → 6 finalistas (aberto).'),
      services: [
        { id: 'open', name: tr('Servicio Abierto', 'Open Service', 'Serviço Aberto'),
          setupMin: 8, compMin: 10, dqAfterMin: 11, setupDqMin: 9, drinks: 3, minVolMl: 120, maxTDS: 2, maxScore: 411, penalty: { perSec: 0.5, max: 30 },
          coffee: tr('Tu café y opcionalmente tu agua (2 muestras de ~100 ml al terminar la preparación). Agua caliente oficial a 96–98,5 °C.', 'Your coffee and optionally your water (2 samples of ~100 ml at end of setup). Official hot water at 96–98.5 °C.', 'Seu café e opcionalmente sua água.'),
          notes: [
            tr('Avisos de tiempo en la preparación: 5, 3, 1 y 0:30 min.', 'Setup time warnings: 5, 3, 1 and 0:30 min.', 'Avisos aos 5, 3, 1 e 0:30 min.'),
            tr('Molino: el oficial del sponsor o uno idéntico; podés ajustar molienda y velocidad, no modificarlo.', 'Grinder: the sponsored one or an identical model; you may adjust grind and speed, not modify it.', 'Moedor: o oficial ou idêntico.')
          ] },
        { id: 'compulsory', name: tr('Servicio Obligatorio', 'Compulsory Service', 'Serviço Obrigatório'),
          setupMin: 8, compMin: 7, dqAfterMin: 8, setupDqMin: null, drinks: 3, minVolMl: 180, maxTDS: 2, maxScore: 213, penalty: { perSec: 0.5, max: 30 },
          coffee: tr('Mismo café (bolsa de 350 g antes de la práctica), mismo molino, agua y tazas para todos.', 'Same coffee (350 g bag before practice), grinder, water and cups for everyone.', 'Mesmo café (350 g), moedor, água e xícaras.'),
          notes: [
            tr('Sin presentación y sin preparar en la mesa de jueces.', 'No presentation and no brewing at the judges’ table.', 'Sem apresentação.'),
            tr('Solo agua del sponsor, sin agregados.', 'Sponsor water only, nothing added.', 'Só água do patrocinador.')
          ] }
      ],
      water: { tds: [50, 125], hardness: [17, 85], alkalinity: 40, ph: [6.5, 7.5], sodium: 10, temp: [96, 98.5] },
      electricalMax: 2, electricalNotice: null,
      roast: null,
      bring: BREWERS_BRING,
      optional: [tr('Al menos 2 kg extra de tu café para servir al público', 'At least 2 kg extra of your coffee for attendees', 'Ao menos 2 kg extras para o público')].concat(BREWERS_OPTIONAL.slice(0, 9), [tr('Material impreso (visuales)', 'Printed visuals', 'Material impresso')]),
      forbidden: BREWERS_FORBIDDEN,
      scoring: BREWERS_SCORING,
      dq: [
        tr('Empezar a extraer antes de tu tiempo.', 'Starting extraction before your time.', 'Extrair antes do tempo.'),
        tr('No servir en 11 min (abierto) u 8 min (obligatorio); más de 9 min de preparación en el abierto.', 'Not serving within 11 min (open) or 8 min (compulsory); over 9 min of setup in open.', 'Não servir em 11 min (aberto) ou 8 min (obrigatório).'),
        tr('Dispositivos con acción mecánica eléctrica (solo manuales, gravedad o la del propio método).', 'Devices with electric mechanical action (manual, gravity or brew-driven only).', 'Dispositivos elétricos mecânicos.'),
        tr('Coaching o ayuda de otros en el escenario.', 'Coaching or outside help on stage.', 'Coaching no palco.')
      ],
      tips: BREWERS_TIPS
    },
    {
      id: 'wbc-2026', kind: 'barista', recipe: 'espresso', level: 'world', year: 2026,
      org: 'World Coffee Championships (SCA)', generalRef: 'wcc-general-2027',
      name: tr('World Barista Championship 2026', 'World Barista Championship 2026', 'World Barista Championship 2026'),
      source: tr('Resumen propio del reglamento oficial 2026 del World Barista Championship (© SCA). Verificá el documento vigente.', 'Own summary of the official 2026 WBC rules (© SCA). Check the current document.', 'Resumo próprio do regulamento oficial 2026 (© SCA).'),
      url: 'https://wcc.coffee/rules-regulations',
      summary: tr('Ronda 1 → semifinal (15 mejores + 1 comodín del Team Bar) → final (6). Los puntajes no se arrastran. 4 jueces sensoriales, 1 técnico (Ronda 1) y 1 principal.',
        'Round 1 → semi-final (top 15 + 1 Team Bar wild card) → final (6). Scores don’t carry over. 4 sensory judges, 1 technical (Round 1) and 1 head judge.',
        'Rodada 1 → semifinal (15 + 1 coringa) → final (6).'),
      services: [
        { id: 'main', name: tr('Rutina en el escenario', 'Stage routine', 'Rotina no palco'),
          tableSetMin: 7, setupMin: 15, compMin: 15, cleanupMin: 7, dqAfterMin: 16, setupDqMin: 16, drinks: 12, minVolMl: null, maxTDS: null, maxScore: null, penalty: { perSec: 1, max: 60 },
          drinksText: tr('4 espressos + 4 bebidas con leche + 4 bebidas de autor (una de cada una por juez). Terminá una categoría antes de empezar otra.', '4 espressos + 4 milk beverages + 4 signature beverages (one of each per judge). Finish a category before starting the next.', '4 espressos + 4 bebidas com leite + 4 bebidas autorais.'),
          coffee: tr('Tu café. Máquina y molinos del sponsor (máx. 2 molinos; el propio debe ser idéntico al oficial).', 'Your coffee. Sponsor machine and grinders (max 2 grinders; your own must be identical).', 'Seu café. Máquina e moedores do patrocinador.'),
          notes: [
            tr('Espresso: ~30 ml, extracción continua de un pico de portafiltro doble, tiempos dentro de 3 s entre sí, con crema; se sirve con cuchara, servilleta y agua.', 'Espresso: ~30 ml, continuous extraction from one spout of a double portafilter, shot times within 3 s, crema present; served with spoon, napkin and water.', 'Espresso: ~30 ml, tempos com 3 s de variação.'),
            tr('Bebida con leche: 1 shot + leche (animal o vegetal, sin agregados); mostrar el envase original si lo piden.', 'Milk beverage: 1 shot + milk (dairy or plant, nothing added); show original packaging on request.', 'Bebida com leite: 1 shot + leite.'),
            tr('Bebida de autor: al menos 4 shots en total (uno por bebida), sin alcohol; declarar todos los ingredientes.', 'Signature: at least 4 shots in total (one per drink), no alcohol; disclose all ingredients.', 'Autoral: ao menos 4 shots, sem álcool.'),
            tr('Máquina a 90,5–96 °C y 8,5–9,5 bar, no se puede tocar la configuración.', 'Machine at 90.5–96 °C and 8.5–9.5 bar, settings can’t be changed.', 'Máquina 90,5–96 °C e 8,5–9,5 bar.')
          ] }
      ],
      water: null, electricalMax: 2, electricalNotice: tr('Declararlos al organizador antes de llegar; los de batería no tienen límite.', 'Declare them to the organizer before arriving; battery items are unlimited.', 'Declarar antes; a bateria sem limite.'),
      roast: null,
      bring: [
        tr('Tu café', 'Your coffee', 'Seu café'), tr('Tamper', 'Tamper', 'Tamper'), tr('Vasitos de shot', 'Shot glasses', 'Copinhos de shot'), tr('Jarras de vaporizar', 'Steaming pitchers', 'Jarras'),
        tr('Tazas, platos y cucharas', 'Cups, saucers and spoons', 'Xícaras, pires e colheres'), tr('Servilletas', 'Napkins', 'Guardanapos'),
        tr('Vasos y jarra de agua para los jueces', 'Judges’ water glasses and container', 'Copos e jarra de água'), tr('Paños y elementos de limpieza', 'Cloths and cleaning supplies', 'Panos e limpeza'),
        tr('Bandejas', 'Trays', 'Bandejas'), tr('Equipo e ingredientes de la bebida de autor (con envases originales)', 'Signature beverage equipment and ingredients (original packaging)', 'Equipamento e ingredientes da autoral')
      ],
      optional: [tr('Tu leche (hay leches del WBC)', 'Your own milk (WBC milks available)', 'Seu leite'), tr('Accesorios para la mesa de jueces', 'Judges’ table accessories', 'Acessórios para a mesa'), tr('Hasta 2 equipos eléctricos extra', 'Up to 2 extra electrical items', 'Até 2 elétricos extras')],
      forbidden: [
        tr('Alcohol o derivados en la bebida de autor', 'Alcohol or by-products in the signature beverage', 'Álcool na autoral'),
        tr('Líquidos o ingredientes arriba de la máquina; agua en tazas sobre la máquina', 'Liquids or ingredients on top of the machine; water in cups on the machine', 'Líquidos sobre a máquina'),
        tr('Carrito en el escenario durante la rutina', 'Cart on stage during the routine', 'Carrinho no palco'),
        tr('Banderas; logos sin aprobar', 'Flags; unapproved logos', 'Bandeiras; logos não aprovados'),
        tr('Servir a los jueces otra agua que no sea la provista', 'Serving judges any water other than the provided one', 'Outra água aos juízes')
      ],
      scoring: [
        tr('Escalas: sí/no, precisión 0–3, impresión 0–3 y experiencia 0–6 (medios puntos desde 1); algunas ×2 o ×4.', 'Scales: yes/no, accuracy 0–3, impression 0–3 and experience 0–6 (half points from 1); some ×2 or ×4.', 'Escalas: sim/não, 0–3 e 0–6.'),
        tr('Ronda 1: planilla técnica + 4 sensoriales − penalizaciones. Semi y final: 4 sensoriales + gestión de estación y limpieza (juez principal).', 'Round 1: technical + 4 sensory sheets − penalties. Semi & final: 4 sensory + station management and cleanliness (head judge).', 'Rodada 1: técnica + sensoriais.'),
        tr('Desempate: espressos → bebidas con leche → impresión general.', 'Tie-break: espressos → milk beverages → total impression.', 'Desempate: espresso → leite → impressão.')
      ],
      dq: [
        tr('Pasarte de 16 min (preparación o rutina).', 'Going over 16 min (setup or routine).', 'Passar de 16 min.'),
        tr('Mezclar el orden de categorías.', 'Breaking the category order.', 'Misturar a ordem das categorias.'),
        tr('Tocar la configuración de la máquina; molinos no idénticos; equipos sin aprobar.', 'Changing machine settings; non-identical grinders; unapproved equipment.', 'Alterar a máquina; moedores não idênticos.'),
        tr('Coaching, ayuda o cosas entregadas por otros en el escenario.', 'Coaching, help or items handed by others on stage.', 'Coaching ou ajuda no palco.'),
        tr('No estar listo al inicio del armado de mesa.', 'Not being ready at the start of table set.', 'Não estar pronto no início.')
      ],
      tips: [
        tr('Escribí tu guion por categoría y cronometralo: la penalización es 1 punto por segundo.', 'Script each course and time it: the penalty is 1 point per second.', 'Roteirize e cronometre.'),
        tr('Ensayá los 44 min completos: 7 de mesa, 15 de preparación, 15 de rutina y 7 de limpieza.', 'Rehearse the full 44 min: 7 table set, 15 prep, 15 routine and 7 clean-up.', 'Ensaie os 44 min.'),
        tr('Mantené los tiempos de extracción dentro de 3 s entre shots.', 'Keep shot times within 3 s of each other.', 'Tempos dentro de 3 s.')
      ]
    },
    {
      id: 'wlac-2026', kind: 'latte', recipe: 'latte', level: 'world', year: 2026,
      org: 'World Coffee Championships (SCA)', generalRef: 'wcc-general-2027',
      name: tr('World Latte Art Championship 2026', 'World Latte Art Championship 2026', 'World Latte Art Championship 2026'),
      source: tr('Resumen propio del reglamento oficial 2026 del World Latte Art Championship (© SCA). Verificá el documento vigente.', 'Own summary of the official 2026 WLAC rules (© SCA). Check the current document.', 'Resumo próprio do regulamento oficial 2026 (© SCA).'),
      url: 'https://wcc.coffee/s/2026-World-Latte-Art-Championship-Rules-and-Regulations.pdf',
      summary: tr('Hasta 35 competidores: preliminar (escenario + Art Bar) → semifinal (12) → final (6). Con más de 35 puede ser preliminar → final. El Art Bar se vota con el público y no suma al título, pero es obligatorio.',
        'Up to 35: preliminary (stage + Art Bar) → semi-final (12) → final (6). Over 35 it may be preliminary → final. The Art Bar is a public vote and doesn’t count for the title, but it’s mandatory.',
        'Até 35: preliminar → semifinal (12) → final (6). Art Bar obrigatório.'),
      services: [
        { id: 'prelim', name: tr('Preliminar · escenario', 'Preliminary · stage', 'Preliminar · palco'), setupMin: 3, compMin: 8, dqAfterMin: 10, drinks: 4, penalty: { perSec: 1, max: null },
          drinksText: tr('2 lattes de vertido libre iguales + 2 lattes de diseño iguales.', '2 matching free-pour lattes + 2 matching designer lattes.', '2 free-pour + 2 designer iguais.') },
        { id: 'artbar', name: tr('Preliminar · Art Bar', 'Preliminary · Art Bar', 'Preliminar · Art Bar'), setupMin: 5, compMin: 5, dqAfterMin: 5, drinks: 1, penalty: null,
          drinksText: tr('1 latte de tu diseño (vertido libre y/o grabado, decoración con moderación). Tiene que estar presentado a los 5 min.', '1 latte of your own design (free pour and/or etching, moderate decoration). It must be presented by 5 min.', '1 latte de design próprio, até 5 min.') },
        { id: 'semi', name: tr('Semifinal', 'Semi-final', 'Semifinal'), setupMin: 3, compMin: 11, dqAfterMin: 13, drinks: 6, penalty: { perSec: 1, max: null },
          drinksText: tr('2 pares de lattes de vertido libre + 2 lattes de diseño iguales.', '2 sets of free-pour lattes + 2 matching designer lattes.', '2 pares free-pour + 2 designer.') },
        { id: 'final', name: tr('Final', 'Final', 'Final'), setupMin: 3, compMin: 10, dqAfterMin: 12, drinks: 6, penalty: { perSec: 1, max: null },
          drinksText: tr('4 lattes de vertido libre (2 pares) + 2 macchiatos de vertido libre iguales.', '4 free-pour lattes (2 sets) + 2 matching free-pour macchiatos.', '4 lattes free-pour + 2 macchiatos.') }
      ],
      water: null, electricalMax: 0, electricalNotice: tr('Solo equipos a batería (balanza, timer).', 'Battery-powered items only (scale, timer).', 'Só a bateria.'),
      roast: tr('Café provisto: 14–20 días de tueste, medio a medio-oscuro. Leche provista (a elegir entre opciones), sin agregados ni hielo.', 'Provided coffee: 14–20 days off roast, medium to medium-dark. Provided milk (choose from options), no additives or ice.', 'Café fornecido: 14–20 dias, médio. Leite fornecido.'),
      bring: [tr('Tamper', 'Tamper', 'Tamper'), tr('Vasitos de shot', 'Shot glasses', 'Copinhos'), tr('Jarras de vaporizar', 'Steaming pitchers', 'Jarras'), tr('Foto impresa de cada diseño (marcada "Free-Pour" o "Designer")', 'Printed photo of each pattern (labelled "Free-Pour" or "Designer")', 'Foto impressa de cada desenho'), tr('Paños limpios (mínimo 2) y cepillos', 'Clean cloths (at least 2) and brushes', 'Panos limpos (mín. 2)')],
      optional: [tr('Platos y cucharas', 'Saucers and spoons', 'Pires e colheres'), tr('Herramientas para diseño (grabado)', 'Designer tools (etching)', 'Ferramentas de design'), tr('Bandejas o carrito', 'Trays or cart', 'Bandejas'), tr('Balanza y timer a batería', 'Battery scale and timer', 'Balança e timer a bateria')],
      forbidden: [tr('Grabar o decorar los de vertido libre', 'Etching or decorating free-pour drinks', 'Gravar free-pour'), tr('Colorante o sabor dentro de la bebida', 'Colouring or flavouring inside the drink', 'Corante dentro da bebida'), tr('Cambiar la configuración de la máquina', 'Changing machine settings', 'Alterar a máquina'), tr('Líquidos arriba de la máquina', 'Liquids on the machine', 'Líquidos na máquina')],
      scoring: [
        tr('2 jueces visuales: dos bebidas iguales a la foto (×4), superficie, contraste, armonía, dificultad lograda, atractivo (×4), hospitalidad, uso del espacio e impresión general (×4).', '2 visual judges: matching drinks vs photo (×4), surface, contrast, harmony, difficulty achieved, appeal (×4), hospitality, use of space and overall impression (×4).', '2 juízes visuais.'),
        tr('Juez principal: higiene, orden al inicio y al final, y técnica con la máquina (dosis, tampeo, molino, vaporizado).', 'Head judge: hygiene, tidiness at start and end, and machine technique (dosing, tamping, grinder, steaming).', 'Juiz principal: higiene e técnica.'),
        tr('Extracción mínima: 20 s para lattes y 15 s para macchiatos (máquinas semiautomáticas).', 'Minimum extraction: 20 s for lattes and 15 s for macchiatos (semi-automatic machines).', 'Extração mínima 20 s / 15 s.')
      ],
      dq: [tr('Pasarte 2 min o más del tiempo.', 'Going 2 min or more over time.', 'Passar 2 min do tempo.'), tr('Coaching o ayuda en el escenario.', 'Coaching or help on stage.', 'Coaching.'), tr('No participar del Art Bar.', 'Not taking part in the Art Bar.', 'Não participar do Art Bar.'), tr('Orden de bebidas equivocado (0 total) o diseño distinto a la foto (0 en esa categoría).', 'Wrong drink order (0 overall) or pattern different from the photo (0 in that category).', 'Ordem errada ou desenho diferente da foto.')],
      tips: [tr('Practicá cada diseño en las tazas oficiales (latte 190–300 ml; macchiato 74–130 ml).', 'Practice each pattern in the official cups (latte 190–300 ml; macchiato 74–130 ml).', 'Pratique nas xícaras oficiais.'), tr('Imprimí las fotos con el diseño que realmente vas a hacer.', 'Print photos of the pattern you’ll actually pour.', 'Imprima as fotos reais.')]
    },
    {
      id: 'wctc-2026', kind: 'tasters', recipe: 'none', level: 'world', year: 2026,
      org: 'World Coffee Championships (SCA)', generalRef: 'wcc-general-2027',
      name: tr('World Cup Tasters Championship 2026', 'World Cup Tasters Championship 2026', 'World Cup Tasters Championship 2026'),
      source: tr('Resumen propio del reglamento oficial 2026 del World Cup Tasters (© SCA). Verificá el documento vigente.', 'Own summary of the official 2026 WCTC rules (© SCA). Check the current document.', 'Resumo próprio do regulamento oficial 2026 (© SCA).'),
      url: 'https://worldcoffeechampionships.squarespace.com/s/2026-WCTC-Rules-and-Regulations.pdf',
      summary: tr('Cata por triangulación: en cada set hay 3 tazas, 2 iguales y 1 distinta. Ronda 1 → semifinal (8) → final (4); puede haber cuartos. Gana quien acierta más; si empatan, el más rápido.',
        'Triangulation cupping: each set has 3 cups, 2 identical and 1 odd. Round 1 → semi-final (8) → final (4); there may be quarter-finals. Most correct wins; ties go to the fastest.',
        'Triangulação: 3 xícaras, 2 iguais e 1 diferente. Ganha quem acerta mais.'),
      services: [
        { id: 'round', name: tr('Cada ronda', 'Each round', 'Cada rodada'), setupMin: null, compMin: 8, dqAfterMin: 8, drinks: 8, penalty: null,
          drinksText: tr('8 triangulaciones en hasta 8 min. Avisos a los 4, 3, 2 y 1 min y a los 30 s. Levantás la mano y decís "tiempo".', '8 triangulations in up to 8 min. Warnings at 4, 3, 2 and 1 min and 30 s. Raise your hand and say "time".', '8 triangulações em até 8 min.') }
      ],
      water: null, electricalMax: null, electricalNotice: null,
      roast: tr('Cafés tostados hasta 14 días antes, medio a claro, mismo grado y misma molienda; preparados en cafetera de filtro a 92–96 °C (50–60 g/L) y servidos a 80–85 °C, 75–150 ml por taza.', 'Coffees roasted up to 14 days before, medium to light, same degree and grind; batch-brewed at 92–96 °C (50–60 g/L) and held at 80–85 °C, 75–150 ml per cup.', 'Cafés até 14 dias, torra média a clara.'),
      bring: [tr('Tu cuchara de cata', 'Your own tasting spoon', 'Sua colher')],
      optional: [tr('Escupidera y jarra de agua propias (máx. 1 L) si el sponsor no las da', 'Own spit cup and water container (max 1 L) if the sponsor doesn’t provide them', 'Cuspideira e jarra próprias')],
      forbidden: [tr('Levantar otras tazas que no sean las elegidas', 'Lifting cups other than your selections', 'Levantar outras xícaras'), tr('Acercarte a la mesa antes de que arranque el tiempo (quedate a 1 m)', 'Approaching the table before time starts (stay 1 m back)', 'Aproximar-se antes do tempo'), tr('Entrar a la zona de preparación del café', 'Entering the coffee preparation area', 'Entrar na preparação')],
      scoring: [tr('Probá al menos 2 de las 3 tazas de cada set y empujá la distinta del todo sobre la línea: después no se puede mover.', 'Taste at least 2 of the 3 cups in each set and push the odd one fully over the line: it can’t be moved again.', 'Prove 2 de 3 e empurre a diferente.'), tr('Los puntajes no pasan de una ronda a otra.', 'Scores don’t carry over between rounds.', 'Pontuações não passam.')],
      dq: [tr('Llegar tarde (estar 30 min antes).', 'Arriving late (be there 30 min before).', 'Chegar tarde.'), tr('Coaching durante la ronda.', 'Coaching during the round.', 'Coaching.')],
      tips: [tr('Entrená triangulaciones con cafés del mismo tueste y molienda, cronometrando 8 min.', 'Train triangulations with coffees of the same roast and grind, timing 8 min.', 'Treine triangulações em 8 min.'), tr('Definí un orden fijo para recorrer los sets y no volver atrás.', 'Use a fixed order through the sets and don’t go back.', 'Use uma ordem fixa.')]
    },
    {
      id: 'cic-2026', kind: 'ibrik', recipe: 'ibrik', level: 'world', year: 2026,
      org: 'World Coffee Championships (SCA)', generalRef: 'wcc-general-2027',
      name: tr('Cezve/Ibrik Championship 2026', 'Cezve/Ibrik Championship 2026', 'Cezve/Ibrik Championship 2026'),
      source: tr('Resumen propio del reglamento oficial 2026 del Cezve/Ibrik Championship (© SCA). Verificá el documento vigente.', 'Own summary of the official 2026 CIC rules (© SCA). Check the current document.', 'Resumo próprio do regulamento oficial 2026 (© SCA).'),
      url: 'https://worldcoffeechampionships.squarespace.com/s/2026-Cezve-Ibrik-Championship-Rules-and-Regulations.pdf',
      summary: tr('Ronda 1 → final (la mitad pasa con 6–12 competidores; máximo 6). 2 jueces sensoriales, 1 técnico y 1 principal. Los puntajes no se arrastran.', 'Round 1 → final (half advance with 6–12 competitors; max 6). 2 sensory, 1 technical and 1 head judge. Scores don’t carry over.', 'Rodada 1 → final (máx. 6).'),
      services: [
        { id: 'main', name: tr('Rutina', 'Routine', 'Rotina'), setupMin: 15, compMin: 15, cleanupMin: 6, dqAfterMin: 16, drinks: 4, penalty: { perSec: 1, max: 60 },
          drinksText: tr('2 cezve simples iguales (solo agua y café, en taza tradicional de 50–110 ml llena hasta 5–10 mm del borde) + 2 cezve de autor (al menos una cezve completa por bebida). Terminá una categoría antes de la otra.', '2 matching simple cezves (water and coffee only, in a 50–110 ml traditional cup filled to 5–10 mm below the rim) + 2 signature cezves (at least one full cezve per drink). Finish one category before the other.', '2 simples + 2 autorais.') }
      ],
      water: null, electricalMax: 2, electricalNotice: tr('Declararlos antes al Event Manager.', 'Declare them to the Event Manager in advance.', 'Declarar antes.'),
      roast: tr('Molés en el escenario; el molino oficial se usa para el café principal en al menos una categoría (máx. 2 molinos). Fuente de calor externa (hay hovoli o arena; podés llevar la tuya si el lugar lo permite). En la final, una categoría con la arena/hovoli del sponsor.', 'Grind on stage; the official grinder is used for the main coffee in at least one category (max 2 grinders). External heat source (hovoli or sand provided; you may bring your own if the venue allows). In the final, one category on the sponsor’s sand/hovoli.', 'Moa no palco; fonte de calor externa.'),
      bring: [tr('Cezves / ibriks', 'Cezves / ibriks', 'Cezves'), tr('Tu café (práctica y competencia)', 'Your coffee (practice and competition)', 'Seu café'), tr('Tazas y platos', 'Cups and saucers', 'Xícaras e pires'), tr('Utensilios', 'Utensils', 'Utensílios'), tr('Equipo e ingredientes de la bebida de autor (con envases)', 'Signature equipment and ingredients (with packaging)', 'Equipamento da autoral'), tr('Servilletas, vasos y agua para 2 jueces', 'Napkins, glasses and water for 2 judges', 'Guardanapos, copos e água'), tr('Al menos 3 paños limpios', 'At least 3 clean cloths', 'Ao menos 3 panos'), tr('Bandejas y accesorios de mesa', 'Trays and table accessories', 'Bandejas')],
      optional: [tr('Tu molino', 'Your own grinder', 'Seu moedor'), tr('Hasta 2 equipos eléctricos extra', 'Up to 2 extra electrical items', 'Até 2 elétricos')],
      forbidden: [tr('Fuente de calor no autorizada', 'Unsanctioned heat source', 'Fonte de calor não autorizada'), tr('Moler algo que no sea café en el molino oficial', 'Grinding anything but coffee in the official grinder', 'Moer outra coisa'), tr('Sustancias ilegales en la bebida de autor', 'Illegal substances in the signature drink', 'Substâncias ilegais')],
      scoring: [tr('Total = planillas técnicas + sensoriales − penalizaciones. Escalas sí/no, 0–3 y 0–6.', 'Total = technical + sensory sheets − penalties. Yes/no, 0–3 and 0–6 scales.', 'Total = técnica + sensorial.'), tr('Técnica: limpieza, que los tiempos de preparación coincidan, y desperdicio de hasta 5 g por categoría.', 'Technical: cleanliness, matching brew times, and up to 5 g waste per category.', 'Técnica: limpeza, tempos e desperdício.'), tr('Desempate: cezve simple → total sensorial → impresión total.', 'Tie-break: simple cezve → total sensory → total impression.', 'Desempate: simples → sensorial.')],
      dq: [tr('Pasarte de 16 min.', 'Going over 16 min.', 'Passar de 16 min.'), tr('Llegar tarde al inicio de la preparación.', 'Arriving late to setup start.', 'Chegar tarde.'), tr('Coaching o ayuda en el escenario.', 'Coaching or help on stage.', 'Coaching.')],
      tips: [tr('Medí el tiempo de cada cezve: el juez técnico compara que coincidan.', 'Time each cezve: the technical judge checks they match.', 'Cronometre cada cezve.')]
    },
    {
      id: 'wcigs-2026', kind: 'spirits', recipe: 'espresso', level: 'world', year: 2026,
      org: 'World Coffee Championships (SCA)', generalRef: 'wcc-general-2027',
      name: tr('World Coffee in Good Spirits 2026', 'World Coffee in Good Spirits 2026', 'World Coffee in Good Spirits 2026'),
      source: tr('Resumen propio del reglamento oficial 2026 del World Coffee in Good Spirits (© SCA). Verificá el documento vigente.', 'Own summary of the official 2026 WCIGS rules (© SCA). Check the current document.', 'Resumo próprio do regulamento oficial 2026 (© SCA).'),
      url: 'https://wcc.coffee/rules-regulations',
      summary: tr('Preliminar (Spirit Bar + escenario) → final (6 mejores). Los puntajes no se arrastran. Café con alcohol: Irish coffee y tragos de autor.', 'Preliminary (Spirit Bar + stage) → final (top 6). Scores don’t carry over. Coffee and spirits: Irish coffee and designer drinks.', 'Preliminar → final (6).'),
      services: [
        { id: 'spiritbar', name: tr('Preliminar · Spirit Bar', 'Preliminary · Spirit Bar', 'Preliminar · Spirit Bar'), setupMin: 5, compMin: 6, dqAfterMin: 7, drinks: 2, penalty: { perSec: 0.25, max: 15 },
          drinksText: tr('2 tragos iguales de café + alcohol con un ingrediente sorpresa del sponsor (mínimo 10 ml en cada uno).', '2 identical coffee + spirit drinks with a mystery sponsor ingredient (at least 10 ml in each).', '2 drinks iguais com ingrediente surpresa.') },
        { id: 'stage', name: tr('Preliminar · Escenario', 'Preliminary · Stage', 'Preliminar · Palco'), setupMin: 10, compMin: 10, dqAfterMin: 11, drinks: 4, penalty: { perSec: 1, max: 60 },
          drinksText: tr('2 tragos de autor calientes iguales + 2 fríos iguales, con el alcohol del sponsor; al menos un par con la máquina de espresso provista.', '2 matching hot designer drinks + 2 matching cold ones, with the sponsored spirit; at least one set using the provided espresso machine.', '2 quentes + 2 frios iguais.') },
        { id: 'final', name: tr('Final', 'Final', 'Final'), setupMin: 10, compMin: 10, dqAfterMin: 11, drinks: 4, penalty: { perSec: 1, max: 60 },
          drinksText: tr('2 Irish coffee iguales (solo café, whisky, azúcar y crema sin sabor, en los vasos provistos de hasta 240 ml) + 2 tragos de autor iguales.', '2 matching Irish coffees (only coffee, whiskey, sugar and unflavored cream, in the provided glasses up to 240 ml) + 2 matching designer drinks.', '2 Irish coffees + 2 autorais.') }
      ],
      water: null, electricalMax: 2, electricalNotice: tr('Avisar antes; los adaptadores corren por tu cuenta.', 'Notify in advance; adapters are your responsibility.', 'Avisar antes.'),
      roast: null,
      bring: [tr('Tu café', 'Your coffee', 'Seu café'), tr('Alcoholes (salvo los del sponsor) e ingredientes', 'Spirits (other than sponsored) and ingredients', 'Destilados e ingredientes'), tr('Tu azúcar (o miel / almíbar sin sabor)', 'Your sugar (or honey / unflavored syrup)', 'Seu açúcar'), tr('Tamper, vasitos de shot y jarras', 'Tamper, shot glasses and pitchers', 'Tamper, copinhos e jarras'), tr('Cristalería para la preliminar', 'Glassware for the preliminary', 'Copos para a preliminar'), tr('Utensilios, paños, limpieza y bandejas', 'Utensils, cloths, cleaning and trays', 'Utensílios e limpeza')],
      optional: [tr('Equipo de filtro propio (si no usás la máquina)', 'Own filter brewing gear (if not using the machine)', 'Equipamento de filtro'), tr('Hasta 2 equipos eléctricos extra', 'Up to 2 extra electrical items', 'Até 2 elétricos')],
      forbidden: [tr('Preparar el café antes de la rutina', 'Brewing coffee before the routine', 'Preparar café antes'), tr('Infusionar el alcohol del sponsor', 'Infusing the sponsored spirit', 'Infusionar o destilado'), tr('Líquidos sobre la máquina; modificarla', 'Liquids on the machine; altering it', 'Líquidos na máquina'), tr('Más de 2 molinos o molinos no oficiales', 'More than 2 grinders or non-sponsored grinders', 'Mais de 2 moedores')],
      scoring: [tr('Escala 0–6 con medios puntos. Sabor: temperatura, calidad del café, cuerpo, aplicabilidad comercial, balance, creatividad e impresión general.', '0–6 scale with half points. Taste: temperature, coffee quality, body, commercial applicability, balance, creativity and overall.', 'Escala 0–6.'), tr('Técnico/visual: creatividad, presentación, preparación de café y alcohol, limpieza e higiene.', 'Technical/visual: creativity, presentation, coffee and spirit preparation, cleanliness and hygiene.', 'Técnico/visual.'), tr('Desempate: balance y combinación de sabores → impresión general.', 'Tie-break: balance and flavor combination → overall impression.', 'Desempate: equilíbrio.')],
      dq: [tr('Pasarte de 11 min en el escenario.', 'Going over 11 min on stage.', 'Passar de 11 min.'), tr('Molinos no oficiales o más de 2.', 'Non-sponsored or more than 2 grinders.', 'Moedores não oficiais.'), tr('Coaching; llegar después del horario (45 min antes de la preparación).', 'Coaching; arriving after the required time (45 min before setup).', 'Coaching; chegar tarde.')],
      tips: [tr('En la preliminar, un par caliente y otro frío: si los dos son iguales de temperatura, perdés el sabor del mejor.', 'In the preliminary, one hot set and one cold: if both match in temperature you lose the better set’s taste scores.', 'Um par quente e outro frio.')]
    }
  ];

  const byId = (id) => LIST.find(c => c.id === id) || (id === WCC_GENERAL.id ? WCC_GENERAL : null);
  return { LIST, GENERAL: WCC_GENERAL, byId };
})();
