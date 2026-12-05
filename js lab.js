(function () {
  "use strict";

  var G_CONST = 9.81;
  var R_GAS = 8.314;

  var currentExp = null;
  var animFrameId = null;
  var isRunning = false;
  var labChart = null;
  var chartCanvas = null;
  var simCanvas = null;
  var simCtx = null;
  var simTime = 0;
  var measurementRows = [];
  var lastTs = null;

  var EXPERIMENTS = [
    {
      id: "freefall", category: "mechanics",
      name: "1. Еркін түсу қозғалысы",
      description: "Дененің еркін түсуін зерттеу. Биіктік–уақыт және жылдамдық–уақыт байланысы.",
      purpose: "Еркін түсу кезіндегі үдеуді (g) анықтау және теориялық нәтижемен салыстыру.",
      theory: "Ауа кедергісі ескерілмегенде кез келген дене бірдей үдеумен g ≈ 9.81 м/с² түседі. h = h₀ − g·t²/2, v = g·t.",
      equipment: ["Виртуалды биіктік өлшегіш", "Уақыт секундомері", "Жылдамдық датчигі"],
      procedure: ["Бастапқы биіктікті h₀ параметрімен орнатыңыз.", "'Бастау' батырмасын басыңыз.", "Биіктік пен жылдамдықтың уақытқа тәуелділігін бақылаңыз."],
      formulas: [
        { expr: "h = h₀ − g·t²/2", desc: "h — биіктік (м), h₀ — бастапқы биіктік (м), g — үдеу (м/с²), t — уақыт (с)" },
        { expr: "v = g·t", desc: "v — жылдамдық (м/с)" },
        { expr: "t = √(2h₀/g)", desc: "Жерге түсу уақыты (с)" }
      ],
      params: [
        { id: "height", label: "Бастапқы биіктік h₀", min: 10, max: 200, step: 5, value: 80, unit: "м" },
        { id: "g_val", label: "Еркін түсу үдеуі g", min: 1, max: 25, step: 0.1, value: 9.81, unit: "м/с²" }
      ],
      tableHeaders: ["t (с)", "h (м)", "v (м/с)", "Eₖ (Дж/кг)"],
      chartXLabel: "Уақыт t (с)", chartYLabel: "Биіктік h (м)", chartLabel: "Биіктік h (м)",
      controlQuestions: ["Еркін түсу үдеуі неге тәуелді?", "Вакуумда жеңіл және ауыр дене бірдей жылдамдықпен түсе ме?", "h–t графигі қандай сызық болады?", "v–t графигінің еңісі нені білдіреді?", "Ауа кедергісі нәтижеге қалай әсер етеді?"]
    },
    {
      id: "pendulum", category: "mechanics",
      name: "2. Математикалық маятник",
      description: "Маятниктің тербеліс периодын зерттеу. Жіп ұзындығы мен период байланысы.",
      purpose: "T = 2π√(l/g) формуласын тексеру, g мәнін анықтау.",
      theory: "Математикалық маятник — нүктелік масса жіпке ілінген жүйе. Кішкентай бұрышта T = 2π√(l/g).",
      equipment: ["Виртуалды маятник стенді", "Жіп ұзындығы өлшегіш", "Бұрыш датчигі", "Секундомер"],
      procedure: ["Жіп ұзындығын l параметрімен орнатыңыз.", "Амплитуданы θ₀ параметрімен таңдаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "T = 2π√(l/g)", desc: "T — период (с), l — жіп ұзындығы (м), g — үдеу (м/с²)" },
        { expr: "f = 1/T", desc: "f — жиілік (Гц)" },
        { expr: "θ(t) = θ₀·cos(ωt)", desc: "θ₀ — амплитуда (рад)" }
      ],
      params: [
        { id: "length", label: "Жіп ұзындығы l", min: 0.1, max: 5, step: 0.1, value: 1.0, unit: "м" },
        { id: "amplitude", label: "Амплитуда θ₀", min: 1, max: 15, step: 1, value: 10, unit: "°" }
      ],
      tableHeaders: ["t (с)", "θ (°)", "ω (рад/с)", "T_теор (с)"],
      chartXLabel: "Уақыт t (с)", chartYLabel: "Бұрыш θ (°)", chartLabel: "Бұрыш θ (°)",
      controlQuestions: ["Маятник периоды неге тәуелді?", "Неліктен амплитуда кішкентай болуы керек?", "Айда маятник периоды өзгере ме?", "T–√l графигі қандай болады?", "Резонанс дегеніміз не?"]
    },
    {
      id: "ohm", category: "electro",
      name: "3. Ом заңы",
      description: "Кернеу мен ток арасындағы байланысты зерттеу. I(U) графигі.",
      purpose: "Ом заңын тексеру: I = U/R тәуелділігін эксперименталды анықтау.",
      theory: "Ом заңы: I = U/R. Электр қуаты P = UI = I²R. Джоуль–Ленц заңы: Q = I²Rt.",
      equipment: ["Виртуалды амперметр", "Вольтметр", "Реостат", "Тұрақты кернеу көзі"],
      procedure: ["Кедергі мәнін R параметрімен орнатыңыз.", "'Бастау' батырмасын басыңыз.", "I–U графигінің еңісінен кедергіні анықтаңыз."],
      formulas: [
        { expr: "I = U/R", desc: "I — ток күші (А), U — кернеу (В), R — кедергі (Ом)" },
        { expr: "P = UI = I²R", desc: "P — электр қуаты (Вт)" },
        { expr: "Q = I²Rt", desc: "Q — бөлінетін жылу (Дж)" }
      ],
      params: [
        { id: "resistance", label: "Кедергі R", min: 1, max: 200, step: 1, value: 10, unit: "Ом" },
        { id: "voltage_max", label: "Максималды кернеу", min: 1, max: 100, step: 1, value: 20, unit: "В" }
      ],
      tableHeaders: ["U (В)", "I (А)", "P (Вт)", "Q (Дж)"],
      chartXLabel: "Кернеу U (В)", chartYLabel: "Ток I (А)", chartLabel: "Ток I (А)",
      controlQuestions: ["Ом заңы барлық өткізгіштер үшін орындала ма?", "I–U графигінің еңісі нені білдіреді?", "Кедергі температурадан қалай тәуелді?", "Тізбектей және параллель қосылған кедергілердің айырмашылығы?", "Джоуль–Ленц заңы нені сипаттайды?"]
    },
    {
      id: "gas", category: "thermo",
      name: "4. Газ заңдары (Бойль–Мариотт)",
      description: "Изотермиялық процесте қысым мен көлем байланысын зерттеу.",
      purpose: "Бойль–Мариотт заңын тексеру: pV = const (T = const).",
      theory: "Изотермиялық процесте p₁V₁ = p₂V₂. Идеал газ теңдеуі: pV = nRT.",
      equipment: ["Виртуалды газ камерасы", "Поршень", "Манометр", "Термометр"],
      procedure: ["Газ мөлшерін n параметрімен орнатыңыз.", "Температураны T параметрімен тұрақты ұстаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "pV = const", desc: "p — қысым (Па), V — көлем (м³), T = const" },
        { expr: "p₁V₁ = p₂V₂", desc: "Бойль–Мариотт заңы" },
        { expr: "pV = nRT", desc: "n — моль саны, R = 8.314 Дж/(моль·К)" }
      ],
      params: [
        { id: "n_moles", label: "Газ мөлшері n", min: 0.1, max: 5, step: 0.1, value: 1.0, unit: "моль" },
        { id: "temperature", label: "Температура T", min: 100, max: 1000, step: 10, value: 300, unit: "К" }
      ],
      tableHeaders: ["V (л)", "p (кПа)", "pV (Па·м³)", "T (К)"],
      chartXLabel: "Көлем V (л)", chartYLabel: "Қысым p (кПа)", chartLabel: "Қысым p (кПа)",
      controlQuestions: ["Изотермиялық процесс дегеніміз не?", "p–V графигі қандай сызық болады?", "Температура өссе, p–V гиперболасы қалай өзгереді?", "Идеал газ моделінің шектеулері қандай?", "Бойль–Мариотт заңы қандай жағдайда орындалмайды?"]
    },
    {
      id: "radioactive", category: "nuclear",
      name: "5. Радиоактивті ыдырау",
      description: "Радиоактивті ыдырау заңын зерттеу. N(t) графигін тұрғызу.",
      purpose: "N = N₀·e^(−λt) заңын тексеру және жартылай ыдырау периодын анықтау.",
      theory: "N(t) = N₀·e^(−λt) = N₀·2^(−t/T½). λ = ln2/T½. Белсенділік: A = λN.",
      equipment: ["Виртуалды радиоактивті нүмне", "Гейгер–Мюллер санауышы", "Уақыт өлшегіш"],
      procedure: ["Жартылай ыдырау периодын T½ параметрімен орнатыңыз.", "Бастапқы ядролар санын N₀ параметрімен таңдаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "N = N₀·e^(−λt)", desc: "N — қалған ядролар саны, λ — ыдырау тұрақтысы" },
        { expr: "N = N₀·2^(−t/T½)", desc: "T½ — жартылай ыдырау периоды" },
        { expr: "λ = ln2/T½", desc: "Ыдырау тұрақтысы" }
      ],
      params: [
        { id: "halflife", label: "Жартылай ыдырау периоды T½", min: 1, max: 100, step: 1, value: 10, unit: "жыл" },
        { id: "n0", label: "Бастапқы ядролар саны N₀", min: 10, max: 1000, step: 10, value: 200, unit: "×10⁶" }
      ],
      tableHeaders: ["t (жыл)", "N (×10⁶)", "N/N₀ (%)", "A (×10⁶/жыл)"],
      chartXLabel: "Уақыт t (жыл)", chartYLabel: "Ядролар саны N (×10⁶)", chartLabel: "N (×10⁶)",
      controlQuestions: ["Радиоактивті ыдырау неге кездейсоқ процесс?", "Жартылай ыдырау периоды дегеніміз не?", "N(t) графигі қандай функция болады?", "λ мен T½ арасындағы байланыс?", "Радиоактивтілікті практикада қалай қолданады?"]
    },
    {
      id: "refraction", category: "optics",
      name: "6. Жарықтың сынуы",
      description: "Снелль заңын тексеру. Толық ішкі шағылу шартын зерттеу.",
      purpose: "n₁·sin(α) = n₂·sin(β) заңын тексеру және критикалық бұрышты анықтау.",
      theory: "Снелль заңы: n₁·sin(α) = n₂·sin(β). Толық ішкі шағылу: sin(αc) = n₂/n₁.",
      equipment: ["Виртуалды жарық көзі", "Оптикалық тығыздығы әртүрлі екі орта", "Бұрыш өлшегіш"],
      procedure: ["Бірінші ортаның сыну көрсеткішін n₁ параметрімен орнатыңыз.", "Екінші ортаның сыну көрсеткішін n₂ параметрімен таңдаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "n₁·sin(α) = n₂·sin(β)", desc: "α — түсу бұрышы (°), β — сыну бұрышы (°)" },
        { expr: "sin(αc) = n₂/n₁", desc: "αc — критикалық бұрыш" },
        { expr: "n = c/v", desc: "n — сыну көрсеткіші" }
      ],
      params: [
        { id: "n1", label: "Орта 1 сыну көрсеткіші n₁", min: 1.0, max: 2.5, step: 0.01, value: 1.0, unit: "" },
        { id: "n2", label: "Орта 2 сыну көрсеткіші n₂", min: 1.0, max: 2.5, step: 0.01, value: 1.5, unit: "" }
      ],
      tableHeaders: ["α (°)", "β (°)", "n₁·sin(α)", "n₂·sin(β)"],
      chartXLabel: "Түсу бұрышы α (°)", chartYLabel: "Сыну бұрышы β (°)", chartLabel: "β (°)",
      controlQuestions: ["Снелль заңы қандай физикалық принципке негізделген?", "Толық ішкі шағылу қандай жағдайда болады?", "Оптикалық талшық қалай жұмыс істейді?", "Сыну көрсеткіші неге тәуелді?", "Призма арқылы жарықтың дисперсиясы неге болады?"]
    },
    {
      id: "spring", category: "mechanics",
      name: "7. Серіппелі маятник",
      description: "Серіппелі маятниктің тербеліс периодын зерттеу.",
      purpose: "T = 2π√(m/k) формуласын тексеру.",
      theory: "T = 2π√(m/k). Гук заңы: F = −kx. x(t) = A·cos(ωt), ω = √(k/m).",
      equipment: ["Виртуалды серіппе", "Масса жүгі", "Амплитуда өлшегіш", "Секундомер"],
      procedure: ["Серіппенің қаттылығын k параметрімен орнатыңыз.", "Жүктің массасын m параметрімен таңдаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "T = 2π√(m/k)", desc: "T — период (с), m — масса (кг), k — қаттылық (Н/м)" },
        { expr: "F = −kx", desc: "Гук заңы" },
        { expr: "E = kA²/2", desc: "Тербеліс энергиясы (Дж)" }
      ],
      params: [
        { id: "spring_k", label: "Серіппе қаттылығы k", min: 1, max: 500, step: 1, value: 50, unit: "Н/м" },
        { id: "mass", label: "Жүк массасы m", min: 0.1, max: 10, step: 0.1, value: 1.0, unit: "кг" },
        { id: "amplitude", label: "Амплитуда A", min: 0.01, max: 0.5, step: 0.01, value: 0.15, unit: "м" }
      ],
      tableHeaders: ["t (с)", "x (м)", "v (м/с)", "Eₖ (Дж)"],
      chartXLabel: "Уақыт t (с)", chartYLabel: "Орын ауыстыру x (м)", chartLabel: "x (м)",
      controlQuestions: ["Серіппелі маятник периоды неге тәуелді?", "Гук заңы қандай жағдайда орындалады?", "Тербеліс кезінде энергия қалай өзгереді?", "Амплитуда период мен жиілікке әсер ете ме?", "Серіппелі маятник пен математикалық маятниктің айырмашылығы?"]
    },
    {
      id: "carnot", category: "thermo",
      name: "8. Карно циклі және жылу машинасы",
      description: "Карно циклінің ПӘК-ін зерттеу. p-V диаграммасы.",
      purpose: "η = 1 − T₂/T₁ формуласын тексеру.",
      theory: "Карно циклі — ең тиімді жылу машинасы циклі. η = 1 − T₂/T₁. 4 процесс: изотермалық кеңею, адиабаталық кеңею, изотермалық сығылу, адиабаталық сығылу.",
      equipment: ["Виртуалды жылу машинасы", "Термометр (қыздырғыш)", "Термометр (суытқыш)"],
      procedure: ["Қыздырғыш температурасын T₁ параметрімен орнатыңыз.", "Суытқыш температурасын T₂ параметрімен таңдаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "η = 1 − T₂/T₁", desc: "η — ПӘК, T₁ — қыздырғыш (К), T₂ — суытқыш (К)" },
        { expr: "η = A/Q₁", desc: "A — пайдалы жұмыс (Дж)" },
        { expr: "Q₂ = Q₁ − A", desc: "Q₂ — суытқышқа берілген жылу" }
      ],
      params: [
        { id: "T1", label: "Қыздырғыш температурасы T₁", min: 400, max: 2000, step: 10, value: 800, unit: "К" },
        { id: "T2", label: "Суытқыш температурасы T₂", min: 100, max: 600, step: 10, value: 300, unit: "К" }
      ],
      tableHeaders: ["Процесс", "V (норм.)", "p (норм.)", "η (%)"],
      chartXLabel: "Көлем V (норм.)", chartYLabel: "Қысым p (норм.)", chartLabel: "p-V диаграммасы",
      controlQuestions: ["Карно циклі неше процестен тұрады?", "ПӘК-ті арттыру үшін не істеу керек?", "Неліктен ПӘК ешқашан 100%-ке жетпейді?", "Термодинамиканың II заңы ПӘК-ке қалай байланысты?", "Нақты жылу машиналарының ПӘК-і неге Карно ПӘК-інен аз?"]
    },
    {
      id: "induction", category: "electro",
      name: "9. Электромагниттік индукция",
      description: "Фарадей заңын тексеру. Магнит ағынының өзгерісі мен индукция ЭҚК байланысы.",
      purpose: "ε = −ΔΦ/Δt формуласын тексеру. Ленц ережесін дәлелдеу.",
      theory: "Фарадей заңы: ε = −ΔΦ/Δt. Магнит ағыны: Φ = B·S·cos(α).",
      equipment: ["Виртуалды катушка", "Магнит", "Гальванометр", "Магнит ағыны өлшегіш"],
      procedure: ["Магнит индукциясын B параметрімен орнатыңыз.", "Катушка ауданын S параметрімен таңдаңыз.", "'Бастау' батырмасын басыңыз."],
      formulas: [
        { expr: "ε = −ΔΦ/Δt", desc: "ε — индукция ЭҚК (В), Φ — магнит ағыны (Вб)" },
        { expr: "Φ = B·S·cos(α)", desc: "B — магнит индукциясы (Тл), S — контур ауданы (м²)" },
        { expr: "W = LI²/2", desc: "Катушка энергиясы (Дж)" }
      ],
      params: [
        { id: "B_field", label: "Магнит индукциясы B", min: 0.01, max: 2.0, step: 0.01, value: 0.5, unit: "Тл" },
        { id: "area", label: "Катушка ауданы S", min: 0.001, max: 0.1, step: 0.001, value: 0.01, unit: "м²" }
      ],
      tableHeaders: ["t (с)", "Φ (мВб)", "ΔΦ/Δt (В)", "ε (В)"],
      chartXLabel: "Уақыт t (с)", chartYLabel: "Магнит ағыны Φ (мВб)", chartLabel: "Φ (мВб)",
      controlQuestions: ["Фарадей заңы нені сипаттайды?", "Ленц ережесі қандай заңның салдары?", "Трансформатор қалай жұмыс істейді?", "Индукция ЭҚК-ін арттыру үшін не істеу керек?", "Электромагниттік индукцияның практикалық қолданылуы?"]
    }
  ];

  var CATEGORY_COLORS = {
    mechanics: "var(--primary)", thermo: "var(--danger)",
    electro: "var(--amber)", optics: "var(--purple)", nuclear: "var(--warning)"
  };
  var CATEGORY_LABELS = {
    mechanics: "Механика", thermo: "Термодинамика",
    electro: "Электродинамика", optics: "Оптика", nuclear: "Ядролық физика"
  };

  // ── Entry point ──────────────────────────────────────────────
  function onEnter() {
    renderExperimentGrid();
  }

  // ── Experiment grid ──────────────────────────────────────────
  function renderExperimentGrid() {
    var grid = document.getElementById("lab-experiments-grid");
    if (!grid) return;
    grid.innerHTML = "";

    // Filter bar
    var filterBar = document.createElement("div");
    filterBar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;grid-column:1/-1";
    filterBar.innerHTML =
      "<button class='chip chip-active' data-cat='all'>Барлығы</button>" +
      "<button class='chip' data-cat='mechanics'>Механика</button>" +
      "<button class='chip' data-cat='thermo'>Термодинамика</button>" +
      "<button class='chip' data-cat='electro'>Электродинамика</button>" +
      "<button class='chip' data-cat='optics'>Оптика</button>" +
      "<button class='chip' data-cat='nuclear'>Ядролық физика</button>";
    grid.appendChild(filterBar);

    filterBar.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      filterBar.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("chip-active"); });
      chip.classList.add("chip-active");
      var cat = chip.dataset.cat;
      grid.querySelectorAll(".lab-exp-card").forEach(function (card) {
        card.style.display = (cat === "all" || card.dataset.cat === cat) ? "" : "none";
      });
    });

    var icons = [
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="18" r="3"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h4l3-9 4 18 3-9h4"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="22" y2="12"/><path d="M8 6l4 6 4-6"/><path d="M8 18l4-6 4 6"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="4"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/><circle cx="12" cy="12" r="3"/></svg>',
      '<svg class="icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>'
    ];

    EXPERIMENTS.forEach(function (exp, idx) {
      var color = CATEGORY_COLORS[exp.category] || "var(--primary)";
      var catLabel = CATEGORY_LABELS[exp.category] || exp.category;
      var card = document.createElement("button");
      card.className = "lab-exp-card";
      card.dataset.cat = exp.category;
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", exp.name);
      card.innerHTML =
        "<div class='lab-exp-icon' style='background:" + color + "20;color:" + color + "'>" + (icons[idx] || icons[0]) + "</div>" +
        "<div style='display:flex;align-items:center;gap:6px;margin-bottom:4px'>" +
        "<h3 class='lab-exp-title'>" + escHtml(exp.name) + "</h3></div>" +
        "<span style='font-size:11px;font-weight:600;color:" + color + ";background:" + color + "20;padding:2px 8px;border-radius:999px;margin-bottom:4px;display:inline-block'>" + escHtml(catLabel) + "</span>" +
        "<p class='lab-exp-desc'>" + escHtml(exp.description) + "</p>";
      card.addEventListener("click", function () { openExperiment(exp.id); });
      grid.appendChild(card);
    });
  }

  // ── Open experiment ──────────────────────────────────────────
  function openExperiment(expId) {
    var exp = EXPERIMENTS.find(function (e) { return e.id === expId; });
    if (!exp) return;
    stopAnimation();
    currentExp = exp;
    simTime = 0;
    measurementRows = [];
    lastTs = null;

    var grid = document.getElementById("lab-experiments-grid");
    var workspace = document.getElementById("lab-workspace");
    if (grid) grid.hidden = true;
    if (workspace) workspace.hidden = false;

    var title = document.getElementById("lab-exp-title");
    if (title) title.textContent = exp.name;

    buildInfoPanel(exp);
    buildParams(exp);
    initSimCanvas();
    initLabChart(exp);
    drawSimIdle(exp);
    renderMeasurementsTable([]);
  }

  // ── Info panel ───────────────────────────────────────────────
  function buildInfoPanel(exp) {
    var el = document.getElementById("lab-results-content");
    if (!el) return;
    var html = "<div class='lab-info-panel'>";
    html += "<div class='lab-info-section' style='border-left-color:var(--primary)'><strong style='color:var(--primary)'>Жұмыстың атауы:</strong> " + escHtml(exp.name) + "</div>";
    html += "<div class='lab-info-section' style='border-left-color:var(--success)'><strong style='color:var(--success)'>Мақсаты:</strong> " + escHtml(exp.purpose) + "</div>";
    html += "<div class='lab-info-section' style='border-left-color:var(--purple)'><strong style='color:var(--purple)'>Теориялық негізі:</strong> " + escHtml(exp.theory) + "</div>";
    html += "<div class='lab-info-section' style='border-left-color:var(--teal)'><strong style='color:var(--teal)'>Құрал-жабдықтар:</strong><ul class='lab-formula-list'>";
    (exp.equipment || []).forEach(function (e) { html += "<li>" + escHtml(e) + "</li>"; });
    html += "</ul></div>";
    html += "<div class='lab-info-section' style='border-left-color:var(--amber)'><strong style='color:var(--amber)'>Орындалу реті:</strong><ol style='padding-left:18px;margin-top:6px;display:flex;flex-direction:column;gap:4px'>";
    (exp.procedure || []).forEach(function (step) { html += "<li style='font-size:13px;color:var(--text-muted)'>" + escHtml(step) + "</li>"; });
    html += "</ol></div>";
    html += "<div class='lab-info-section' style='border-left-color:var(--primary)'><strong style='color:var(--primary)'>Формулалар:</strong><ul class='lab-formula-list'>";
    exp.formulas.forEach(function (f) { html += "<li><code class='lab-formula-code'>" + escHtml(f.expr) + "</code> — " + escHtml(f.desc) + "</li>"; });
    html += "</ul></div>";
    html += "<div style='background:var(--warning-dim);border:1px solid var(--warning);border-radius:8px;padding:8px 12px;font-size:12px;font-weight:700;color:var(--warning)'>Виртуалды модельдеу нәтижесі — нақты зертханалық өлшеу емес</div>";
    html += "</div>";
    el.innerHTML = html;
  }

  // ── Parameter sliders ────────────────────────────────────────
  function buildParams(exp) {
    var container = document.getElementById("lab-params");
    if (!container) return;
    container.innerHTML = "";
    exp.params.forEach(function (p) {
      var wrapper = document.createElement("div");
      wrapper.className = "lab-param-row";
      var labelEl = document.createElement("label");
      labelEl.setAttribute("for", "lab-param-" + p.id);
      labelEl.className = "lab-param-label";
      labelEl.textContent = p.label;
      var slider = document.createElement("input");
      slider.type = "range";
      slider.id = "lab-param-" + p.id;
      slider.min = String(p.min); slider.max = String(p.max);
      slider.step = String(p.step); slider.value = String(p.value);
      slider.setAttribute("aria-label", p.label);
      var valDisplay = document.createElement("span");
      valDisplay.className = "lab-param-value";
      valDisplay.id = "lab-param-val-" + p.id;
      valDisplay.textContent = fmtN(p.value) + (p.unit ? " " + p.unit : "");
      slider.addEventListener("input", function () {
        p.value = parseFloat(slider.value);
        valDisplay.textContent = fmtN(p.value) + (p.unit ? " " + p.unit : "");
        if (!isRunning) drawSimIdle(currentExp);
      });
      wrapper.appendChild(labelEl);
      wrapper.appendChild(slider);
      wrapper.appendChild(valDisplay);
      container.appendChild(wrapper);
    });
  }

  function getParam(exp, id) {
    var p = exp.params.find(function (x) { return x.id === id; });
    return p ? p.value : 0;
  }

  // ── Canvas init ──────────────────────────────────────────────
  function initSimCanvas() {
    simCanvas = document.getElementById("lab-sim-canvas");
    if (!simCanvas) return;
    var dpr = window.devicePixelRatio || 1;
    var rect = simCanvas.getBoundingClientRect();
    var w = Math.max(rect.width || simCanvas.clientWidth || 400, 40);
    var h = Math.max(rect.height || simCanvas.clientHeight || 300, 40);
    simCanvas.width = w * dpr;
    simCanvas.height = h * dpr;
    simCtx = simCanvas.getContext("2d");
    simCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    simCanvas._cssW = w;
    simCanvas._cssH = h;
  }

  // ── Chart init ───────────────────────────────────────────────
  function initLabChart(exp) {
    chartCanvas = document.getElementById("lab-chart-canvas");
    if (!chartCanvas || !window.Chart) return;
    if (labChart) { try { labChart.destroy(); } catch (e) {} labChart = null; }
    labChart = new Chart(chartCanvas, {
      type: "line",
      data: {
        labels: [],
        datasets: [{ label: exp.chartLabel, data: [], borderColor: "#60a5fa", backgroundColor: "rgba(96,165,250,0.10)", tension: 0.3, pointRadius: 2, borderWidth: 2, fill: true }]
      },
      options: {
        responsive: true, animation: false,
        plugins: { legend: { labels: { color: "#a8b8d8", font: { size: 11 } } } },
        scales: {
          x: { title: { display: true, text: exp.chartXLabel, color: "#a8b8d8", font: { size: 11 } }, ticks: { color: "#6b7fa3", maxTicksLimit: 10, font: { size: 10 } }, grid: { color: "rgba(255,255,255,0.04)" } },
          y: { title: { display: true, text: exp.chartYLabel, color: "#a8b8d8", font: { size: 11 } }, ticks: { color: "#6b7fa3", font: { size: 10 } }, grid: { color: "rgba(255,255,255,0.04)" } }
        }
      }
    });
  }

  // ── Canvas drawing helpers ───────────────────────────────────
  function clearCanvas(w, h) {
    simCtx.fillStyle = "#080c18";
    simCtx.fillRect(0, 0, w, h);
    simCtx.strokeStyle = "rgba(96,165,250,0.04)";
    simCtx.lineWidth = 1;
    var step = 24;
    for (var x = 0; x < w; x += step) { simCtx.beginPath(); simCtx.moveTo(x, 0); simCtx.lineTo(x, h); simCtx.stroke(); }
    for (var y = 0; y < h; y += step) { simCtx.beginPath(); simCtx.moveTo(0, y); simCtx.lineTo(w, y); simCtx.stroke(); }
  }

  function drawWatermark(w, h) {
    simCtx.save();
    simCtx.globalAlpha = 0.22;
    simCtx.fillStyle = "#f59e0b";
    simCtx.font = "bold 8px Inter, sans-serif";
    simCtx.textAlign = "right";
    simCtx.textBaseline = "bottom";
    simCtx.fillText("ВИРТУАЛДЫ МОДЕЛЬДЕУ", w - 6, h - 4);
    simCtx.restore();
  }

  // Compact LCD panel — right side, 4 rows
  function drawPanel(w, entries) {
    var PW = 122, PH = entries.length * 30 + 6;
    var px = w - PW - 4, py = 8;
    simCtx.save();
    simCtx.globalAlpha = 0.93;
    simCtx.fillStyle = "#050810";
    simCtx.strokeStyle = "rgba(96,165,250,0.3)";
    simCtx.lineWidth = 1;
    rrect(px, py, PW, PH, 5);
    simCtx.fill(); simCtx.stroke();
    simCtx.globalAlpha = 1;
    entries.forEach(function (e, i) {
      var ry = py + 4 + i * 30;
      if (i > 0) {
        simCtx.strokeStyle = "rgba(96,165,250,0.08)";
        simCtx.lineWidth = 1;
        simCtx.beginPath(); simCtx.moveTo(px + 4, ry); simCtx.lineTo(px + PW - 4, ry); simCtx.stroke();
      }
      simCtx.fillStyle = "rgba(168,184,216,0.6)";
      simCtx.font = "600 8px Inter, sans-serif";
      simCtx.textAlign = "left"; simCtx.textBaseline = "top";
      simCtx.fillText(e.label, px + 6, ry + 2);
      simCtx.fillStyle = e.color || "#60a5fa";
      simCtx.font = "bold 11px 'JetBrains Mono', monospace";
      simCtx.textBaseline = "top";
      simCtx.save();
      simCtx.beginPath(); simCtx.rect(px + 6, ry + 14, PW - 12, 13); simCtx.clip();
      simCtx.fillText(e.value, px + 6, ry + 14);
      simCtx.restore();
    });
    simCtx.restore();
    simCtx.textAlign = "left"; simCtx.textBaseline = "alphabetic";
  }

  function rrect(x, y, w, h, r) {
    simCtx.beginPath();
    simCtx.moveTo(x + r, y);
    simCtx.lineTo(x + w - r, y); simCtx.quadraticCurveTo(x + w, y, x + w, y + r);
    simCtx.lineTo(x + w, y + h - r); simCtx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    simCtx.lineTo(x + r, y + h); simCtx.quadraticCurveTo(x, y + h, x, y + h - r);
    simCtx.lineTo(x, y + r); simCtx.quadraticCurveTo(x, y, x + r, y);
    simCtx.closePath();
  }

  function arrow(x1, y1, x2, y2, color, lbl) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    if (len < 2) return;
    var ux = dx / len, uy = dy / len;
    simCtx.strokeStyle = color || "#f59e0b"; simCtx.lineWidth = 2;
    simCtx.beginPath(); simCtx.moveTo(x1, y1); simCtx.lineTo(x2, y2); simCtx.stroke();
    var hs = 7;
    simCtx.beginPath();
    simCtx.moveTo(x2, y2);
    simCtx.lineTo(x2 - ux * hs - uy * hs * 0.5, y2 - uy * hs + ux * hs * 0.5);
    simCtx.lineTo(x2 - ux * hs + uy * hs * 0.5, y2 - uy * hs - ux * hs * 0.5);
    simCtx.closePath(); simCtx.fillStyle = color || "#f59e0b"; simCtx.fill();
    if (lbl) {
      simCtx.fillStyle = color || "#f59e0b";
      simCtx.font = "bold 10px Inter, sans-serif";
      simCtx.textAlign = "left"; simCtx.textBaseline = "middle";
      simCtx.fillText(lbl, x2 + 4, y2);
      simCtx.textBaseline = "alphabetic";
    }
  }

  // ── Idle draw dispatcher ─────────────────────────────────────
  function drawSimIdle(exp) {
    if (!simCtx || !simCanvas) return;
    var w = simCanvas._cssW || 400, h = simCanvas._cssH || 300;
    if (exp.id === "freefall") drawFreeFall(0, exp, w, h);
    else if (exp.id === "pendulum") drawPendulum(0, exp, w, h);
    else if (exp.id === "ohm") drawOhm(0, exp, w, h);
    else if (exp.id === "gas") drawGas(0.001, exp, w, h);
    else if (exp.id === "radioactive") drawRadioactive(0, exp, w, h);
    else if (exp.id === "refraction") drawRefraction(30, exp, w, h);
    else if (exp.id === "spring") drawSpring(0, exp, w, h);
    else if (exp.id === "carnot") drawCarnot(0, exp, w, h);
    else if (exp.id === "induction") drawInduction(0, exp, w, h);
  }

  // ── DRAW: FREE FALL ──────────────────────────────────────────
  function drawFreeFall(t, exp, w, h) {
    var H = getParam(exp, "height"), g = getParam(exp, "g_val");
    var fallen = Math.min(0.5 * g * t * t, H);
    var pct = fallen / H;
    var groundY = h - 28, topY = 28;
    var v = g * t;
    var SW = w - 130;

    clearCanvas(w, h);

    // Tower
    var tx = SW * 0.38, tw = 26;
    simCtx.fillStyle = "#1e2a4a";
    simCtx.fillRect(tx, topY, tw, groundY - topY);
    simCtx.strokeStyle = "rgba(96,165,250,0.25)"; simCtx.lineWidth = 1;
    simCtx.strokeRect(tx, topY, tw, groundY - topY);

    // Ruler
    simCtx.strokeStyle = "rgba(52,211,153,0.45)"; simCtx.lineWidth = 1;
    simCtx.beginPath(); simCtx.moveTo(tx - 16, topY); simCtx.lineTo(tx - 16, groundY); simCtx.stroke();
    for (var ri = 0; ri <= 4; ri++) {
      var ry = topY + (ri / 4) * (groundY - topY);
      simCtx.beginPath(); simCtx.moveTo(tx - 20, ry); simCtx.lineTo(tx - 12, ry); simCtx.stroke();
      simCtx.fillStyle = "rgba(52,211,153,0.65)";
      simCtx.font = "9px Inter, sans-serif"; simCtx.textAlign = "right"; simCtx.textBaseline = "middle";
      simCtx.fillText((H * (1 - ri / 4)).toFixed(0) + "м", tx - 22, ry);
    }
    simCtx.textAlign = "left"; simCtx.textBaseline = "alphabetic";

    // Ground
    simCtx.fillStyle = "#1a2a1a";
    simCtx.fillRect(0, groundY, SW, h - groundY);
    simCtx.strokeStyle = "rgba(52,211,153,0.5)"; simCtx.lineWidth = 2;
    simCtx.beginPath(); simCtx.moveTo(0, groundY); simCtx.lineTo(SW, groundY); simCtx.stroke();

    // Ball
    var bx = tx + tw + 20;
    var by = topY + pct * (groundY - topY - 12);
    var ballGrad = simCtx.createRadialGradient(bx - 3, by - 3, 2, bx, by, 12);
    ballGrad.addColorStop(0, "#93c5fd"); ballGrad.addColorStop(1, "#1d4ed8");
    simCtx.beginPath(); simCtx.arc(bx, by, 12, 0, Math.PI * 2);
    simCtx.fillStyle = ballGrad; simCtx.fill();
    simCtx.strokeStyle = "rgba(147,197,253,0.5)"; simCtx.lineWidth = 1.5; simCtx.stroke();

    if (v > 1) arrow(bx, by + 13, bx, Math.min(by + 13 + v * 1.2, groundY - 4), "#f59e0b", "v");

    drawPanel(w, [
      { label: "УАҚЫТ",     value: t.toFixed(2) + " с",           color: "#60a5fa" },
      { label: "БИІКТІК",   value: (H - fallen).toFixed(2) + " м", color: "#34d399" },
      { label: "ЖЫЛДАМДЫҚ", value: v.toFixed(2) + " м/с",         color: "#f59e0b" },
      { label: "ҮДЕУ g",    value: g.toFixed(2) + " м/с²",        color: "#a78bfa" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: PENDULUM ───────────────────────────────────────────
  function drawPendulum(t, exp, w, h) {
    var L = getParam(exp, "length"), A_deg = getParam(exp, "amplitude");
    var A_rad = A_deg * Math.PI / 180;
    var omega = Math.sqrt(G_CONST / L);
    var theta = A_rad * Math.cos(omega * t);
    var T_theor = 2 * Math.PI * Math.sqrt(L / G_CONST);
    var SW = w - 130;

    clearCanvas(w, h);

    var pivX = SW / 2, pivY = 32;
    var scale = Math.min((h - 80) / (L + 0.1), 130);
    var bobX = pivX + Math.sin(theta) * L * scale;
    var bobY = pivY + Math.cos(theta) * L * scale;

    // Stand
    simCtx.fillStyle = "#1a2035";
    simCtx.fillRect(pivX - 40, pivY - 4, 80, 8);
    simCtx.fillRect(pivX - 3, pivY + 4, 6, h - pivY - 30);
    simCtx.strokeStyle = "rgba(96,165,250,0.2)"; simCtx.lineWidth = 1;
    simCtx.strokeRect(pivX - 40, pivY - 4, 80, 8);

    // Swing arc (dashed)
    simCtx.strokeStyle = "rgba(167,139,250,0.18)"; simCtx.lineWidth = 1;
    simCtx.setLineDash([3, 3]);
    simCtx.beginPath(); simCtx.arc(pivX, pivY, L * scale, Math.PI / 2 - A_rad, Math.PI / 2 + A_rad);
    simCtx.stroke(); simCtx.setLineDash([]);

    // Equilibrium line
    simCtx.strokeStyle = "rgba(52,211,153,0.2)"; simCtx.lineWidth = 1;
    simCtx.setLineDash([4, 4]);
    simCtx.beginPath(); simCtx.moveTo(pivX, pivY); simCtx.lineTo(pivX, pivY + L * scale + 18);
    simCtx.stroke(); simCtx.setLineDash([]);

    // String
    simCtx.shadowColor = "rgba(167,139,250,0.3)"; simCtx.shadowBlur = 4;
    simCtx.strokeStyle = "#c4b5fd"; simCtx.lineWidth = 1.5;
    simCtx.beginPath(); simCtx.moveTo(pivX, pivY); simCtx.lineTo(bobX, bobY); simCtx.stroke();
    simCtx.shadowBlur = 0;

    // Pivot
    simCtx.beginPath(); simCtx.arc(pivX, pivY, 5, 0, Math.PI * 2);
    simCtx.fillStyle = "#64748b"; simCtx.fill();

    // Bob
    var bobGrad = simCtx.createRadialGradient(bobX - 3, bobY - 3, 2, bobX, bobY, 13);
    bobGrad.addColorStop(0, "#fda4af"); bobGrad.addColorStop(1, "#9f1239");
    simCtx.beginPath(); simCtx.arc(bobX, bobY, 13, 0, Math.PI * 2);
    simCtx.fillStyle = bobGrad; simCtx.fill();
    simCtx.strokeStyle = "rgba(253,164,175,0.4)"; simCtx.lineWidth = 1.5; simCtx.stroke();

    drawPanel(w, [
      { label: "ПЕРИОД T",  value: T_theor.toFixed(3) + " с",                color: "#a78bfa" },
      { label: "БҰРЫШ θ",  value: (theta * 180 / Math.PI).toFixed(1) + "°",  color: "#f59e0b" },
      { label: "ҰЗЫНДЫҚ l", value: L.toFixed(2) + " м",                      color: "#34d399" },
      { label: "ЖИІЛІК f",  value: (1 / T_theor).toFixed(3) + " Гц",         color: "#60a5fa" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: OHM ────────────────────────────────────────────────
  function drawOhm(V, exp, w, h) {
    var R = getParam(exp, "resistance"), Vmax = getParam(exp, "voltage_max");
    var I = V / R, P = V * I;
    var SW = w - 130;
    var cx = SW / 2, cy = h / 2;
    var cw = Math.min(SW - 60, 240), ch = Math.min(h - 80, 150);
    var left = cx - cw / 2, right = cx + cw / 2, top = cy - ch / 2, bottom = cy + ch / 2;

    clearCanvas(w, h);

    // Circuit background
    simCtx.fillStyle = "rgba(10,20,10,0.7)";
    rrect(left - 8, top - 8, cw + 16, ch + 16, 8); simCtx.fill();
    simCtx.strokeStyle = "rgba(52,211,153,0.15)"; simCtx.lineWidth = 1; simCtx.stroke();

    // Wires
    var wireW = Math.max(1.5, Math.min(I * 6, 4.5));
    var wireColor = I > 0.5 ? "#f59e0b" : "#60a5fa";
    simCtx.strokeStyle = wireColor; simCtx.lineWidth = wireW;
    simCtx.beginPath(); simCtx.moveTo(left, top); simCtx.lineTo(right, top); simCtx.stroke();
    simCtx.beginPath(); simCtx.moveTo(left, bottom); simCtx.lineTo(right, bottom); simCtx.stroke();
    simCtx.beginPath(); simCtx.moveTo(left, top); simCtx.lineTo(left, bottom); simCtx.stroke();
    simCtx.beginPath(); simCtx.moveTo(right, top); simCtx.lineTo(right, bottom); simCtx.stroke();

    // Battery (left)
    simCtx.fillStyle = "#1a2035";
    rrect(left - 18, cy - 20, 36, 40, 4); simCtx.fill();
    simCtx.strokeStyle = "#34d399"; simCtx.lineWidth = 1.5; simCtx.stroke();
    simCtx.strokeStyle = "#34d399"; simCtx.lineWidth = 3;
    simCtx.beginPath(); simCtx.moveTo(left - 9, cy - 7); simCtx.lineTo(left + 9, cy - 7); simCtx.stroke();
    simCtx.lineWidth = 1.5;
    simCtx.beginPath(); simCtx.moveTo(left - 6, cy + 2); simCtx.lineTo(left + 6, cy + 2); simCtx.stroke();
    simCtx.lineWidth = 3;
    simCtx.beginPath(); simCtx.moveTo(left - 9, cy + 11); simCtx.lineTo(left + 9, cy + 11); simCtx.stroke();
    simCtx.fillStyle = "#34d399"; simCtx.font = "bold 9px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "bottom";
    simCtx.fillText(V.toFixed(1) + "В", left, cy - 22);
    simCtx.textBaseline = "alphabetic";

    // Resistor (right)
    var rw = 32, rh = 16;
    var resGrad = simCtx.createLinearGradient(right - rw / 2, cy, right + rw / 2, cy);
    resGrad.addColorStop(0, "#7c3aed"); resGrad.addColorStop(0.5, "#a78bfa"); resGrad.addColorStop(1, "#5b21b6");
    rrect(right - rw / 2, cy - rh / 2, rw, rh, 3);
    simCtx.fillStyle = resGrad; simCtx.fill();
    simCtx.strokeStyle = "rgba(167,139,250,0.5)"; simCtx.lineWidth = 1; simCtx.stroke();
    simCtx.fillStyle = "#a78bfa"; simCtx.font = "bold 9px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "bottom";
    simCtx.fillText(R + "Ω", right, cy - rh / 2 - 2);
    simCtx.textBaseline = "alphabetic";

    // Ammeter (bottom)
    var amX = cx, amY = bottom;
    simCtx.beginPath(); simCtx.arc(amX, amY, 16, 0, Math.PI * 2);
    simCtx.fillStyle = "#0f172a"; simCtx.fill();
    simCtx.strokeStyle = "#f59e0b"; simCtx.lineWidth = 2; simCtx.stroke();
    simCtx.fillStyle = "#f59e0b"; simCtx.font = "bold 10px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText("A", amX, amY); simCtx.textBaseline = "alphabetic";

    // Voltmeter (top)
    simCtx.beginPath(); simCtx.arc(cx, top, 16, 0, Math.PI * 2);
    simCtx.fillStyle = "#0f172a"; simCtx.fill();
    simCtx.strokeStyle = "#34d399"; simCtx.lineWidth = 2; simCtx.stroke();
    simCtx.fillStyle = "#34d399"; simCtx.font = "bold 10px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText("V", cx, top); simCtx.textBaseline = "alphabetic";

    // Current particles
    if (I > 0.01) {
      var np = Math.min(Math.floor(I * 8), 12);
      for (var pi = 0; pi < np; pi++) {
        var pf = ((simTime * 0.4 + pi / np) % 1);
        var px2, py2;
        if (pf < 0.25) { px2 = left + pf * 4 * cw; py2 = top; }
        else if (pf < 0.5) { px2 = right; py2 = top + (pf - 0.25) * 4 * ch; }
        else if (pf < 0.75) { px2 = right - (pf - 0.5) * 4 * cw; py2 = bottom; }
        else { px2 = left; py2 = bottom - (pf - 0.75) * 4 * ch; }
        simCtx.beginPath(); simCtx.arc(px2, py2, 3, 0, Math.PI * 2);
        simCtx.fillStyle = "rgba(96,165,250,0.8)"; simCtx.fill();
      }
    }

    simCtx.textAlign = "left";
    drawPanel(w, [
      { label: "КЕРНЕУ U",  value: V.toFixed(2) + " В",   color: "#34d399" },
      { label: "ТОК I",     value: I.toFixed(4) + " А",   color: "#f59e0b" },
      { label: "КЕДЕРГІ R", value: R + " Ом",             color: "#a78bfa" },
      { label: "ҚУАТ P",    value: P.toFixed(3) + " Вт",  color: "#f87171" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: GAS ────────────────────────────────────────────────
  function drawGas(V_m3, exp, w, h) {
    var n = getParam(exp, "n_moles"), T = getParam(exp, "temperature");
    var p = n * R_GAS * T / V_m3;
    var V_L = V_m3 * 1000;
    var pMax = n * R_GAS * T / 0.001;
    var fillFrac = Math.min(V_L / 100, 1);
    var SW = w - 130;

    clearCanvas(w, h);

    var cylX = SW / 2 - 35, cylY = 22, cylW = 70, cylH = h - 60;

    // Cylinder
    simCtx.fillStyle = "#1a2035";
    rrect(cylX - 5, cylY, cylW + 10, cylH, 5); simCtx.fill();
    simCtx.strokeStyle = "rgba(96,165,250,0.25)"; simCtx.lineWidth = 1.5; simCtx.stroke();

    // Gas fill
    var fillH = fillFrac * cylH;
    var pistonY = cylY + cylH - fillH - 7;
    var tc = T < 300 ? "rgba(96,165,250," : (T < 600 ? "rgba(167,139,250," : "rgba(248,113,113,");
    simCtx.fillStyle = tc + "0.18)";
    simCtx.fillRect(cylX, pistonY + 7, cylW, fillH);

    // Molecules
    var mc = Math.min(Math.floor(n * 12 * fillFrac + 4), 28);
    for (var mi = 0; mi < mc; mi++) {
      var s1 = (mi * 137 + Math.floor(simTime * 3 + mi)) % 100;
      var s2 = (mi * 97 + Math.floor(simTime * 2.5 + mi * 1.3)) % 100;
      var mx = cylX + 3 + (s1 / 100) * (cylW - 6);
      var my = pistonY + 10 + (s2 / 100) * Math.max(fillH - 14, 1);
      simCtx.beginPath(); simCtx.arc(mx, my, 2.5, 0, Math.PI * 2);
      simCtx.fillStyle = T < 300 ? "#93c5fd" : (T < 600 ? "#c4b5fd" : "#fca5a5");
      simCtx.fill();
    }

    // Piston
    simCtx.fillStyle = "#475569";
    simCtx.fillRect(cylX, pistonY, cylW, 7);
    simCtx.strokeStyle = "rgba(148,163,184,0.4)"; simCtx.lineWidth = 1;
    simCtx.strokeRect(cylX, pistonY, cylW, 7);
    simCtx.fillStyle = "#475569";
    simCtx.fillRect(cylX + cylW / 2 - 3, cylY, 6, pistonY - cylY);

    // Pressure gauge
    var gx = cylX + cylW + 28, gy = h / 2, gr = 22;
    simCtx.beginPath(); simCtx.arc(gx, gy, gr, 0, Math.PI * 2);
    simCtx.fillStyle = "#0f172a"; simCtx.fill();
    simCtx.strokeStyle = "rgba(167,139,250,0.4)"; simCtx.lineWidth = 2; simCtx.stroke();
    var pFrac = Math.min(p / pMax, 1);
    simCtx.strokeStyle = "rgba(167,139,250,0.25)"; simCtx.lineWidth = 4;
    simCtx.beginPath(); simCtx.arc(gx, gy, gr - 4, Math.PI * 0.75, Math.PI * 2.25); simCtx.stroke();
    simCtx.strokeStyle = "#a78bfa"; simCtx.lineWidth = 4;
    simCtx.beginPath(); simCtx.arc(gx, gy, gr - 4, Math.PI * 0.75, Math.PI * 0.75 + pFrac * Math.PI * 1.5); simCtx.stroke();
    var gAngle = Math.PI * 0.75 + pFrac * Math.PI * 1.5;
    simCtx.strokeStyle = "#f87171"; simCtx.lineWidth = 2;
    simCtx.beginPath(); simCtx.moveTo(gx, gy); simCtx.lineTo(gx + Math.cos(gAngle) * (gr - 7), gy + Math.sin(gAngle) * (gr - 7)); simCtx.stroke();
    simCtx.fillStyle = "rgba(168,184,216,0.5)";
    simCtx.font = "8px Inter, sans-serif"; simCtx.textAlign = "center"; simCtx.textBaseline = "top";
    simCtx.fillText("манометр", gx, gy + gr + 3);
    simCtx.textBaseline = "alphabetic"; simCtx.textAlign = "left";

    drawPanel(w, [
      { label: "КӨЛЕМ V",  value: V_L.toFixed(2) + " л",           color: "#60a5fa" },
      { label: "ҚЫСЫМ p",  value: (p / 1000).toFixed(1) + " кПа",  color: "#a78bfa" },
      { label: "ТЕМП. T",  value: T + " К",                        color: "#f87171" },
      { label: "pV",       value: (p * V_m3).toFixed(2) + " Па·м³", color: "#34d399" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: RADIOACTIVE ────────────────────────────────────────
  function drawRadioactive(t_years, exp, w, h) {
    var T12 = getParam(exp, "halflife"), N0 = getParam(exp, "n0");
    var lam = Math.log(2) / T12;
    var N = N0 * Math.exp(-lam * t_years);
    var pct = N / N0;
    var activity = lam * N;
    var SW = w - 130;

    clearCanvas(w, h);

    var cx = SW / 2, cy = h / 2;

    // Glow
    var glow = simCtx.createRadialGradient(cx, cy, 0, cx, cy, 40);
    glow.addColorStop(0, "rgba(251,191,36," + (pct * 0.3 + 0.05) + ")");
    glow.addColorStop(1, "rgba(251,191,36,0)");
    simCtx.fillStyle = glow;
    simCtx.beginPath(); simCtx.arc(cx, cy, 40, 0, Math.PI * 2); simCtx.fill();

    // Sample container
    simCtx.fillStyle = "rgba(20,25,41,0.92)";
    rrect(cx - 28, cy - 28, 56, 56, 6); simCtx.fill();
    simCtx.strokeStyle = "rgba(251,191,36," + (pct * 0.6 + 0.15) + ")"; simCtx.lineWidth = 2; simCtx.stroke();

    // Radioactive symbol
    simCtx.fillStyle = "rgba(251,191,36," + (pct * 0.8 + 0.1) + ")";
    simCtx.font = "bold 26px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText("\u2622", cx, cy);
    simCtx.textBaseline = "alphabetic";

    // Decay particles
    var nd = Math.floor((1 - pct) * 20);
    for (var di = 0; di < nd; di++) {
      var ang = (di / nd) * Math.PI * 2 + simTime * 0.6;
      var dist = 45 + ((di * 37 + Math.floor(simTime * 2)) % 50);
      var px = cx + Math.cos(ang) * dist, py = cy + Math.sin(ang) * dist;
      var al = Math.max(1 - dist / 95, 0);
      simCtx.beginPath(); simCtx.arc(px, py, 2.5, 0, Math.PI * 2);
      simCtx.fillStyle = "rgba(248,113,113," + al + ")"; simCtx.fill();
    }

    // Remaining nuclei dots
    var dots = Math.min(Math.floor(pct * 36), 36);
    for (var ni = 0; ni < dots; ni++) {
      var nx = cx - 24 + (ni % 8) * 6;
      var ny = cy - 24 + Math.floor(ni / 8) * 6;
      simCtx.beginPath(); simCtx.arc(nx, ny, 1.8, 0, Math.PI * 2);
      simCtx.fillStyle = "rgba(251,191,36,0.65)"; simCtx.fill();
    }

    // Geiger counter
    var gcX = SW - 82, gcY = cy - 36;
    rrect(gcX, gcY, 74, 72, 7);
    simCtx.fillStyle = "#0f172a"; simCtx.fill();
    simCtx.strokeStyle = "rgba(52,211,153,0.35)"; simCtx.lineWidth = 1.5; simCtx.stroke();
    simCtx.fillStyle = "rgba(52,211,153,0.65)";
    simCtx.font = "bold 8px Inter, sans-serif"; simCtx.textAlign = "center"; simCtx.textBaseline = "top";
    simCtx.fillText("ГЕЙГЕР", gcX + 37, gcY + 7);
    simCtx.fillText("САНАУЫШЫ", gcX + 37, gcY + 17);
    var actFrac = Math.min(activity / (lam * N0), 1);
    simCtx.fillStyle = "rgba(52,211,153,0.18)";
    simCtx.fillRect(gcX + 7, gcY + 30, 60, 9);
    simCtx.fillStyle = actFrac > 0.7 ? "#f87171" : (actFrac > 0.3 ? "#fbbf24" : "#34d399");
    simCtx.fillRect(gcX + 7, gcY + 30, 60 * actFrac, 9);
    simCtx.fillStyle = "rgba(168,184,216,0.55)";
    simCtx.font = "8px Inter, sans-serif"; simCtx.textBaseline = "top";
    simCtx.fillText(activity.toFixed(1) + " ×10⁶/жыл", gcX + 37, gcY + 45);
    if (Math.random() < actFrac * 0.25) {
      simCtx.fillStyle = "#f87171"; simCtx.font = "bold 9px Inter, sans-serif";
      simCtx.fillText("CLICK!", gcX + 37, gcY + 57);
    }
    simCtx.textBaseline = "alphabetic"; simCtx.textAlign = "left";

    // Progress bar
    var bx = 10, by = h - 26, bw = SW - 20, bh = 8;
    simCtx.fillStyle = "rgba(251,191,36,0.12)";
    simCtx.fillRect(bx, by, bw, bh);
    simCtx.fillStyle = "#fbbf24";
    simCtx.fillRect(bx, by, bw * pct, bh);
    simCtx.fillStyle = "rgba(168,184,216,0.65)";
    simCtx.font = "8px Inter, sans-serif"; simCtx.textAlign = "left"; simCtx.textBaseline = "bottom";
    simCtx.fillText("Қалған ядролар: " + (pct * 100).toFixed(1) + "%", bx + 2, by - 1);
    simCtx.textBaseline = "alphabetic";

    drawPanel(w, [
      { label: "УАҚЫТ t", value: t_years.toFixed(1) + " жыл", color: "#60a5fa" },
      { label: "N(t)",    value: N.toFixed(1) + " ×10⁶",      color: "#fbbf24" },
      { label: "T½",      value: T12 + " жыл",                color: "#34d399" },
      { label: "λ",       value: lam.toFixed(4) + " 1/жыл",   color: "#a78bfa" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: REFRACTION ─────────────────────────────────────────
  function drawRefraction(alpha_deg, exp, w, h) {
    var n1 = getParam(exp, "n1"), n2 = getParam(exp, "n2");
    var alpha_rad = alpha_deg * Math.PI / 180;
    var sinBeta = (n1 / n2) * Math.sin(alpha_rad);
    var tir = sinBeta > 1.0;
    var beta_rad = tir ? null : Math.asin(sinBeta);
    var beta_deg = beta_rad !== null ? beta_rad * 180 / Math.PI : null;
    var hasCritical = n1 > n2;
    var alphaCrit = hasCritical ? Math.asin(n2 / n1) * 180 / Math.PI : null;
    var SW = w - 130;
    var cx = SW / 2, cy = h / 2;
    var rayLen = Math.min(SW, h) * 0.4;

    clearCanvas(w, h);

    // Media
    simCtx.fillStyle = "rgba(30,40,80,0.35)";
    simCtx.fillRect(0, 0, SW, cy);
    simCtx.fillStyle = "rgba(20,30,60,0.5)";
    simCtx.fillRect(0, cy, SW, h - cy);

    // Interface
    simCtx.shadowColor = "rgba(96,165,250,0.35)"; simCtx.shadowBlur = 5;
    simCtx.strokeStyle = "rgba(96,165,250,0.55)"; simCtx.lineWidth = 2;
    simCtx.beginPath(); simCtx.moveTo(0, cy); simCtx.lineTo(SW, cy); simCtx.stroke();
    simCtx.shadowBlur = 0;

    // Labels
    simCtx.fillStyle = "rgba(96,165,250,0.6)";
    simCtx.font = "bold 10px Inter, sans-serif"; simCtx.textAlign = "left"; simCtx.textBaseline = "top";
    simCtx.fillText("n\u2081 = " + n1.toFixed(2), 8, 8);
    simCtx.fillStyle = "rgba(167,139,250,0.6)";
    simCtx.fillText("n\u2082 = " + n2.toFixed(2), 8, cy + 6);
    simCtx.textBaseline = "alphabetic";

    // Normal
    simCtx.strokeStyle = "rgba(107,127,163,0.4)"; simCtx.lineWidth = 1;
    simCtx.setLineDash([5, 4]);
    simCtx.beginPath(); simCtx.moveTo(cx, cy - rayLen * 0.85); simCtx.lineTo(cx, cy + rayLen * 0.85);
    simCtx.stroke(); simCtx.setLineDash([]);

    // Incident ray
    simCtx.shadowColor = "rgba(245,158,11,0.4)"; simCtx.shadowBlur = 7;
    simCtx.strokeStyle = "#f59e0b"; simCtx.lineWidth = 2.5;
    simCtx.beginPath();
    simCtx.moveTo(cx - Math.sin(alpha_rad) * rayLen, cy - Math.cos(alpha_rad) * rayLen);
    simCtx.lineTo(cx, cy); simCtx.stroke(); simCtx.shadowBlur = 0;

    if (!tir) {
      // Refracted
      simCtx.shadowColor = "rgba(52,211,153,0.4)"; simCtx.shadowBlur = 7;
      simCtx.strokeStyle = "#34d399"; simCtx.lineWidth = 2.5;
      simCtx.beginPath(); simCtx.moveTo(cx, cy);
      simCtx.lineTo(cx + Math.sin(beta_rad) * rayLen, cy + Math.cos(beta_rad) * rayLen);
      simCtx.stroke(); simCtx.shadowBlur = 0;

      // Reflected (faint)
      simCtx.strokeStyle = "rgba(245,158,11,0.3)"; simCtx.lineWidth = 1.5;
      simCtx.beginPath(); simCtx.moveTo(cx, cy);
      simCtx.lineTo(cx + Math.sin(alpha_rad) * rayLen * 0.45, cy - Math.cos(alpha_rad) * rayLen * 0.45);
      simCtx.stroke();

      // Angle labels
      simCtx.fillStyle = "rgba(245,158,11,0.85)";
      simCtx.font = "bold 10px Inter, sans-serif"; simCtx.textAlign = "left"; simCtx.textBaseline = "middle";
      simCtx.fillText("\u03b1=" + alpha_deg.toFixed(0) + "\u00b0", cx + 36, cy - 12);
      simCtx.fillStyle = "rgba(52,211,153,0.85)";
      simCtx.fillText("\u03b2=" + beta_deg.toFixed(1) + "\u00b0", cx + 36, cy + 18);
      simCtx.textBaseline = "alphabetic";
    } else {
      // TIR
      simCtx.shadowColor = "rgba(248,113,113,0.5)"; simCtx.shadowBlur = 8;
      simCtx.strokeStyle = "#f87171"; simCtx.lineWidth = 2.5;
      simCtx.beginPath(); simCtx.moveTo(cx, cy);
      simCtx.lineTo(cx + Math.sin(alpha_rad) * rayLen, cy - Math.cos(alpha_rad) * rayLen);
      simCtx.stroke(); simCtx.shadowBlur = 0;
      simCtx.fillStyle = "#f87171"; simCtx.font = "bold 10px Inter, sans-serif";
      simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
      simCtx.fillText("ТОЛЫҚ ІШКІ ШАҒЫЛУ", cx, cy + 36);
      simCtx.textBaseline = "alphabetic";
    }

    if (alphaCrit !== null) {
      simCtx.fillStyle = "rgba(248,113,113,0.6)";
      simCtx.font = "9px Inter, sans-serif"; simCtx.textAlign = "left"; simCtx.textBaseline = "bottom";
      simCtx.fillText("\u03b1c=" + alphaCrit.toFixed(1) + "\u00b0", 8, h - 6);
      simCtx.textBaseline = "alphabetic";
    }

    simCtx.textAlign = "left";
    drawPanel(w, [
      { label: "ТҮСУ \u03b1",     value: alpha_deg.toFixed(1) + "\u00b0",                          color: "#f59e0b" },
      { label: "СЫНУ \u03b2",     value: tir ? "ТІШ" : beta_deg.toFixed(1) + "\u00b0",             color: tir ? "#f87171" : "#34d399" },
      { label: "n\u2081sin\u03b1", value: (n1 * Math.sin(alpha_rad)).toFixed(4),                   color: "#60a5fa" },
      { label: "n\u2082sin\u03b2", value: tir ? "—" : (n2 * Math.sin(beta_rad)).toFixed(4),        color: "#a78bfa" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: SPRING ─────────────────────────────────────────────
  function drawSpring(t, exp, w, h) {
    var k = getParam(exp, "spring_k"), m = getParam(exp, "mass"), A = getParam(exp, "amplitude");
    var omega = Math.sqrt(k / m);
    var x = A * Math.cos(omega * t);
    var v = -A * omega * Math.sin(omega * t);
    var Ek = 0.5 * m * v * v, Ep = 0.5 * k * x * x, Etot = 0.5 * k * A * A;
    var SW = w - 130;
    var cx = SW / 2, eqY = h / 2 + 8;
    var scale = Math.min((h - 100) / (2 * A + 0.01), 320);
    var massY = eqY + x * scale;

    clearCanvas(w, h);

    // Ceiling
    simCtx.fillStyle = "#1a2035";
    simCtx.fillRect(cx - 32, 16, 64, 9);
    simCtx.strokeStyle = "rgba(96,165,250,0.25)"; simCtx.lineWidth = 1;
    simCtx.strokeRect(cx - 32, 16, 64, 9);
    for (var hi = 0; hi < 6; hi++) {
      simCtx.beginPath(); simCtx.moveTo(cx - 32 + hi * 11, 16); simCtx.lineTo(cx - 32 + hi * 11 - 5, 9);
      simCtx.strokeStyle = "rgba(96,165,250,0.18)"; simCtx.stroke();
    }

    // Spring coil
    var sTop = 25, sBot = massY - 18;
    var sLen = sBot - sTop;
    var coils = Math.max(5, Math.floor(sLen / 11));
    var coilW = 16;
    simCtx.strokeStyle = "#a78bfa"; simCtx.lineWidth = 2;
    simCtx.shadowColor = "rgba(167,139,250,0.25)"; simCtx.shadowBlur = 3;
    simCtx.beginPath(); simCtx.moveTo(cx, sTop);
    for (var ci = 0; ci <= coils * 4; ci++) {
      var sy = sTop + (ci / (coils * 4)) * sLen;
      var sx = cx + Math.sin(ci * Math.PI / 2) * coilW;
      simCtx.lineTo(sx, sy);
    }
    simCtx.lineTo(cx, sBot); simCtx.stroke(); simCtx.shadowBlur = 0;

    // Mass
    var mw = 40, mh = 28;
    var mGrad = simCtx.createLinearGradient(cx - mw / 2, massY, cx + mw / 2, massY + mh);
    mGrad.addColorStop(0, "#3b82f6"); mGrad.addColorStop(1, "#1e40af");
    rrect(cx - mw / 2, massY - mh / 2, mw, mh, 4);
    simCtx.fillStyle = mGrad; simCtx.fill();
    simCtx.strokeStyle = "rgba(147,197,253,0.4)"; simCtx.lineWidth = 1.5; simCtx.stroke();
    simCtx.fillStyle = "#e0f2fe"; simCtx.font = "bold 9px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText(m + " кг", cx, massY); simCtx.textBaseline = "alphabetic";

    // Equilibrium line
    simCtx.strokeStyle = "rgba(52,211,153,0.25)"; simCtx.lineWidth = 1;
    simCtx.setLineDash([4, 4]);
    simCtx.beginPath(); simCtx.moveTo(cx - 60, eqY); simCtx.lineTo(cx + 60, eqY);
    simCtx.stroke(); simCtx.setLineDash([]);

    // Displacement arrow
    if (Math.abs(x) > 0.005) {
      arrow(cx + mw / 2 + 8, eqY, cx + mw / 2 + 8, massY, x > 0 ? "#f59e0b" : "#60a5fa", "");
      simCtx.fillStyle = x > 0 ? "#f59e0b" : "#60a5fa";
      simCtx.font = "bold 9px Inter, sans-serif"; simCtx.textAlign = "left"; simCtx.textBaseline = "middle";
      simCtx.fillText("x=" + x.toFixed(3) + "м", cx + mw / 2 + 12, (eqY + massY) / 2);
      simCtx.textBaseline = "alphabetic";
    }

    // Energy bars
    var bx = 8, bBaseY = h - 18, bMaxH = 60, bW = 14;
    simCtx.fillStyle = "rgba(0,0,0,0.4)";
    rrect(bx - 3, bBaseY - bMaxH - 16, 50, bMaxH + 26, 3); simCtx.fill();
    var ekH = Etot > 0 ? (Ek / Etot) * bMaxH : 0;
    simCtx.fillStyle = "rgba(96,165,250,0.18)"; simCtx.fillRect(bx, bBaseY - bMaxH, bW, bMaxH);
    simCtx.fillStyle = "#60a5fa"; simCtx.fillRect(bx, bBaseY - ekH, bW, ekH);
    var epH = Etot > 0 ? (Ep / Etot) * bMaxH : 0;
    simCtx.fillStyle = "rgba(167,139,250,0.18)"; simCtx.fillRect(bx + 18, bBaseY - bMaxH, bW, bMaxH);
    simCtx.fillStyle = "#a78bfa"; simCtx.fillRect(bx + 18, bBaseY - epH, bW, epH);
    simCtx.fillStyle = "rgba(168,184,216,0.65)";
    simCtx.font = "8px Inter, sans-serif"; simCtx.textAlign = "center"; simCtx.textBaseline = "top";
    simCtx.fillText("Eₖ", bx + bW / 2, bBaseY + 2);
    simCtx.fillText("Eₚ", bx + 18 + bW / 2, bBaseY + 2);
    simCtx.textBaseline = "alphabetic"; simCtx.textAlign = "left";

    var T_theor = 2 * Math.PI * Math.sqrt(m / k);
    drawPanel(w, [
      { label: "ПЕРИОД T",    value: T_theor.toFixed(3) + " с",  color: "#a78bfa" },
      { label: "ОРЫН x",      value: x.toFixed(3) + " м",        color: "#f59e0b" },
      { label: "ЖЫЛДАМДЫҚ v", value: v.toFixed(3) + " м/с",      color: "#60a5fa" },
      { label: "Eₖ",          value: Ek.toFixed(4) + " Дж",      color: "#34d399" }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: CARNOT ─────────────────────────────────────────────
  function drawCarnot(phase, exp, w, h) {
    var T1 = getParam(exp, "T1"), T2 = getParam(exp, "T2");
    var eta = Math.max(0, 1 - T2 / T1);
    var etaPct = eta * 100;
    var gamma = 1.4;
    var V1 = 1.0;
    var V2 = Math.max(V1 * Math.pow(T1 / T2, 1 / (gamma - 1)) * 0.55, V1 * 1.3);
    var V3 = Math.min(V2 * Math.pow(T1 / T2, 1 / (gamma - 1)), V1 * 6);
    var V4 = V1 * (V3 / V2);
    var p1 = T1 / V1, p2 = T1 / V2, p3 = T2 / V3, p4 = T2 / V4;

    clearCanvas(w, h);

    var SW = w - 130;
    // Left: p-V diagram (55% of SW), Right: engine schematic
    var diagW = Math.floor(SW * 0.54);
    var axL = 40, axR = diagW - 8, axT = 14, axB = h - 28;
    var axW = axR - axL, axH = axB - axT;
    var Vmin = V1 * 0.85, Vmax = V3 * 1.1;
    var pmin = p3 * 0.82, pmax = p1 * 1.16;

    function vX(v) { return axL + (v - Vmin) / (Vmax - Vmin) * axW; }
    function pY(p) { return axB - (p - pmin) / (pmax - pmin) * axH; }

    // Axes
    simCtx.strokeStyle = "rgba(168,184,216,0.45)"; simCtx.lineWidth = 1.5;
    simCtx.beginPath(); simCtx.moveTo(axL, axT); simCtx.lineTo(axL, axB); simCtx.lineTo(axR, axB); simCtx.stroke();
    simCtx.fillStyle = "rgba(168,184,216,0.7)";
    simCtx.font = "bold 9px Inter, sans-serif"; simCtx.textAlign = "center"; simCtx.textBaseline = "top";
    simCtx.fillText("V", axL + axW / 2, axB + 5);
    simCtx.save(); simCtx.translate(axL - 22, axT + axH / 2); simCtx.rotate(-Math.PI / 2);
    simCtx.textBaseline = "middle"; simCtx.fillText("p", 0, 0); simCtx.restore();
    simCtx.textBaseline = "alphabetic";

    var STEPS = 50;
    // Process 1→2: Isothermal T1 (red)
    simCtx.beginPath();
    for (var s = 0; s <= STEPS; s++) { var vv = V1 + (V2 - V1) * s / STEPS; s === 0 ? simCtx.moveTo(vX(vv), pY(T1 / vv)) : simCtx.lineTo(vX(vv), pY(T1 / vv)); }
    simCtx.strokeStyle = "#f87171"; simCtx.lineWidth = 2.5; simCtx.stroke();

    // Process 2→3: Adiabatic expansion (purple)
    simCtx.beginPath();
    for (var s = 0; s <= STEPS; s++) { var vv = V2 + (V3 - V2) * s / STEPS; s === 0 ? simCtx.moveTo(vX(vv), pY(p2 * Math.pow(V2 / vv, gamma))) : simCtx.lineTo(vX(vv), pY(p2 * Math.pow(V2 / vv, gamma))); }
    simCtx.strokeStyle = "#a78bfa"; simCtx.lineWidth = 2.5; simCtx.stroke();

    // Process 3→4: Isothermal T2 (blue)
    simCtx.beginPath();
    for (var s = 0; s <= STEPS; s++) { var vv = V3 + (V4 - V3) * s / STEPS; s === 0 ? simCtx.moveTo(vX(vv), pY(T2 / vv)) : simCtx.lineTo(vX(vv), pY(T2 / vv)); }
    simCtx.strokeStyle = "#60a5fa"; simCtx.lineWidth = 2.5; simCtx.stroke();

    // Process 4→1: Adiabatic compression (green)
    simCtx.beginPath();
    for (var s = 0; s <= STEPS; s++) { var vv = V4 + (V1 - V4) * s / STEPS; s === 0 ? simCtx.moveTo(vX(vv), pY(p4 * Math.pow(V4 / vv, gamma))) : simCtx.lineTo(vX(vv), pY(p4 * Math.pow(V4 / vv, gamma))); }
    simCtx.strokeStyle = "#34d399"; simCtx.lineWidth = 2.5; simCtx.stroke();

    // Fill cycle area
    simCtx.beginPath();
    for (var s = 0; s <= STEPS; s++) { var vv = V1 + (V2 - V1) * s / STEPS; s === 0 ? simCtx.moveTo(vX(vv), pY(T1 / vv)) : simCtx.lineTo(vX(vv), pY(T1 / vv)); }
    for (var s = 0; s <= STEPS; s++) { var vv = V2 + (V3 - V2) * s / STEPS; simCtx.lineTo(vX(vv), pY(p2 * Math.pow(V2 / vv, gamma))); }
    for (var s = 0; s <= STEPS; s++) { var vv = V3 + (V4 - V3) * s / STEPS; simCtx.lineTo(vX(vv), pY(T2 / vv)); }
    for (var s = 0; s <= STEPS; s++) { var vv = V4 + (V1 - V4) * s / STEPS; simCtx.lineTo(vX(vv), pY(p4 * Math.pow(V4 / vv, gamma))); }
    simCtx.closePath(); simCtx.fillStyle = "rgba(167,139,250,0.09)"; simCtx.fill();

    // State labels
    var states = [{v:V1,p:p1,l:"A"},{v:V2,p:p2,l:"B"},{v:V3,p:p3,l:"C"},{v:V4,p:p4,l:"D"}];
    states.forEach(function(sp) {
      simCtx.beginPath(); simCtx.arc(vX(sp.v), pY(sp.p), 3.5, 0, Math.PI * 2);
      simCtx.fillStyle = "#f0f4ff"; simCtx.fill();
      simCtx.fillStyle = "#f0f4ff"; simCtx.font = "bold 9px Inter, sans-serif";
      simCtx.textAlign = "left"; simCtx.textBaseline = "bottom";
      simCtx.fillText(sp.l, vX(sp.v) + 4, pY(sp.p) - 2);
    });
    simCtx.textBaseline = "alphabetic";

    // Animated dot
    var cp = phase % 1;
    var curV, curP, curProc;
    if (cp < 0.25) { var t2 = cp / 0.25; curV = V1 + (V2 - V1) * t2; curP = T1 / curV; curProc = 0; }
    else if (cp < 0.5) { var t2 = (cp - 0.25) / 0.25; curV = V2 + (V3 - V2) * t2; curP = p2 * Math.pow(V2 / curV, gamma); curProc = 1; }
    else if (cp < 0.75) { var t2 = (cp - 0.5) / 0.25; curV = V3 + (V4 - V3) * t2; curP = T2 / curV; curProc = 2; }
    else { var t2 = (cp - 0.75) / 0.25; curV = V4 + (V1 - V4) * t2; curP = p4 * Math.pow(V4 / curV, gamma); curProc = 3; }
    var dotColors = ["#f87171", "#a78bfa", "#60a5fa", "#34d399"];
    simCtx.save(); simCtx.shadowColor = dotColors[curProc]; simCtx.shadowBlur = 8;
    simCtx.beginPath(); simCtx.arc(vX(curV), pY(curP), 5.5, 0, Math.PI * 2);
    simCtx.fillStyle = dotColors[curProc]; simCtx.fill(); simCtx.restore();

    // ── Right: engine schematic ──
    var engX = diagW + 6, engW = SW - diagW - 10;
    var engCX = engX + engW / 2;

    // Hot reservoir
    var hotY = axT, hotH = 28;
    simCtx.fillStyle = "rgba(220,38,38,0.3)";
    rrect(engX, hotY, engW, hotH, 4); simCtx.fill();
    simCtx.strokeStyle = "#f87171"; simCtx.lineWidth = 1.5; simCtx.stroke();
    // Flame dots
    for (var fi = 0; fi < 4; fi++) {
      var fpx = engX + 8 + fi * (engW - 16) / 4 + Math.sin(simTime * 4 + fi) * 2;
      var fpy = hotY + 10 + Math.sin(simTime * 5 + fi) * 5;
      simCtx.beginPath(); simCtx.arc(fpx, fpy, 2.5, 0, Math.PI * 2);
      simCtx.fillStyle = "rgba(251,191,36,0.7)"; simCtx.fill();
    }
    simCtx.fillStyle = "#fca5a5"; simCtx.font = "bold 8px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText("T\u2081=" + T1 + "К", engCX, hotY + hotH / 2);
    simCtx.textBaseline = "alphabetic";

    // Cold reservoir
    var coldY = axB - 28, coldH = 28;
    simCtx.fillStyle = "rgba(29,78,216,0.3)";
    rrect(engX, coldY, engW, coldH, 4); simCtx.fill();
    simCtx.strokeStyle = "#60a5fa"; simCtx.lineWidth = 1.5; simCtx.stroke();
    simCtx.fillStyle = "#93c5fd"; simCtx.font = "bold 8px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText("T\u2082=" + T2 + "К", engCX, coldY + coldH / 2);
    simCtx.textBaseline = "alphabetic";

    // Engine box
    var emY = hotY + hotH + 6, emH = coldY - emY - 6;
    var emX = engX + engW * 0.12, emW = engW * 0.76;
    simCtx.fillStyle = "rgba(124,58,237,0.3)";
    rrect(emX, emY, emW, emH, 5); simCtx.fill();
    simCtx.strokeStyle = "#a78bfa"; simCtx.lineWidth = 1.5; simCtx.stroke();

    // Gear
    var gCX = engCX, gCY = emY + emH / 2, gR = Math.min(emH / 2 - 5, 16);
    simCtx.strokeStyle = "rgba(167,139,250,0.55)"; simCtx.lineWidth = 1.5;
    simCtx.beginPath(); simCtx.arc(gCX, gCY, gR, 0, Math.PI * 2); simCtx.stroke();
    var gAngle = simTime * 2.5;
    for (var gi = 0; gi < 8; gi++) {
      var ga = gAngle + gi * Math.PI / 4;
      simCtx.beginPath();
      simCtx.moveTo(gCX + Math.cos(ga) * (gR - 2), gCY + Math.sin(ga) * (gR - 2));
      simCtx.lineTo(gCX + Math.cos(ga) * (gR + 3), gCY + Math.sin(ga) * (gR + 3));
      simCtx.stroke();
    }
    simCtx.beginPath(); simCtx.arc(gCX, gCY, 3.5, 0, Math.PI * 2);
    simCtx.fillStyle = "#a78bfa"; simCtx.fill();

    // ПӘК arc
    var gaugeX = emX + emW * 0.72, gaugeY = gCY, gaugeR = Math.min(emH / 2 - 4, 16);
    simCtx.strokeStyle = "rgba(167,139,250,0.2)"; simCtx.lineWidth = 4;
    simCtx.beginPath(); simCtx.arc(gaugeX, gaugeY, gaugeR, Math.PI, Math.PI * 2); simCtx.stroke();
    simCtx.strokeStyle = etaPct > 60 ? "#34d399" : (etaPct > 30 ? "#fbbf24" : "#f87171");
    simCtx.lineWidth = 4;
    simCtx.beginPath(); simCtx.arc(gaugeX, gaugeY, gaugeR, Math.PI, Math.PI + eta * Math.PI); simCtx.stroke();
    simCtx.fillStyle = "#f0f4ff"; simCtx.font = "bold 8px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText(etaPct.toFixed(1) + "%", gaugeX, gaugeY + 4);
    simCtx.textBaseline = "alphabetic";

    // Q1 arrow
    var q1x = emX + emW * 0.22;
    arrow(q1x, hotY + hotH, q1x, emY, "#f87171", "");
    simCtx.fillStyle = "#fca5a5"; simCtx.font = "bold 8px Inter, sans-serif";
    simCtx.textAlign = "left"; simCtx.textBaseline = "middle";
    simCtx.fillText("Q\u2081", q1x + 4, hotY + hotH + 8);
    simCtx.textBaseline = "alphabetic";

    // Q2 arrow
    arrow(q1x, emY + emH, q1x, coldY, "#60a5fa", "");
    simCtx.fillStyle = "#93c5fd"; simCtx.font = "bold 8px Inter, sans-serif";
    simCtx.textAlign = "left"; simCtx.textBaseline = "middle";
    simCtx.fillText("Q\u2082", q1x + 4, coldY - 8);
    simCtx.textBaseline = "alphabetic";

    // Work arrow
    arrow(emX + emW, gCY, emX + emW + 16, gCY, "#34d399", "A");

    simCtx.textAlign = "left";
    var procNames = ["Изотерм. T\u2081", "Адиабат. кеңею", "Изотерм. T\u2082", "Адиабат. сығылу"];
    drawPanel(w, [
      { label: "T\u2081",     value: T1 + " К",              color: "#f87171" },
      { label: "T\u2082",     value: T2 + " К",              color: "#60a5fa" },
      { label: "\u03b7 ПӘК", value: etaPct.toFixed(2) + "%", color: "#34d399" },
      { label: "Процесс",    value: procNames[curProc],       color: dotColors[curProc] }
    ]);
    drawWatermark(w, h);
  }

  // ── DRAW: INDUCTION ──────────────────────────────────────────
  function drawInduction(t, exp, w, h) {
    var B = getParam(exp, "B_field"), S = getParam(exp, "area");
    var omega_ind = 2 * Math.PI / 4;
    var alpha = omega_ind * t;
    var Phi = B * S * Math.cos(alpha) * 1000;
    var emf = B * S * omega_ind * Math.sin(alpha);
    var fieldStr = Math.abs(Math.cos(alpha));
    var SW = w - 130;
    var cx = SW / 2, cy = h / 2 - 8;

    clearCanvas(w, h);

    // Field background
    var fGrad = simCtx.createRadialGradient(cx, cy, 0, cx, cy, 75);
    fGrad.addColorStop(0, "rgba(96,165,250," + (fieldStr * 0.12) + ")");
    fGrad.addColorStop(1, "rgba(96,165,250,0)");
    simCtx.fillStyle = fGrad;
    simCtx.beginPath(); simCtx.arc(cx, cy, 75, 0, Math.PI * 2); simCtx.fill();

    // Field lines
    var nl = Math.floor(fieldStr * 5) + 1;
    var coilRx = 50, coilRy = 20;
    for (var li = 0; li < nl; li++) {
      var lx = cx - coilRx + (li + 0.5) * (2 * coilRx / nl);
      var la = 0.18 + fieldStr * 0.45;
      var fdir = Math.cos(alpha) > 0 ? 1 : -1;
      simCtx.strokeStyle = "rgba(96,165,250," + la + ")"; simCtx.lineWidth = 1.5;
      simCtx.beginPath(); simCtx.moveTo(lx, cy - 45); simCtx.lineTo(lx, cy + 45); simCtx.stroke();
      var ay = cy + fdir * 18;
      simCtx.beginPath(); simCtx.moveTo(lx - 3, ay - fdir * 5); simCtx.lineTo(lx, ay); simCtx.lineTo(lx + 3, ay - fdir * 5); simCtx.stroke();
    }

    // Back coil
    simCtx.strokeStyle = "rgba(167,139,250,0.28)"; simCtx.lineWidth = 2.5;
    simCtx.beginPath(); simCtx.ellipse(cx, cy, coilRx, coilRy, 0, Math.PI, Math.PI * 2); simCtx.stroke();

    // Front coil
    simCtx.shadowColor = "rgba(167,139,250,0.35)"; simCtx.shadowBlur = 5;
    simCtx.strokeStyle = "#a78bfa"; simCtx.lineWidth = 2.5;
    simCtx.beginPath(); simCtx.ellipse(cx, cy, coilRx, coilRy, 0, 0, Math.PI); simCtx.stroke();
    simCtx.shadowBlur = 0;
    for (var turn = 1; turn <= 3; turn++) {
      simCtx.strokeStyle = "rgba(167,139,250," + (0.45 - turn * 0.1) + ")"; simCtx.lineWidth = 2;
      simCtx.beginPath(); simCtx.ellipse(cx, cy + turn * 4, coilRx - turn * 2, coilRy - turn, 0, 0, Math.PI); simCtx.stroke();
    }

    // Coil label
    simCtx.fillStyle = "rgba(167,139,250,0.65)";
    simCtx.font = "bold 9px Inter, sans-serif"; simCtx.textAlign = "center"; simCtx.textBaseline = "bottom";
    simCtx.fillText("N = 4 орам", cx, cy - coilRy - 4);
    simCtx.textBaseline = "alphabetic";

    // Galvanometer
    var gx = cx, gy = cy + 72;
    simCtx.beginPath(); simCtx.arc(gx, gy, 22, 0, Math.PI * 2);
    simCtx.fillStyle = "#0f172a"; simCtx.fill();
    simCtx.strokeStyle = "#34d399"; simCtx.lineWidth = 2; simCtx.stroke();
    simCtx.strokeStyle = "rgba(52,211,153,0.25)"; simCtx.lineWidth = 2;
    simCtx.beginPath(); simCtx.arc(gx, gy, 16, Math.PI * 0.8, Math.PI * 2.2); simCtx.stroke();
    var maxEmf = B * S * omega_ind;
    var nf = maxEmf > 0 ? emf / maxEmf : 0;
    var nAngle = -Math.PI / 2 + nf * Math.PI * 0.65;
    simCtx.shadowColor = "rgba(248,113,113,0.35)"; simCtx.shadowBlur = 3;
    simCtx.strokeStyle = "#f87171"; simCtx.lineWidth = 2;
    simCtx.beginPath(); simCtx.moveTo(gx, gy); simCtx.lineTo(gx + Math.cos(nAngle) * 15, gy + Math.sin(nAngle) * 15); simCtx.stroke();
    simCtx.shadowBlur = 0;
    simCtx.fillStyle = "#34d399"; simCtx.font = "bold 10px Inter, sans-serif";
    simCtx.textAlign = "center"; simCtx.textBaseline = "middle";
    simCtx.fillText("G", gx, gy); simCtx.textBaseline = "alphabetic";

    // Wires
    simCtx.strokeStyle = "rgba(96,165,250,0.45)"; simCtx.lineWidth = 1.8;
    simCtx.beginPath(); simCtx.moveTo(cx - coilRx, cy); simCtx.lineTo(cx - coilRx, gy); simCtx.lineTo(gx - 22, gy); simCtx.stroke();
    simCtx.beginPath(); simCtx.moveTo(cx + coilRx, cy); simCtx.lineTo(cx + coilRx, gy); simCtx.lineTo(gx + 22, gy); simCtx.stroke();

    simCtx.textAlign = "left";
    drawPanel(w, [
      { label: "МАГН. \u03a6", value: Phi.toFixed(3) + " мВб",      color: "#60a5fa" },
      { label: "ЭҚК \u03b5",  value: emf.toFixed(4) + " В",        color: "#f87171" },
      { label: "B",            value: B + " Тл",                     color: "#a78bfa" },
      { label: "S",            value: (S * 100).toFixed(1) + " см²", color: "#34d399" }
    ]);
    drawWatermark(w, h);
  }

  // ── Animation loop ───────────────────────────────────────────
  function startExperiment() {
    if (isRunning || !currentExp) return;
    isRunning = true;
    simTime = 0; lastTs = null; measurementRows = [];
    renderMeasurementsTable([]);
    if (labChart) { labChart.data.labels = []; labChart.data.datasets[0].data = []; labChart.update("none"); }

    var exp = currentExp;
    animFrameId = requestAnimationFrame(function loop(ts) {
      if (!isRunning) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      simTime += dt;
      var w = simCanvas ? (simCanvas._cssW || 400) : 400;
      var h = simCanvas ? (simCanvas._cssH || 300) : 300;
      var done = false;

      if (exp.id === "freefall") {
        var H = getParam(exp, "height"), g = getParam(exp, "g_val");
        var fallen = Math.min(0.5 * g * simTime * simTime, H);
        var v = g * simTime;
        drawFreeFall(simTime, exp, w, h);
        if (simTime % 0.2 < dt + 0.01) {
          var rem = Math.max(H - fallen, 0);
          pushChart(simTime.toFixed(2), rem.toFixed(2));
          addRow([simTime.toFixed(2), rem.toFixed(2), v.toFixed(2), (0.5 * v * v).toFixed(2)]);
        }
        if (fallen >= H) { done = true; showResults(exp); }

      } else if (exp.id === "pendulum") {
        var L = getParam(exp, "length"), A_deg = getParam(exp, "amplitude");
        var A_rad = A_deg * Math.PI / 180, omega = Math.sqrt(G_CONST / L);
        var theta = A_rad * Math.cos(omega * simTime);
        var T_theor = 2 * Math.PI * Math.sqrt(L / G_CONST);
        drawPendulum(simTime, exp, w, h);
        if (simTime % 0.1 < dt + 0.01) {
          pushChart(simTime.toFixed(2), (theta * 180 / Math.PI).toFixed(2));
          addRow([simTime.toFixed(2), (theta * 180 / Math.PI).toFixed(2), omega.toFixed(4), T_theor.toFixed(3)]);
        }
        if (simTime >= T_theor * 3) { done = true; showResults(exp); }

      } else if (exp.id === "ohm") {
        var R = getParam(exp, "resistance"), Vmax = getParam(exp, "voltage_max");
        var V = Math.min((simTime / 6) * Vmax, Vmax);
        var I = V / R, Q = I * I * R * simTime;
        drawOhm(V, exp, w, h);
        if (simTime % 0.3 < dt + 0.01) {
          pushChart(V.toFixed(1), I.toFixed(4));
          addRow([V.toFixed(1), I.toFixed(4), (V * I).toFixed(3), Q.toFixed(3)]);
        }
        if (simTime >= 6) { done = true; showResults(exp); }

      } else if (exp.id === "gas") {
        var n = getParam(exp, "n_moles"), Tg = getParam(exp, "temperature");
        var V_m3 = Math.min(0.001 + (simTime / 10) * 0.099, 0.1);
        var pg = n * R_GAS * Tg / V_m3, V_L = V_m3 * 1000;
        drawGas(V_m3, exp, w, h);
        if (simTime % 0.5 < dt + 0.01) {
          pushChart(V_L.toFixed(2), (pg / 1000).toFixed(2));
          addRow([V_L.toFixed(2), (pg / 1000).toFixed(2), (pg * V_m3).toFixed(3), Tg.toFixed(0)]);
        }
        if (simTime >= 10) { done = true; showResults(exp); }

      } else if (exp.id === "radioactive") {
        var T12 = getParam(exp, "halflife"), N0 = getParam(exp, "n0");
        var lam = Math.log(2) / T12;
        var t_years = simTime * (T12 * 5 / 10);
        var N = N0 * Math.exp(-lam * t_years), activity = lam * N;
        drawRadioactive(t_years, exp, w, h);
        if (simTime % 0.5 < dt + 0.01) {
          pushChart(t_years.toFixed(1), N.toFixed(2));
          addRow([t_years.toFixed(1), N.toFixed(2), (N / N0 * 100).toFixed(1), activity.toFixed(2)]);
        }
        if (simTime >= 10) { done = true; showResults(exp); }

      } else if (exp.id === "refraction") {
        var n1 = getParam(exp, "n1"), n2 = getParam(exp, "n2");
        var alpha_deg = Math.min((simTime / 9) * 89, 89);
        var alpha_rad = alpha_deg * Math.PI / 180;
        var sinBeta = (n1 / n2) * Math.sin(alpha_rad);
        var tir = sinBeta > 1.0;
        var beta_deg = tir ? null : Math.asin(sinBeta) * 180 / Math.PI;
        drawRefraction(alpha_deg, exp, w, h);
        if (simTime % 0.3 < dt + 0.01) {
          var n1sina = (n1 * Math.sin(alpha_rad)).toFixed(4);
          var n2sinb = tir ? "ТІШ" : (n2 * Math.sin(Math.asin(sinBeta))).toFixed(4);
          pushChart(alpha_deg.toFixed(1), tir ? "" : beta_deg.toFixed(1));
          addRow([alpha_deg.toFixed(1), tir ? "ТІШ" : beta_deg.toFixed(1), n1sina, n2sinb]);
        }
        if (simTime >= 9) { done = true; showResults(exp); }

      } else if (exp.id === "spring") {
        var k = getParam(exp, "spring_k"), m = getParam(exp, "mass"), A = getParam(exp, "amplitude");
        var omega_s = Math.sqrt(k / m);
        var x = A * Math.cos(omega_s * simTime);
        var v_s = -A * omega_s * Math.sin(omega_s * simTime);
        var Ek_s = 0.5 * m * v_s * v_s;
        var T_s = 2 * Math.PI * Math.sqrt(m / k);
        drawSpring(simTime, exp, w, h);
        if (simTime % 0.05 < dt + 0.005) {
          pushChart(simTime.toFixed(2), x.toFixed(4));
          addRow([simTime.toFixed(2), x.toFixed(4), v_s.toFixed(4), Ek_s.toFixed(4)]);
        }
        if (simTime >= T_s * 4) { done = true; showResults(exp); }

      } else if (exp.id === "carnot") {
        var T1c = getParam(exp, "T1"), T2c = getParam(exp, "T2");
        var etaC = Math.max(0, 1 - T2c / T1c);
        var cycleT = 4.0;
        var cyclePhase = (simTime % cycleT) / cycleT;
        drawCarnot(cyclePhase, exp, w, h);
        var procIdx = Math.floor(cyclePhase * 4);
        var prevProcIdx = Math.floor(((simTime - dt) % cycleT) / cycleT * 4);
        if (procIdx !== prevProcIdx || simTime < dt * 2) {
          var gamma2 = 1.4;
          var V1c = 1.0;
          var V2c = Math.max(V1c * Math.pow(T1c / T2c, 1 / (gamma2 - 1)) * 0.55, V1c * 1.3);
          var V3c = Math.min(V2c * Math.pow(T1c / T2c, 1 / (gamma2 - 1)), V1c * 6);
          var V4c = V1c * (V3c / V2c);
          var Vs = [V1c, V2c, V3c, V4c];
          var Ps = [T1c / V1c, T1c / V2c, T2c / V3c, T2c / V4c];
          var pi2 = procIdx % 4;
          var procNamesC = ["Изотерм. кеңею", "Адиабат. кеңею", "Изотерм. сығылу", "Адиабат. сығылу"];
          pushChart(Vs[pi2].toFixed(3), Ps[pi2].toFixed(2));
          addRow([procNamesC[pi2], Vs[pi2].toFixed(3), Ps[pi2].toFixed(2), (etaC * 100).toFixed(2) + "%"]);
        }
        if (simTime >= cycleT * 3) { done = true; showResults(exp); }

      } else if (exp.id === "induction") {
        var B = getParam(exp, "B_field"), S = getParam(exp, "area");
        var omega_ind = 2 * Math.PI / 4;
        var alpha_ind = omega_ind * simTime;
        var Phi = B * S * Math.cos(alpha_ind) * 1000;
        var emf = B * S * omega_ind * Math.sin(alpha_ind);
        drawInduction(simTime, exp, w, h);
        if (simTime % 0.1 < dt + 0.01) {
          pushChart(simTime.toFixed(2), Phi.toFixed(3));
          addRow([simTime.toFixed(2), Phi.toFixed(3), Math.abs(emf).toFixed(4), emf.toFixed(4)]);
        }
        if (simTime >= 12) { done = true; showResults(exp); }
      }

      if (done) { isRunning = false; return; }
      animFrameId = requestAnimationFrame(loop);
    });
  }

  function stopAnimation() {
    isRunning = false;
    if (animFrameId) { cancelAnimationFrame(animFrameId); animFrameId = null; }
  }

  // ── Chart helpers ────────────────────────────────────────────
  function pushChart(x, y) {
    if (!labChart || y === "" || y === null) return;
    if (labChart.data.labels.length > 250) { labChart.data.labels.shift(); labChart.data.datasets[0].data.shift(); }
    labChart.data.labels.push(x);
    labChart.data.datasets[0].data.push(parseFloat(y));
    labChart.update("none");
  }

  // ── Measurements table ───────────────────────────────────────
  function addRow(cells) {
    measurementRows.push(cells);
    if (measurementRows.length % 5 === 0 || measurementRows.length <= 3) {
      renderMeasurementsTable(measurementRows.slice(-20));
    }
  }

  function renderMeasurementsTable(rows) {
    var display = document.getElementById("measurements-display");
    if (!display || !currentExp) return;
    if (!rows.length) {
      display.innerHTML = "<p class='text-muted' style='padding:8px;font-size:12px'>Тәжірибені бастаңыз...</p>";
      return;
    }
    var headers = currentExp.tableHeaders;
    var html = "<div style='overflow-x:auto'>" +
      "<div style='font-size:10px;color:var(--warning);font-weight:700;padding:4px 0 4px'>Виртуалды модельдеу нәтижесі</div>" +
      "<table class='data-table' style='font-size:11px'><thead><tr>" +
      headers.map(function (h) { return "<th>" + escHtml(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>";
    rows.forEach(function (row) {
      html += "<tr>" + row.map(function (c) { return "<td>" + escHtml(String(c)) + "</td>"; }).join("") + "</tr>";
    });
    html += "</tbody></table></div>";
    display.innerHTML = html;
  }

  // ── Results ──────────────────────────────────────────────────
  function showResults(exp) {
    var el = document.getElementById("lab-results-content");
    if (!el) return;

    var html = "<div style='background:var(--warning-dim);border:1px solid var(--warning);border-radius:8px;padding:8px 12px;font-size:12px;font-weight:700;color:var(--warning);margin-bottom:12px'>Виртуалды модельдеу нәтижесі — нақты зертханалық өлшеу емес</div>";
    html += "<div class='lab-result-block'><h4 style='color:var(--primary);margin-bottom:8px'>Есептеу нәтижелері</h4>";

    if (exp.id === "freefall") {
      var H = getParam(exp, "height"), g = getParam(exp, "g_val");
      var tFall = Math.sqrt(2 * H / g);
      html += rRow("Теориялық құлау уақыты", tFall.toFixed(3) + " с");
      html += rRow("Соңғы жылдамдық", (g * tFall).toFixed(2) + " м/с");
      html += rRow("Соңғы Eₖ (1 кг)", (0.5 * g * g * tFall * tFall).toFixed(2) + " Дж/кг");
    } else if (exp.id === "pendulum") {
      var L = getParam(exp, "length");
      var T_theor = 2 * Math.PI * Math.sqrt(L / G_CONST);
      html += rRow("Теориялық период T", T_theor.toFixed(4) + " с");
      html += rRow("Жиілік f", (1 / T_theor).toFixed(4) + " Гц");
      html += rRow("Циклдік жиілік ω", (2 * Math.PI / T_theor).toFixed(4) + " рад/с");
    } else if (exp.id === "ohm") {
      var R = getParam(exp, "resistance"), Vmax = getParam(exp, "voltage_max");
      html += rRow("Максималды ток", (Vmax / R).toFixed(4) + " А");
      html += rRow("Максималды қуат", (Vmax * Vmax / R).toFixed(3) + " Вт");
      html += rRow("I–U еңісі (1/R)", (1 / R).toFixed(4) + " А/В");
    } else if (exp.id === "gas") {
      var n = getParam(exp, "n_moles"), Tg = getParam(exp, "temperature");
      var pV = n * R_GAS * Tg;
      html += rRow("pV = nRT тұрақтысы", pV.toFixed(3) + " Па·м³");
      html += rRow("Бойль–Мариотт тексеруі", "p·V ≈ " + pV.toFixed(2) + " = const ✓");
    } else if (exp.id === "radioactive") {
      var T12 = getParam(exp, "halflife");
      var lam = Math.log(2) / T12;
      html += rRow("Жартылай ыдырау периоды T½", T12 + " жыл");
      html += rRow("Ыдырау тұрақтысы λ", lam.toFixed(5) + " 1/жыл");
      html += rRow("5·T½ кейін қалатын үлес", (100 * Math.pow(2, -5)).toFixed(3) + "%");
    } else if (exp.id === "refraction") {
      var n1 = getParam(exp, "n1"), n2 = getParam(exp, "n2");
      html += rRow("n₁", n1.toFixed(2)); html += rRow("n₂", n2.toFixed(2));
      if (n1 > n2) html += rRow("Критикалық бұрыш αc", (Math.asin(n2 / n1) * 180 / Math.PI).toFixed(2) + "°");
    } else if (exp.id === "spring") {
      var k = getParam(exp, "spring_k"), m = getParam(exp, "mass"), A = getParam(exp, "amplitude");
      html += rRow("Теориялық период T", (2 * Math.PI * Math.sqrt(m / k)).toFixed(4) + " с");
      html += rRow("Максималды энергия", (0.5 * k * A * A).toFixed(4) + " Дж");
    } else if (exp.id === "carnot") {
      var T1 = getParam(exp, "T1"), T2 = getParam(exp, "T2");
      html += rRow("Карно ПӘК η", ((1 - T2 / T1) * 100).toFixed(2) + "%");
      html += rRow("Термодинамиканың II заңы", "η < 100% — дәлелденді ✓");
    } else if (exp.id === "induction") {
      var B = getParam(exp, "B_field"), S = getParam(exp, "area");
      html += rRow("Максималды магнит ағыны", (B * S * 1000).toFixed(3) + " мВб");
      html += rRow("Максималды ЭҚК", (B * S * 2 * Math.PI / 4).toFixed(4) + " В");
    }

    html += "</div>";
    html += "<div class='lab-result-block' style='margin-top:12px'><h4 style='color:var(--primary);margin-bottom:8px'>Қорытынды</h4>";
    html += "<p style='font-size:13px;color:var(--text-muted)'>" + getConclusion(exp) + "</p></div>";
    html += "<div class='lab-result-block' style='margin-top:12px'><h4 style='color:var(--primary);margin-bottom:8px'>Бақылау сұрақтары</h4>";
    html += "<ol style='padding-left:18px;font-size:13px;color:var(--text-muted);display:flex;flex-direction:column;gap:6px'>";
    exp.controlQuestions.forEach(function (q) { html += "<li>" + escHtml(q) + "</li>"; });
    html += "</ol></div>";
    html += "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:12px'>";
    html += "<button id='lab-btn-csv' class='btn btn-secondary' style='font-size:13px'>CSV жүктеу</button>";
    html += "<button id='lab-btn-print' class='btn btn-secondary' style='font-size:13px'>Басып шығару</button>";
    html += "</div>";

    el.innerHTML = html;

    var csvBtn = document.getElementById("lab-btn-csv");
    if (csvBtn) csvBtn.addEventListener("click", function () { exportCSV(exp); });
    var printBtn = document.getElementById("lab-btn-print");
    if (printBtn) printBtn.addEventListener("click", function () { printReport(exp); });

    if (window.showToast) window.showToast("Тәжірибе аяқталды!", "success");
  }

  function rRow(label, value) {
    return "<div class='measurement-row'><span class='measurement-label'>" + escHtml(label) + "</span><span class='measurement-value'>" + escHtml(String(value)) + "</span></div>";
  }

  function getConclusion(exp) {
    var c = {
      freefall: "Еркін түсу тәжірибесінде h = g·t²/2 формуласы тексерілді. Биіктік–уақыт графигі параболалық тәуелділікті, жылдамдық–уақыт графигі сызықтық тәуелділікті көрсетеді.",
      pendulum: "Математикалық маятник тәжірибесінде T = 2π√(l/g) формуласы тексерілді. Период жіп ұзындығының квадрат түбіріне пропорционал, массаға тәуелді емес.",
      ohm: "Ом заңы тәжірибесінде I = U/R тәуелділігі тексерілді. I–U графигі сызықтық болды, еңісі 1/R-ге тең.",
      gas: "Бойль–Мариотт заңы тәжірибесінде pV = const (T = const) тексерілді. p–V графигі гиперболалық тәуелділікті көрсетеді.",
      radioactive: "Радиоактивті ыдырау тәжірибесінде N = N₀·e^(−λt) заңы тексерілді. N(t) графигі экспоненциалды кему болды.",
      refraction: "Жарықтың сынуы тәжірибесінде Снелль заңы n₁·sin(α) = n₂·sin(β) тексерілді. n₁ > n₂ болғанда толық ішкі шағылу байқалды.",
      spring: "Серіппелі маятник тәжірибесінде T = 2π√(m/k) формуласы тексерілді. Тербеліс кезінде кинетикалық және потенциалдық энергиялардың өзара айналуы байқалды.",
      carnot: "Карно циклі тәжірибесінде η = 1 − T₂/T₁ формуласы тексерілді. ПӘК T₁ өскенде немесе T₂ кемігенде артады.",
      induction: "Электромагниттік индукция тәжірибесінде Фарадей заңы ε = −ΔΦ/Δt тексерілді. Магнит ағыны өзгерген кезде ЭҚК пайда болды."
    };
    return c[exp.id] || "Тәжірибе сәтті аяқталды.";
  }

  // ── CSV export ───────────────────────────────────────────────
  function exportCSV(exp) {
    if (!measurementRows.length) {
      if (window.showToast) window.showToast("Деректер жоқ. Алдымен тәжірибені іске қосыңыз.", "info");
      return;
    }
    var lines = [exp.tableHeaders.join(",")];
    measurementRows.forEach(function (row) {
      lines.push(row.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","));
    });
    var blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a"); a.href = url; a.download = exp.id + "_virtual.csv";
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    if (window.showToast) window.showToast("CSV файлы жүктелді!", "success");
  }

  // ── Print report ─────────────────────────────────────────────
  function printReport(exp) {
    var resultsEl = document.getElementById("lab-results-content");
    var measureEl = document.getElementById("measurements-display");
    var content = "<html><head><title>" + exp.name + "</title>" +
      "<style>body{font-family:sans-serif;padding:20px;color:#000}table{border-collapse:collapse;width:100%}" +
      "th,td{border:1px solid #ccc;padding:6px 10px;font-size:12px}h1,h2,h3,h4{color:#1a1a2e}" +
      ".warn{background:#fff3cd;border:1px solid #ffc107;padding:8px;border-radius:4px;font-weight:bold;margin:8px 0}" +
      ".measurement-row{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #eee}" +
      "</style></head><body>" +
      "<div class='warn'>Виртуалды модельдеу нәтижесі — нақты зертханалық өлшеу емес</div>" +
      "<h1>" + exp.name + "</h1>" +
      "<h2>Мақсаты</h2><p>" + exp.purpose + "</p>" +
      "<h2>Теориялық негізі</h2><p>" + exp.theory + "</p>" +
      "<h2>Формулалар</h2><ul>" + exp.formulas.map(function (f) { return "<li><b>" + f.expr + "</b> — " + f.desc + "</li>"; }).join("") + "</ul>" +
      "<h2>Өлшеу деректері</h2>" + (measureEl ? measureEl.innerHTML : "") +
      "<h2>Нәтижелер</h2>" + (resultsEl ? resultsEl.innerHTML : "") +
      "</body></html>";
    var pw = window.open("", "_blank");
    if (pw) { pw.document.write(content); pw.document.close(); pw.print(); }
    else if (window.showToast) window.showToast("Браузер қалқымалы терезені бұғаттады.", "info");
  }

  // ── Reset ────────────────────────────────────────────────────
  function resetExperiment() {
    stopAnimation();
    simTime = 0; lastTs = null; measurementRows = [];
    if (labChart) { labChart.data.labels = []; labChart.data.datasets[0].data = []; labChart.update("none"); }
    renderMeasurementsTable([]);
    if (currentExp) { drawSimIdle(currentExp); buildInfoPanel(currentExp); }
  }

  // ── Button wiring ────────────────────────────────────────────
  var btnStart = document.getElementById("lab-btn-start");
  var btnReset = document.getElementById("lab-btn-reset");
  var btnBack = document.getElementById("lab-back-btn");

  if (btnStart) {
    btnStart.addEventListener("click", function () {
      if (isRunning) {
        stopAnimation();
        var lbl = document.querySelector("[data-codebox-id='lab-start-label']");
        if (lbl) lbl.textContent = "Бастау";
      } else {
        startExperiment();
        var lbl = document.querySelector("[data-codebox-id='lab-start-label']");
        if (lbl) lbl.textContent = "Тоқтату";
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", function () {
      resetExperiment();
      var lbl = document.querySelector("[data-codebox-id='lab-start-label']");
      if (lbl) lbl.textContent = "Бастау";
    });
  }

  if (btnBack) {
    btnBack.addEventListener("click", function () {
      stopAnimation();
      var lbl = document.querySelector("[data-codebox-id='lab-start-label']");
      if (lbl) lbl.textContent = "Бастау";
      var grid = document.getElementById("lab-experiments-grid");
      var workspace = document.getElementById("lab-workspace");
      if (grid) grid.hidden = false;
      if (workspace) workspace.hidden = true;
      currentExp = null;
    });
  }

  window.addEventListener("resize", function () {
    if (currentExp && simCanvas) { initSimCanvas(); if (!isRunning) drawSimIdle(currentExp); }
  });

  // ── Utilities ────────────────────────────────────────────────
  function fmtN(n) { return parseFloat(n.toFixed(4)).toString(); }

  function escHtml(str) {
    if (!str) return "";
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  window.LabModule = { onEnter: onEnter };

})();
