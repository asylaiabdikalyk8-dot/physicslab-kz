(function () {
  "use strict";

  // ── Formula database ─────────────────────────────────────────
  var FORMULA_DB = [

    // ══════════════════════════════════════════════════════════
    // MECHANICS
    // ══════════════════════════════════════════════════════════
    {
      id: "mech_v_uniform",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Бірқалыпты қозғалыс жылдамдығы",
      latex: "v = \\frac{s}{t}",
      derivation: "Бірқалыпты қозғалыста жылдамдық тұрақты. Орын ауыстыру \\(s = vt\\) теңдеуінен \\(v = s/t\\) шығады.",
      meaning: "Дененің бірлік уақытта жүретін жолы. Жылдамдық — вектор шама, бағыты орын ауыстыру бағытымен сәйкес.",
      variables: [
        { symbol: "v", meaning: "жылдамдық", unit: "м/с" },
        { symbol: "s", meaning: "орын ауыстыру", unit: "м" },
        { symbol: "t", meaning: "уақыт", unit: "с" }
      ],
      conditions: "Тек бірқалыпты (тұрақты жылдамдықты) қозғалыс үшін. Үдемелі қозғалыста орташа жылдамдық ретінде қолданылады.",
      law: "Кинематика анықтамасы",
      related: ["mech_v_accel", "mech_s_accel"],
      example: "Автомобиль 120 км жолды 2 сағатта жүрді. Жылдамдығы: \\(v = 120/2 = 60\\) км/сағ \\(= 16{,}7\\) м/с.",
      difficulty: 1
    },
    {
      id: "mech_v_accel",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Үдемелі қозғалыстағы жылдамдық",
      latex: "v = v_0 + at",
      derivation: "Үдеу анықтамасынан: \\(a = \\Delta v / \\Delta t = (v - v_0)/t\\). Осыдан \\(v = v_0 + at\\).",
      meaning: "Бастапқы жылдамдықтан тұрақты үдеумен қозғалғандағы лездік жылдамдық.",
      variables: [
        { symbol: "v", meaning: "соңғы жылдамдық", unit: "м/с" },
        { symbol: "v_0", meaning: "бастапқы жылдамдық", unit: "м/с" },
        { symbol: "a", meaning: "үдеу", unit: "м/с²" },
        { symbol: "t", meaning: "уақыт", unit: "с" }
      ],
      conditions: "Тек тұрақты (бірқалыпты) үдеу кезінде. Тежелу кезінде \\(a < 0\\).",
      law: "Кинематика — бірқалыпты үдемелі қозғалыс",
      related: ["mech_s_accel", "mech_v2_accel"],
      example: "Автомобиль \\(v_0 = 10\\) м/с бастапқы жылдамдықпен \\(a = 2\\) м/с² үдейді. 5 с кейін: \\(v = 10 + 2 \\cdot 5 = 20\\) м/с.",
      difficulty: 1
    },
    {
      id: "mech_s_accel",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Үдемелі қозғалыстағы орын ауыстыру",
      latex: "s = v_0 t + \\frac{1}{2}at^2",
      derivation: "\\(v(t) = v_0 + at\\) функциясын \\([0, t]\\) аралығында интегралдаймыз: \\(s = \\int_0^t (v_0 + a\\tau)\\,d\\tau = v_0 t + \\frac{1}{2}at^2\\).",
      meaning: "Бастапқы жылдамдық пен тұрақты үдеу кезіндегі орын ауыстыру. Уақыттың квадраттық функциясы.",
      variables: [
        { symbol: "s", meaning: "орын ауыстыру", unit: "м" },
        { symbol: "v_0", meaning: "бастапқы жылдамдық", unit: "м/с" },
        { symbol: "t", meaning: "уақыт", unit: "с" },
        { symbol: "a", meaning: "үдеу", unit: "м/с²" }
      ],
      conditions: "Тұрақты үдеу кезінде ғана. Тыныштықтан бастағанда \\(v_0 = 0\\), сонда \\(s = at^2/2\\).",
      law: "Кинематика — бірқалыпты үдемелі қозғалыс",
      related: ["mech_v_accel", "mech_v2_accel"],
      example: "Тыныштықтан \\(a = 4\\) м/с² үдеумен 3 с: \\(s = 0 + \\frac{1}{2} \\cdot 4 \\cdot 9 = 18\\) м.",
      difficulty: 1
    },
    {
      id: "mech_v2_accel",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Жылдамдық пен орын ауыстыру байланысы",
      latex: "v^2 = v_0^2 + 2as",
      derivation: "\\(v = v_0 + at\\) және \\(s = v_0 t + \\frac{1}{2}at^2\\) теңдеулерінен \\(t\\) шамасын жоямыз: \\(t = (v-v_0)/a\\), орнына қоямыз.",
      meaning: "Уақытты білмей-ақ жылдамдық пен орын ауыстыруды байланыстырады. Тежелу жолын есептеуге ыңғайлы.",
      variables: [
        { symbol: "v", meaning: "соңғы жылдамдық", unit: "м/с" },
        { symbol: "v_0", meaning: "бастапқы жылдамдық", unit: "м/с" },
        { symbol: "a", meaning: "үдеу", unit: "м/с²" },
        { symbol: "s", meaning: "орын ауыстыру", unit: "м" }
      ],
      conditions: "Тұрақты үдеу кезінде. Тежелу кезінде \\(a < 0\\), тоқтаған кезде \\(v = 0\\).",
      law: "Кинематика — бірқалыпты үдемелі қозғалыс",
      related: ["mech_v_accel", "mech_s_accel"],
      example: "Автомобиль \\(v_0 = 20\\) м/с жылдамдықпен тежеледі, \\(a = -4\\) м/с². Тоқтаған жол: \\(0 = 400 - 8s\\), \\(s = 50\\) м.",
      difficulty: 2
    },
    {
      id: "mech_freefall",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Бос құлаудағы биіктік",
      latex: "h = \\frac{1}{2}gt^2",
      derivation: "Бос құлауда \\(v_0 = 0\\), \\(a = g\\). \\(s = v_0 t + \\frac{1}{2}at^2\\) формуласына қоямыз: \\(h = \\frac{1}{2}gt^2\\).",
      meaning: "Тыныштықтан бос құлаған дене \\(t\\) секундта жүретін биіктік. Ауа кедергісі ескерілмейді.",
      variables: [
        { symbol: "h", meaning: "биіктік", unit: "м" },
        { symbol: "g", meaning: "еркін түсу үдеуі (≈9,81 м/с²)", unit: "м/с²" },
        { symbol: "t", meaning: "уақыт", unit: "с" }
      ],
      conditions: "Ауа кедергісі жоқ деп есептегенде. Жер бетінде \\(g = 9{,}81\\) м/с², есептерде \\(g = 10\\) м/с² қолданылады.",
      law: "Кинематика + Ньютонның тартылыс заңы",
      related: ["mech_s_accel", "mech_v_accel", "mech_grav_g"],
      example: "Дене 5 с бос құлайды: \\(h = \\frac{1}{2} \\cdot 10 \\cdot 25 = 125\\) м.",
      difficulty: 1
    },
    {
      id: "mech_centripetal",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Центрге тартқыш үдеу",
      latex: "a_c = \\frac{v^2}{R} = \\omega^2 R",
      derivation: "Шеңбер бойымен қозғалғанда жылдамдық бағыты өзгереді. Геометриялық талдаудан: \\(\\Delta v / \\Delta t = v^2/R\\). Бұрыштық жылдамдық \\(\\omega = v/R\\) арқылы: \\(a_c = \\omega^2 R\\).",
      meaning: "Шеңбер орталығына бағытталған үдеу. Жылдамдықтың модулі өзгермейді, тек бағыты өзгереді.",
      variables: [
        { symbol: "a_c", meaning: "центрге тартқыш үдеу", unit: "м/с²" },
        { symbol: "v", meaning: "сызықтық жылдамдық", unit: "м/с" },
        { symbol: "R", meaning: "шеңбер радиусы", unit: "м" },
        { symbol: "\\omega", meaning: "бұрыштық жылдамдық", unit: "рад/с" }
      ],
      conditions: "Бірқалыпты шеңбер бойымен қозғалыс. Центрге тартқыш күш: \\(F_c = ma_c = mv^2/R\\).",
      law: "Кинематика — шеңбер бойымен қозғалыс",
      related: ["mech_newton2"],
      example: "Автомобиль \\(R = 50\\) м радиусты бұрылыста \\(v = 20\\) м/с жылдамдықпен жүреді: \\(a_c = 400/50 = 8\\) м/с².",
      difficulty: 2
    },
    {
      id: "mech_newton2",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Ньютонның II заңы",
      latex: "\\vec{F} = m\\vec{a}",
      derivation: "Ньютонның II заңы — тәжірибелік заң. Импульс арқылы: \\(\\vec{F} = d\\vec{p}/dt = d(m\\vec{v})/dt = m\\vec{a}\\) (масса тұрақты болғанда).",
      meaning: "Дененің үдеуі оған әсер ететін таза күшке тура пропорционал, массасына кері пропорционал. Механиканың іргелі заңы.",
      variables: [
        { symbol: "\\vec{F}", meaning: "таза күш (нетто)", unit: "Н = кг·м/с²" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "\\vec{a}", meaning: "үдеу", unit: "м/с²" }
      ],
      conditions: "Инерциялық санақ жүйесінде. Жылдамдық жарық жылдамдығынан әлдеқайда аз болғанда (\\(v \\ll c\\)). Масса тұрақты болғанда.",
      law: "Ньютонның II заңы (1687)",
      related: ["mech_gravity", "mech_friction", "mech_hook"],
      example: "5 кг массаға 30 Н күш әсер етеді: \\(a = F/m = 30/5 = 6\\) м/с².",
      difficulty: 1
    },
    {
      id: "mech_gravity",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Ауырлық күші (салмақ)",
      latex: "F_g = mg",
      derivation: "Ньютонның тартылыс заңынан: \\(F = GMm/R^2\\). Жер бетінде \\(g = GM/R^2 \\approx 9{,}81\\) м/с². Сонда \\(F_g = mg\\).",
      meaning: "Жер тартылысы нәтижесінде денеге әсер ететін күш. Тік төмен бағытталған.",
      variables: [
        { symbol: "F_g", meaning: "ауырлық күші", unit: "Н" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "g", meaning: "еркін түсу үдеуі", unit: "м/с²" }
      ],
      conditions: "Жер бетіне жақын (биіктік \\(h \\ll R_{Жер}\\)). Биіктікте \\(g\\) азаяды: \\(g_h = g(R/(R+h))^2\\).",
      law: "Ньютонның тартылыс заңы",
      related: ["mech_newton2", "mech_grav_universal"],
      example: "70 кг адамның ауырлық күші: \\(F_g = 70 \\cdot 9{,}81 = 686{,}7\\) Н.",
      difficulty: 1
    },
    {
      id: "mech_friction",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Сырғанау үйкелісі күші",
      latex: "F_{fr} = \\mu N",
      derivation: "Тәжірибелік заң. Үйкеліс күші беттің кедір-бұдырлығына және реакция күшіне тәуелді. \\(\\mu\\) — беттердің материалы мен күйіне байланысты коэффициент.",
      meaning: "Қозғалыс кезінде беттер арасында пайда болатын кедергі күші. Қозғалысқа қарсы бағытталған.",
      variables: [
        { symbol: "F_{fr}", meaning: "үйкеліс күші", unit: "Н" },
        { symbol: "\\mu", meaning: "сырғанау үйкелісі коэффициенті", unit: "өлшемсіз" },
        { symbol: "N", meaning: "тіреу реакциясы күші", unit: "Н" }
      ],
      conditions: "Тек сырғанау үйкелісі үшін. Тыныштық үйкелісі: \\(F_{fr,s} \\leq \\mu_s N\\). Жылдамдыққа тәуелді емес (Амонтон-Кулон заңы).",
      law: "Амонтон-Кулон үйкеліс заңы",
      related: ["mech_newton2"],
      example: "\\(\\mu = 0{,}3\\), \\(N = 100\\) Н: \\(F_{fr} = 0{,}3 \\cdot 100 = 30\\) Н.",
      difficulty: 1
    },
    {
      id: "mech_hook",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Гук заңы",
      latex: "F = kx",
      derivation: "Тәжірибелік заң (Роберт Гук, 1678). Серпімді деформация кезінде қалпына келтіруші күш деформацияға пропорционал.",
      meaning: "Серіппенің деформациясы кезінде пайда болатын серпімділік күші. Деформация шегінде ғана орындалады.",
      variables: [
        { symbol: "F", meaning: "серпімділік күші", unit: "Н" },
        { symbol: "k", meaning: "серіппенің қаттылық коэффициенті", unit: "Н/м" },
        { symbol: "x", meaning: "деформация (созылу немесе сығылу)", unit: "м" }
      ],
      conditions: "Тек серпімді деформация шегінде (пропорционалдылық шегіне дейін). Пластикалық деформацияда орындалмайды.",
      law: "Гук заңы (1678)",
      related: ["mech_newton2", "mech_spring_energy"],
      example: "\\(k = 200\\) Н/м серіппені \\(x = 0{,}05\\) м созу үшін: \\(F = 200 \\cdot 0{,}05 = 10\\) Н.",
      difficulty: 1
    },
    {
      id: "mech_grav_universal",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Бүкіл дүниежүзілік тартылыс заңы",
      latex: "F = G\\frac{m_1 m_2}{r^2}",
      derivation: "Ньютон Кеплер заңдарынан шығарды. Планеталардың орбиталық қозғалысын талдай отырып, тартылыс күші \\(r^2\\)-ке кері пропорционал екенін анықтады.",
      meaning: "Кез келген екі дене бір-бірін тартады. Күш массалардың көбейтіндісіне тура, ара қашықтықтың квадратына кері пропорционал.",
      variables: [
        { symbol: "F", meaning: "тартылыс күші", unit: "Н" },
        { symbol: "G", meaning: "тартылыс тұрақтысы (6,674×10⁻¹¹ Н·м²/кг²)", unit: "Н·м²/кг²" },
        { symbol: "m_1, m_2", meaning: "денелердің массалары", unit: "кг" },
        { symbol: "r", meaning: "денелер арасындағы қашықтық", unit: "м" }
      ],
      conditions: "Нүктелік массалар немесе сфералық симметриялы денелер үшін. Жалпы салыстырмалылық теориясы — жалпылама нұсқасы.",
      law: "Ньютонның тартылыс заңы (1687)",
      related: ["mech_gravity", "mech_grav_g"],
      example: "Жер (\\(M = 6 \\times 10^{24}\\) кг) мен Ай (\\(m = 7{,}3 \\times 10^{22}\\) кг) арасындағы тартылыс күші (\\(r = 3{,}84 \\times 10^8\\) м): \\(F \\approx 2 \\times 10^{20}\\) Н.",
      difficulty: 2
    },
    {
      id: "mech_grav_g",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Еркін түсу үдеуі",
      latex: "g = \\frac{GM}{R^2}",
      derivation: "\\(F_g = mg\\) және \\(F = GMm/R^2\\) теңдеулерін теңестіреміз: \\(mg = GMm/R^2\\), \\(g = GM/R^2\\).",
      meaning: "Жер бетінде барлық денелер бірдей үдеумен құлайды (ауа кедергісі болмаса). Жер массасы мен радиусына байланысты.",
      variables: [
        { symbol: "g", meaning: "еркін түсу үдеуі", unit: "м/с²" },
        { symbol: "G", meaning: "тартылыс тұрақтысы", unit: "Н·м²/кг²" },
        { symbol: "M", meaning: "планета массасы", unit: "кг" },
        { symbol: "R", meaning: "планета радиусы", unit: "м" }
      ],
      conditions: "Жер бетінде \\(g \\approx 9{,}81\\) м/с². Биіктікте азаяды. Полюстерде экватордан сәл жоғары.",
      law: "Ньютонның тартылыс заңы",
      related: ["mech_grav_universal", "mech_gravity"],
      example: "Марс үшін (\\(M = 6{,}4 \\times 10^{23}\\) кг, \\(R = 3{,}4 \\times 10^6\\) м): \\(g_{Mars} \\approx 3{,}7\\) м/с².",
      difficulty: 2
    },
    {
      id: "mech_work",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Механикалық жұмыс",
      latex: "A = Fs\\cos\\alpha",
      derivation: "Жұмыс — күш пен орын ауыстырудың скалярлық көбейтіндісі: \\(A = \\vec{F} \\cdot \\vec{s} = Fs\\cos\\alpha\\).",
      meaning: "Күш жасаған жұмыс. Күш бағытымен орын ауыстыру болғанда ғана жұмыс жасалады. \\(\\alpha = 90°\\) болса жұмыс нөл.",
      variables: [
        { symbol: "A", meaning: "жұмыс", unit: "Дж = Н·м" },
        { symbol: "F", meaning: "күш", unit: "Н" },
        { symbol: "s", meaning: "орын ауыстыру", unit: "м" },
        { symbol: "\\alpha", meaning: "күш пен орын ауыстыру арасындағы бұрыш", unit: "рад немесе °" }
      ],
      conditions: "Тұрақты күш үшін. Өзгермелі күш кезінде: \\(A = \\int F\\cos\\alpha\\,ds\\). Центрге тартқыш күш жұмыс жасамайды.",
      law: "Жұмыс анықтамасы",
      related: ["mech_kinetic", "mech_power"],
      example: "30 Н күш 5 м орын ауыстыруда 60° бұрышпен: \\(A = 30 \\cdot 5 \\cdot \\cos 60° = 75\\) Дж.",
      difficulty: 1
    },
    {
      id: "mech_kinetic",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Кинетикалық энергия",
      latex: "E_k = \\frac{mv^2}{2}",
      derivation: "Жұмыс-энергия теоремасынан: \\(A = \\int F\\,ds = \\int ma\\,ds = m\\int v\\,dv = mv^2/2 - mv_0^2/2\\). Тыныштықтан бастағанда \\(E_k = mv^2/2\\).",
      meaning: "Қозғалыстағы дененің механикалық энергиясы. Жылдамдықтың квадратына пропорционал.",
      variables: [
        { symbol: "E_k", meaning: "кинетикалық энергия", unit: "Дж" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "v", meaning: "жылдамдық", unit: "м/с" }
      ],
      conditions: "Классикалық механикада \\(v \\ll c\\). Релятивистік жағдайда: \\(E_k = (\\gamma - 1)mc^2\\).",
      law: "Жұмыс-энергия теоремасы",
      related: ["mech_work", "mech_potential", "mech_conservation"],
      example: "2 кг дене 10 м/с жылдамдықпен: \\(E_k = 2 \\cdot 100/2 = 100\\) Дж.",
      difficulty: 1
    },
    {
      id: "mech_potential",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Потенциалдық энергия (ауырлық)",
      latex: "E_p = mgh",
      derivation: "Ауырлық күшіне қарсы жасалған жұмыс: \\(A = mgh\\). Бұл жұмыс потенциалдық энергия ретінде сақталады.",
      meaning: "Биіктіктегі дененің орналасуына байланысты энергиясы. Нөл деңгейі еркін таңдалады.",
      variables: [
        { symbol: "E_p", meaning: "потенциалдық энергия", unit: "Дж" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "g", meaning: "еркін түсу үдеуі", unit: "м/с²" },
        { symbol: "h", meaning: "биіктік (нөл деңгейінен)", unit: "м" }
      ],
      conditions: "Жер бетіне жақын (\\(g\\) тұрақты). Нөл деңгейі еркін таңдалады, тек айырым маңызды.",
      law: "Консервативті күш жұмысы",
      related: ["mech_kinetic", "mech_conservation", "mech_spring_energy"],
      example: "5 кг дене 20 м биіктікте: \\(E_p = 5 \\cdot 10 \\cdot 20 = 1000\\) Дж.",
      difficulty: 1
    },
    {
      id: "mech_spring_energy",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Серіппенің потенциалдық энергиясы",
      latex: "E_p = \\frac{kx^2}{2}",
      derivation: "Серіппені \\(x\\) мөлшерге созу үшін жасалған жұмыс: \\(A = \\int_0^x kx'\\,dx' = kx^2/2\\).",
      meaning: "Деформацияланған серіппеде сақталған потенциалдық энергия. Деформацияның квадратына пропорционал.",
      variables: [
        { symbol: "E_p", meaning: "потенциалдық энергия", unit: "Дж" },
        { symbol: "k", meaning: "қаттылық коэффициенті", unit: "Н/м" },
        { symbol: "x", meaning: "деформация", unit: "м" }
      ],
      conditions: "Серпімді деформация шегінде (Гук заңы орындалғанда).",
      law: "Гук заңы + жұмыс анықтамасы",
      related: ["mech_hook", "mech_kinetic", "mech_conservation"],
      example: "\\(k = 500\\) Н/м, \\(x = 0{,}1\\) м: \\(E_p = 500 \\cdot 0{,}01/2 = 2{,}5\\) Дж.",
      difficulty: 2
    },
    {
      id: "mech_conservation",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Механикалық энергияның сақталу заңы",
      latex: "E_k + E_p = \\text{const}",
      derivation: "Тек консервативті күштер жұмыс жасаса, таза жұмыс нөлге тең: \\(\\Delta E_k + \\Delta E_p = 0\\), яғни \\(E_k + E_p = \\text{const}\\).",
      meaning: "Үйкеліс болмаса, кинетикалық және потенциалдық энергиялардың қосындысы тұрақты. Энергия бір түрден екіншісіне айналады.",
      variables: [
        { symbol: "E_k", meaning: "кинетикалық энергия", unit: "Дж" },
        { symbol: "E_p", meaning: "потенциалдық энергия", unit: "Дж" }
      ],
      conditions: "Тек консервативті күштер (ауырлық, серпімділік) жұмыс жасаған жағдайда. Үйкеліс болса: \\(E_k + E_p + Q = \\text{const}\\).",
      law: "Энергияның сақталу заңы",
      related: ["mech_kinetic", "mech_potential"],
      example: "10 м биіктіктен бос құлаған 2 кг дене жерге жеткенде: \\(v = \\sqrt{2gh} = \\sqrt{200} \\approx 14{,}1\\) м/с.",
      difficulty: 2
    },
    {
      id: "mech_power",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Механикалық қуат",
      latex: "P = \\frac{A}{t} = Fv",
      derivation: "Қуат — жұмыстың уақытқа қатынасы: \\(P = A/t\\). Тұрақты күш кезінде: \\(P = Fs/t = Fv\\).",
      meaning: "Уақыт бірлігінде жасалатын жұмыс. Жұмыс жасаудың жылдамдығы.",
      variables: [
        { symbol: "P", meaning: "қуат", unit: "Вт = Дж/с" },
        { symbol: "A", meaning: "жұмыс", unit: "Дж" },
        { symbol: "t", meaning: "уақыт", unit: "с" },
        { symbol: "F", meaning: "күш", unit: "Н" },
        { symbol: "v", meaning: "жылдамдық", unit: "м/с" }
      ],
      conditions: "\\(P = Fv\\) тек күш пен жылдамдық бір бағытта болғанда. Жалпы жағдайда: \\(P = Fv\\cos\\alpha\\).",
      law: "Жұмыс анықтамасы",
      related: ["mech_work"],
      example: "Автомобиль 1000 Н тарту күшімен 20 м/с жылдамдықпен: \\(P = 1000 \\cdot 20 = 20000\\) Вт = 20 кВт.",
      difficulty: 1
    },
    {
      id: "mech_momentum",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Дене импульсі",
      latex: "\\vec{p} = m\\vec{v}",
      derivation: "Ньютонның II заңының жалпылама түрі: \\(\\vec{F} = d\\vec{p}/dt\\). Импульс — қозғалыс мөлшерінің өлшемі.",
      meaning: "Дененің қозғалыс мөлшері. Масса мен жылдамдықтың векторлық көбейтіндісі.",
      variables: [
        { symbol: "\\vec{p}", meaning: "импульс", unit: "кг·м/с" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "\\vec{v}", meaning: "жылдамдық", unit: "м/с" }
      ],
      conditions: "Классикалық механикада. Релятивистік жағдайда: \\(p = \\gamma mv\\).",
      law: "Ньютонның II заңы (импульстік түрі)",
      related: ["mech_impulse_conservation", "mech_newton2"],
      example: "5 кг дене 8 м/с жылдамдықпен: \\(p = 5 \\cdot 8 = 40\\) кг·м/с.",
      difficulty: 1
    },
    {
      id: "mech_impulse_conservation",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Импульстің сақталу заңы",
      latex: "m_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}_1' + m_2\\vec{v}_2'",
      derivation: "Тұйық жүйеде Ньютонның III заңынан: \\(\\vec{F}_{12} = -\\vec{F}_{21}\\). Интегралдасақ: \\(\\Delta\\vec{p}_1 + \\Delta\\vec{p}_2 = 0\\), яғни жалпы импульс тұрақты.",
      meaning: "Тұйық жүйеде жалпы импульс сақталады. Соқтығысу, жарылыс, ракета қозғалысы — барлығы осы заңға негізделген.",
      variables: [
        { symbol: "m_1, m_2", meaning: "денелердің массалары", unit: "кг" },
        { symbol: "\\vec{v}_1, \\vec{v}_2", meaning: "бастапқы жылдамдықтар", unit: "м/с" },
        { symbol: "\\vec{v}_1', \\vec{v}_2'", meaning: "соңғы жылдамдықтар", unit: "м/с" }
      ],
      conditions: "Тұйық жүйеде (сыртқы күштер нөлге тең немесе ескерілмейтін қысқа уақытта). Серпімді және серпімсіз соқтығысуларда.",
      law: "Импульстің сақталу заңы",
      related: ["mech_momentum"],
      example: "3 кг дене 4 м/с, тыныштықтағы 2 кг денемен серпімсіз соқтығысады: \\(v' = 3 \\cdot 4/(3+2) = 2{,}4\\) м/с.",
      difficulty: 2
    },

    // ══════════════════════════════════════════════════════════
    // THERMODYNAMICS
    // ══════════════════════════════════════════════════════════
    {
      id: "thermo_ideal_gas",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Идеал газ күй теңдеуі (Клапейрон-Менделеев)",
      latex: "pV = nRT",
      derivation: "Бойль-Мариотт (\\(pV = \\text{const}\\) при \\(T = \\text{const}\\)), Шарль (\\(V/T = \\text{const}\\) при \\(p = \\text{const}\\)) және Гей-Люссак заңдарын біріктіру арқылы алынады.",
      meaning: "Идеал газдың қысымы, көлемі, мөлшері және температурасы арасындағы байланыс. Термодинамиканың іргелі теңдеуі.",
      variables: [
        { symbol: "p", meaning: "газ қысымы", unit: "Па" },
        { symbol: "V", meaning: "газ көлемі", unit: "м³" },
        { symbol: "n", meaning: "зат мөлшері", unit: "моль" },
        { symbol: "R", meaning: "универсал газ тұрақтысы (8,314 Дж/(моль·К))", unit: "Дж/(моль·К)" },
        { symbol: "T", meaning: "абсолют температура", unit: "К" }
      ],
      conditions: "Идеал газ үшін (молекулалар арасындағы өзара әрекеттесу ескерілмейді). Нақты газдар үшін — Ван-дер-Ваальс теңдеуі.",
      law: "Клапейрон-Менделеев теңдеуі",
      related: ["thermo_boyle", "thermo_charles", "thermo_gay_lussac"],
      example: "1 моль газ 300 К температурада, 1 атм қысымда: \\(V = nRT/p = 1 \\cdot 8{,}314 \\cdot 300 / 101325 \\approx 0{,}0246\\) м³ = 24,6 л.",
      difficulty: 2
    },
    {
      id: "thermo_boyle",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Бойль-Мариотт заңы",
      latex: "p_1 V_1 = p_2 V_2 = \\text{const}",
      derivation: "Идеал газ теңдеуінен \\(T = \\text{const}\\) болғанда: \\(pV = nRT = \\text{const}\\).",
      meaning: "Тұрақты температурада газдың қысымы мен көлемінің көбейтіндісі тұрақты. Изотермиялық процесс.",
      variables: [
        { symbol: "p_1, p_2", meaning: "бастапқы және соңғы қысым", unit: "Па" },
        { symbol: "V_1, V_2", meaning: "бастапқы және соңғы көлем", unit: "м³" }
      ],
      conditions: "Тұрақты температура (\\(T = \\text{const}\\)) және тұрақты зат мөлшері. Идеал газ үшін.",
      law: "Бойль-Мариотт заңы (1662/1676)",
      related: ["thermo_ideal_gas", "thermo_charles"],
      example: "Газ 2 атм қысымда 4 л. Изотермиялық процесте 1 атм болса: \\(V_2 = p_1V_1/p_2 = 2 \\cdot 4/1 = 8\\) л.",
      difficulty: 1
    },
    {
      id: "thermo_charles",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Шарль заңы",
      latex: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
      derivation: "Идеал газ теңдеуінен \\(p = \\text{const}\\) болғанда: \\(V/T = nR/p = \\text{const}\\).",
      meaning: "Тұрақты қысымда газдың көлемі абсолют температурасына тура пропорционал. Изобаралық процесс.",
      variables: [
        { symbol: "V_1, V_2", meaning: "бастапқы және соңғы көлем", unit: "м³" },
        { symbol: "T_1, T_2", meaning: "бастапқы және соңғы температура", unit: "К" }
      ],
      conditions: "Тұрақты қысым (\\(p = \\text{const}\\)). Температура Кельвинде болуы міндетті!",
      law: "Шарль заңы (1787)",
      related: ["thermo_ideal_gas", "thermo_boyle", "thermo_gay_lussac"],
      example: "Газ 300 К-де 2 л. 600 К-ге дейін қыздырғанда: \\(V_2 = V_1 T_2/T_1 = 2 \\cdot 600/300 = 4\\) л.",
      difficulty: 1
    },
    {
      id: "thermo_gay_lussac",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Гей-Люссак заңы",
      latex: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2}",
      derivation: "Идеал газ теңдеуінен \\(V = \\text{const}\\) болғанда: \\(p/T = nR/V = \\text{const}\\).",
      meaning: "Тұрақты көлемде газдың қысымы абсолют температурасына тура пропорционал. Изохоралық процесс.",
      variables: [
        { symbol: "p_1, p_2", meaning: "бастапқы және соңғы қысым", unit: "Па" },
        { symbol: "T_1, T_2", meaning: "бастапқы және соңғы температура", unit: "К" }
      ],
      conditions: "Тұрақты көлем (\\(V = \\text{const}\\)). Температура Кельвинде.",
      law: "Гей-Люссак заңы (1802)",
      related: ["thermo_ideal_gas", "thermo_boyle", "thermo_charles"],
      example: "Газ 300 К-де 1 атм. 450 К-ге дейін қыздырғанда: \\(p_2 = p_1 T_2/T_1 = 1 \\cdot 450/300 = 1{,}5\\) атм.",
      difficulty: 1
    },
    {
      id: "thermo_1st_law",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Термодинамиканың I заңы",
      latex: "\\Delta U = Q - A",
      derivation: "Энергияның сақталу заңының термодинамикалық жүйеге қолданылуы. Жүйеге берілген жылу ішкі энергияны арттырады және жұмыс жасауға жұмсалады.",
      meaning: "Жүйеге берілген жылу ішкі энергияның өзгерісіне және жүйе жасаған жұмысқа тең. Энергияның сақталу заңы.",
      variables: [
        { symbol: "\\Delta U", meaning: "ішкі энергияның өзгерісі", unit: "Дж" },
        { symbol: "Q", meaning: "жүйеге берілген жылу мөлшері", unit: "Дж" },
        { symbol: "A", meaning: "жүйе жасаған жұмыс", unit: "Дж" }
      ],
      conditions: "Барлық термодинамикалық процестерге қолданылады. Изохоралық: \\(A=0\\), \\(\\Delta U=Q\\). Изотермиялық: \\(\\Delta U=0\\), \\(Q=A\\). Адиабаталық: \\(Q=0\\), \\(\\Delta U=-A\\).",
      law: "Термодинамиканың I заңы",
      related: ["thermo_carnot", "thermo_work_gas"],
      example: "Жүйеге 800 Дж жылу берілді, жүйе 300 Дж жұмыс жасады: \\(\\Delta U = 800 - 300 = 500\\) Дж.",
      difficulty: 2
    },
    {
      id: "thermo_work_gas",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Газдың изобаралық жұмысы",
      latex: "A = p\\Delta V",
      derivation: "Газ \\(\\Delta V\\) мөлшерге кеңейгенде поршеньге жасайтын жұмыс: \\(A = F \\cdot \\Delta x = pS \\cdot \\Delta x = p\\Delta V\\).",
      meaning: "Тұрақты қысымда газдың кеңею немесе сығылу кезінде жасайтын жұмысы.",
      variables: [
        { symbol: "A", meaning: "газ жасаған жұмыс", unit: "Дж" },
        { symbol: "p", meaning: "қысым", unit: "Па" },
        { symbol: "\\Delta V", meaning: "көлем өзгерісі", unit: "м³" }
      ],
      conditions: "Тек изобаралық процесте (\\(p = \\text{const}\\)). Жалпы жағдайда: \\(A = \\int p\,dV\\).",
      law: "Термодинамиканың I заңы",
      related: ["thermo_1st_law"],
      example: "Газ 2 атм = 202650 Па қысымда 0,5 л-ден 1,5 л-ге дейін кеңейді: \\(A = 202650 \\cdot 0{,}001 = 202{,}65\\) Дж.",
      difficulty: 2
    },
    {
      id: "thermo_carnot",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Карно циклінің ПӘК",
      latex: "\\eta = 1 - \\frac{T_2}{T_1}",
      derivation: "Карно теоремасынан: кері айналымды жылу машинасының ПӘК тек температураларға тәуелді. \\(\\eta = A/Q_1 = (Q_1 - Q_2)/Q_1 = 1 - Q_2/Q_1 = 1 - T_2/T_1\\).",
      meaning: "Берілген температуралар арасында жұмыс жасайтын кез келген жылу машинасының максималды мүмкін ПӘК.",
      variables: [
        { symbol: "\\eta", meaning: "пайдалы әсер коэффициенті (ПӘК)", unit: "өлшемсіз (0-ден 1-ге дейін)" },
        { symbol: "T_1", meaning: "қыздырғыш температурасы", unit: "К" },
        { symbol: "T_2", meaning: "суытқыш температурасы", unit: "К" }
      ],
      conditions: "\\(T_1 > T_2\\) болуы міндетті. \\(\\eta < 1\\) — мәңгі қозғалтқыш мүмкін емес. Нақты машиналарда \\(\\eta < \\eta_{Carnot}\\).",
      law: "Карно теоремасы (1824)",
      related: ["thermo_1st_law"],
      example: "\\(T_1 = 800\\) К, \\(T_2 = 300\\) К: \\(\\eta = 1 - 300/800 = 0{,}625 = 62{,}5\\%\\).",
      difficulty: 2
    },
    {
      id: "thermo_mkt_energy",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Молекуланың орташа кинетикалық энергиясы",
      latex: "\\langle E_k \\rangle = \\frac{3}{2}kT",
      derivation: "МКТ-дан: газ қысымы \\(p = \\frac{1}{3}nm_0\\langle v^2 \\rangle\\). Идеал газ теңдеуімен салыстырып: \\(\\langle E_k \\rangle = \\frac{3}{2}kT\\).",
      meaning: "Температура — молекулалардың орташа кинетикалық энергиясының өлшемі. Температура жоғарылаған сайын молекулалар жылдамырақ қозғалады.",
      variables: [
        { symbol: "\\langle E_k \\rangle", meaning: "орташа кинетикалық энергия", unit: "Дж" },
        { symbol: "k", meaning: "Больцман тұрақтысы (1,38×10⁻²³ Дж/К)", unit: "Дж/К" },
        { symbol: "T", meaning: "абсолют температура", unit: "К" }
      ],
      conditions: "Идеал газ үшін. Бір атомды газда барлық энергия трансляциялық кинетикалық энергия.",
      law: "Молекулалық-кинетикалық теория",
      related: ["thermo_ideal_gas", "thermo_vrms"],
      example: "T = 300 К кезінде: \\(\\langle E_k \\rangle = 1{,}5 \\cdot 1{,}38 \\times 10^{-23} \\cdot 300 = 6{,}21 \\times 10^{-21}\\) Дж.",
      difficulty: 2
    },
    {
      id: "thermo_vrms",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Орташа квадраттық жылдамдық",
      latex: "v_{rms} = \\sqrt{\\frac{3RT}{M}}",
      derivation: "\\(\\langle E_k \\rangle = \\frac{3}{2}kT = \\frac{m_0 v_{rms}^2}{2}\\) теңдеуінен: \\(v_{rms} = \\sqrt{3kT/m_0} = \\sqrt{3RT/M}\\).",
      meaning: "Газ молекулаларының жылдамдықтарының квадраттарының орташасының квадрат түбірі. Температура мен молярлық массаға байланысты.",
      variables: [
        { symbol: "v_{rms}", meaning: "орташа квадраттық жылдамдық", unit: "м/с" },
        { symbol: "R", meaning: "универсал газ тұрақтысы", unit: "Дж/(моль·К)" },
        { symbol: "T", meaning: "абсолют температура", unit: "К" },
        { symbol: "M", meaning: "молярлық масса", unit: "кг/моль" }
      ],
      conditions: "Идеал газ үшін. Жеңіл газдар (H₂, He) жылдамырақ қозғалады.",
      law: "МКТ",
      related: ["thermo_mkt_energy"],
      example: "N₂ (\\(M = 0{,}028\\) кг/моль) T=300 К кезінде: \\(v_{rms} = \\sqrt{3 \\cdot 8{,}314 \\cdot 300/0{,}028} \\approx 517\\) м/с.",
      difficulty: 3
    },

    // ══════════════════════════════════════════════════════════
    // ELECTRICITY
    // ══════════════════════════════════════════════════════════
    {
      id: "el_coulomb",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Кулон заңы",
      latex: "F = k\\frac{|q_1 q_2|}{r^2}",
      derivation: "Тәжірибелік заң (Кулон, 1785). Кулон торсион таразысымен өлшеді. \\(k = 1/(4\\pi\\varepsilon_0) = 9 \\times 10^9\\) Н·м²/Кл².",
      meaning: "Екі нүктелік зарядтың өзара әрекеттесу күші. Тартылыс немесе тебіліс — зарядтардың таңбасына байланысты.",
      variables: [
        { symbol: "F", meaning: "электростатикалық күш", unit: "Н" },
        { symbol: "k", meaning: "Кулон тұрақтысы (9×10⁹ Н·м²/Кл²)", unit: "Н·м²/Кл²" },
        { symbol: "q_1, q_2", meaning: "зарядтар", unit: "Кл" },
        { symbol: "r", meaning: "зарядтар арасындағы қашықтық", unit: "м" }
      ],
      conditions: "Нүктелік зарядтар немесе сфералық симметриялы зарядталған денелер үшін. Вакуумда. Ортада: \\(F = kq_1q_2/(\\varepsilon r^2)\\).",
      law: "Кулон заңы (1785)",
      related: ["el_field", "el_potential"],
      example: "\\(q_1 = 2\\) мкКл, \\(q_2 = 3\\) мкКл, \\(r = 0{,}1\\) м: \\(F = 9 \\times 10^9 \\cdot 6 \\times 10^{-12}/0{,}01 = 5{,}4\\) Н.",
      difficulty: 1
    },
    {
      id: "el_field",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Электр өрісінің кернеулігі",
      latex: "E = \\frac{F}{q} = k\\frac{Q}{r^2}",
      derivation: "Кернеулік — сынама зарядқа әсер ететін күштің зарядқа қатынасы: \\(E = F/q\\). Нүктелік зарядтың өрісі Кулон заңынан: \\(E = kQ/r^2\\).",
      meaning: "Электр өрісінің күш сипаттамасы. Бірлік оң зарядқа әсер ететін күш.",
      variables: [
        { symbol: "E", meaning: "электр өрісінің кернеулігі", unit: "В/м = Н/Кл" },
        { symbol: "F", meaning: "зарядқа әсер ететін күш", unit: "Н" },
        { symbol: "q", meaning: "сынама заряд", unit: "Кл" },
        { symbol: "Q", meaning: "өріс тудырушы заряд", unit: "Кл" },
        { symbol: "r", meaning: "зарядтан қашықтық", unit: "м" }
      ],
      conditions: "Суперпозиция принципі: бірнеше зарядтың өрісі — жеке өрістердің векторлық қосындысы.",
      law: "Кулон заңы + өріс анықтамасы",
      related: ["el_coulomb", "el_potential"],
      example: "\\(Q = 1\\) мкКл зарядтан \\(r = 0{,}3\\) м қашықтықта: \\(E = 9 \\times 10^9 \\cdot 10^{-6}/0{,}09 = 10^5\\) В/м.",
      difficulty: 2
    },
    {
      id: "el_potential",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Электр потенциалы",
      latex: "\\varphi = k\\frac{Q}{r}",
      derivation: "Потенциал — зарядты шексіздіктен берілген нүктеге әкелу үшін жасалатын жұмыстың зарядқа қатынасы: \\(\\varphi = A_{\\infty \\to r}/q = kQ/r\\).",
      meaning: "Электр өрісінің энергетикалық сипаттамасы. Скаляр шама. Потенциалдар айырымы — кернеу.",
      variables: [
        { symbol: "\\varphi", meaning: "электр потенциалы", unit: "В = Дж/Кл" },
        { symbol: "k", meaning: "Кулон тұрақтысы", unit: "Н·м²/Кл²" },
        { symbol: "Q", meaning: "заряд", unit: "Кл" },
        { symbol: "r", meaning: "зарядтан қашықтық", unit: "м" }
      ],
      conditions: "Нүктелік заряд үшін. Суперпозиция принципі: \\(\\varphi = \\sum \\varphi_i\\) (скалярлық қосу).",
      law: "Электростатика",
      related: ["el_field", "el_coulomb", "el_capacitor"],
      example: "\\(Q = 2\\) мкКл зарядтан \\(r = 0{,}2\\) м: \\(\\varphi = 9 \\times 10^9 \\cdot 2 \\times 10^{-6}/0{,}2 = 9 \\times 10^4\\) В.",
      difficulty: 2
    },
    {
      id: "el_capacitor",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Конденсатор энергиясы",
      latex: "W = \\frac{CU^2}{2} = \\frac{Q^2}{2C}",
      derivation: "Конденсаторды зарядтау кезінде жасалатын жұмыс: \\(W = \\int_0^Q \\frac{q}{C}dq = Q^2/(2C) = CU^2/2\\).",
      meaning: "Зарядталған конденсаторда сақталатын электростатикалық энергия.",
      variables: [
        { symbol: "W", meaning: "конденсатор энергиясы", unit: "Дж" },
        { symbol: "C", meaning: "сыйымдылық", unit: "Ф" },
        { symbol: "U", meaning: "кернеу", unit: "В" },
        { symbol: "Q", meaning: "заряд", unit: "Кл" }
      ],
      conditions: "Жазық конденсатор сыйымдылығы: \\(C = \\varepsilon_0 \\varepsilon S/d\\).",
      law: "Электростатика",
      related: ["el_potential"],
      example: "\\(C = 100\\) мкФ, \\(U = 50\\) В: \\(W = 100 \\times 10^{-6} \\cdot 2500/2 = 0{,}125\\) Дж.",
      difficulty: 2
    },
    {
      id: "el_ohm",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Ом заңы (тізбек бөлігі)",
      latex: "I = \\frac{U}{R}",
      derivation: "Тәжірибелік заң (Ом, 1827). Металдарда электрондардың дрейфтік қозғалысынан: ток күші кернеуге пропорционал.",
      meaning: "Тізбек бөлігіндегі ток күші кернеуге тура, кедергіге кері пропорционал.",
      variables: [
        { symbol: "I", meaning: "ток күші", unit: "А" },
        { symbol: "U", meaning: "кернеу (потенциалдар айырымы)", unit: "В" },
        { symbol: "R", meaning: "электр кедергісі", unit: "Ом" }
      ],
      conditions: "Омдық (сызықтық) өткізгіштер үшін. Жартылай өткізгіштер, диодтар, газ разрядтары — Ом заңына бағынбайды.",
      law: "Ом заңы (1827)",
      related: ["el_ohm_full", "el_power", "el_joule"],
      example: "220 В кернеу 44 Ом кедергіге қосылған: \\(I = 220/44 = 5\\) А.",
      difficulty: 1
    },
    {
      id: "el_ohm_full",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Толық тізбек үшін Ом заңы",
      latex: "I = \\frac{\\varepsilon}{R + r}",
      derivation: "Батарея ЭҚК-і \\(\\varepsilon\\) сыртқы \\(R\\) және ішкі \\(r\\) кедергілерде кернеу түсімдерін тудырады: \\(\\varepsilon = IR + Ir\\).",
      meaning: "Нақты батарея тізбегіндегі ток. Ішкі кедергі \\(r\\) клеммалық кернеуді азайтады.",
      variables: [
        { symbol: "I", meaning: "ток күші", unit: "А" },
        { symbol: "\\varepsilon", meaning: "электр қозғаушы күш (ЭҚК)", unit: "В" },
        { symbol: "R", meaning: "сыртқы кедергі", unit: "Ом" },
        { symbol: "r", meaning: "ішкі кедергі", unit: "Ом" }
      ],
      conditions: "Клеммалық кернеу: \\(U = \\varepsilon - Ir\\). Тізбек ажыратылғанда: \\(U = \\varepsilon\\).",
      law: "Ом заңы (толық тізбек)",
      related: ["el_ohm", "el_power"],
      example: "\\(\\varepsilon = 12\\) В, \\(r = 1\\) Ом, \\(R = 5\\) Ом: \\(I = 12/6 = 2\\) А; \\(U = 12 - 2 = 10\\) В.",
      difficulty: 2
    },
    {
      id: "el_power",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Электр қуаты",
      latex: "P = UI = I^2R = \\frac{U^2}{R}",
      derivation: "Жұмыс: \\(A = qU = It \\cdot U\\). Қуат: \\(P = A/t = UI\\). Ом заңын қолданып: \\(P = I^2R = U^2/R\\).",
      meaning: "Электр тізбегінде уақыт бірлігінде бөлінетін немесе тұтынылатын энергия.",
      variables: [
        { symbol: "P", meaning: "электр қуаты", unit: "Вт" },
        { symbol: "U", meaning: "кернеу", unit: "В" },
        { symbol: "I", meaning: "ток күші", unit: "А" },
        { symbol: "R", meaning: "кедергі", unit: "Ом" }
      ],
      conditions: "Тұрақты ток үшін. Айнымалы токта: \\(P = U_{rms} I_{rms} \\cos\\phi\\).",
      law: "Электр жұмысы мен қуаты",
      related: ["el_ohm", "el_joule"],
      example: "220 В желіге 1000 Вт шайнек қосылған: \\(I = P/U = 1000/220 \\approx 4{,}55\\) А.",
      difficulty: 1
    },
    {
      id: "el_joule",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Джоуль-Ленц заңы",
      latex: "Q = I^2Rt",
      derivation: "Өткізгіштегі электрондар кедергімен соқтығысып кинетикалық энергиясын жылуға айналдырады: \\(Q = Pt = I^2Rt\\).",
      meaning: "Токтың өткізгіштен өтуі кезінде бөлінетін жылу мөлшері.",
      variables: [
        { symbol: "Q", meaning: "бөлінетін жылу", unit: "Дж" },
        { symbol: "I", meaning: "ток күші", unit: "А" },
        { symbol: "R", meaning: "кедергі", unit: "Ом" },
        { symbol: "t", meaning: "уақыт", unit: "с" }
      ],
      conditions: "Барлық өткізгіштерге қолданылады. Электр пешінің, шайнектің, лампаның жылу бөлуі осы заңға негізделген.",
      law: "Джоуль-Ленц заңы (1841)",
      related: ["el_power", "el_ohm"],
      example: "5 А ток 10 Ом кедергіден 2 минут өтеді: \\(Q = 25 \\cdot 10 \\cdot 120 = 30000\\) Дж = 30 кДж.",
      difficulty: 1
    },
    {
      id: "el_ampere",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Ампер күші",
      latex: "F = BIl\\sin\\alpha",
      derivation: "Токты өткізгіш — қозғалатын зарядтардың жиынтығы. Лоренц күштерінің қосындысы: \\(F = nqvBl\\sin\\alpha = BIl\\sin\\alpha\\).",
      meaning: "Магнит өрісіндегі токты өткізгішке әсер ететін күш.",
      variables: [
        { symbol: "F", meaning: "Ампер күші", unit: "Н" },
        { symbol: "B", meaning: "магнит индукциясы", unit: "Тл" },
        { symbol: "I", meaning: "ток күші", unit: "А" },
        { symbol: "l", meaning: "өткізгіш ұзындығы", unit: "м" },
        { symbol: "\\alpha", meaning: "ток бағыты мен \\(\\vec{B}\\) арасындағы бұрыш", unit: "°" }
      ],
      conditions: "Бірқалыпты магнит өрісінде тік өткізгіш үшін. Бағытын сол қол ережесімен анықтайды.",
      law: "Ампер заңы",
      related: ["el_lorentz", "el_faraday"],
      example: "\\(B = 0{,}5\\) Тл, \\(I = 3\\) А, \\(l = 0{,}2\\) м, \\(\\alpha = 90°\\): \\(F = 0{,}5 \\cdot 3 \\cdot 0{,}2 = 0{,}3\\) Н.",
      difficulty: 2
    },
    {
      id: "el_lorentz",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Лоренц күші",
      latex: "F = qvB\\sin\\alpha",
      derivation: "Магнит өрісіндегі қозғалатын зарядқа әсер ететін күш. Максвелл теориясынан шығады.",
      meaning: "Магнит өрісіндегі қозғалатын зарядталған бөлшекке әсер ететін күш. Жылдамдыққа перпендикуляр — жұмыс жасамайды.",
      variables: [
        { symbol: "F", meaning: "Лоренц күші", unit: "Н" },
        { symbol: "q", meaning: "заряд", unit: "Кл" },
        { symbol: "v", meaning: "жылдамдық", unit: "м/с" },
        { symbol: "B", meaning: "магнит индукциясы", unit: "Тл" },
        { symbol: "\\alpha", meaning: "жылдамдық пен \\(\\vec{B}\\) арасындағы бұрыш", unit: "°" }
      ],
      conditions: "Лоренц күші жұмыс жасамайды (жылдамдыққа перпендикуляр). Бөлшек магнит өрісінде шеңбер бойымен қозғалады: \\(r = mv/(qB)\\).",
      law: "Лоренц күші",
      related: ["el_ampere"],
      example: "Электрон (\\(q = 1{,}6 \\times 10^{-19}\\) Кл) \\(v = 10^6\\) м/с, \\(B = 0{,}1\\) Тл: \\(F = 1{,}6 \\times 10^{-14}\\) Н.",
      difficulty: 2
    },
    {
      id: "el_faraday",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Фарадей заңы (электромагниттік индукция)",
      latex: "\\varepsilon = -\\frac{\\Delta\\Phi}{\\Delta t}",
      derivation: "Тәжірибелік заң (Фарадей, 1831). Магнит ағынының өзгерісі ЭҚК тудырады. Минус таңбасы — Ленц ережесі.",
      meaning: "Контурдағы магнит ағынының өзгерісі индукция ЭҚК тудырады. Электр генераторларының негізі.",
      variables: [
        { symbol: "\\varepsilon", meaning: "индукция ЭҚК", unit: "В" },
        { symbol: "\\Delta\\Phi", meaning: "магнит ағынының өзгерісі", unit: "Вб" },
        { symbol: "\\Delta t", meaning: "уақыт аралығы", unit: "с" }
      ],
      conditions: "Магнит ағыны: \\(\\Phi = BS\\cos\\alpha\\). Ленц ережесі: индукция тогы негізгі ағынның өзгерісіне қарсы.",
      law: "Фарадей заңы (1831)",
      related: ["el_ampere", "el_self_induction"],
      example: "Контурдағы ағын 0,02 с ішінде 0,5 Вб-ден 0,1 Вб-ге дейін кемиді: \\(\\varepsilon = 0{,}4/0{,}02 = 20\\) В.",
      difficulty: 2
    },
    {
      id: "el_self_induction",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Катушканың магниттік энергиясы",
      latex: "W = \\frac{LI^2}{2}",
      derivation: "Катушканы зарядтау кезінде жасалатын жұмыс: \\(W = \\int_0^I L i\,di = LI^2/2\\).",
      meaning: "Токты катушкада сақталатын магниттік энергия. Конденсатордың электростатикалық энергиясына ұқсас.",
      variables: [
        { symbol: "W", meaning: "магниттік энергия", unit: "Дж" },
        { symbol: "L", meaning: "индуктивтілік", unit: "Гн" },
        { symbol: "I", meaning: "ток күші", unit: "А" }
      ],
      conditions: "Тұрақты ток кезінде. LC-тербелістерде энергия конденсатор мен катушка арасында алмасады.",
      law: "Өзіндік индукция",
      related: ["el_faraday", "el_capacitor"],
      example: "\\(L = 0{,}5\\) Гн, \\(I = 4\\) А: \\(W = 0{,}5 \\cdot 16/2 = 4\\) Дж.",
      difficulty: 3
    },

    // ══════════════════════════════════════════════════════════
    // WAVES
    // ══════════════════════════════════════════════════════════
    {
      id: "wav_pendulum",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Математикалық маятник периоды",
      latex: "T = 2\\pi\\sqrt{\\frac{l}{g}}",
      derivation: "Маятниктің қозғалыс теңдеуі: \\(\\ddot{\\theta} + (g/l)\\theta = 0\\) (кішкентай бұрышта). Бұл — гармоникалық осциллятор теңдеуі, \\(\\omega^2 = g/l\\), \\(T = 2\\pi/\\omega\\).",
      meaning: "Математикалық маятниктің тербеліс периоды тек ұзындыққа және \\(g\\)-ге тәуелді. Массаға тәуелді емес!",
      variables: [
        { symbol: "T", meaning: "тербеліс периоды", unit: "с" },
        { symbol: "l", meaning: "маятник ұзындығы", unit: "м" },
        { symbol: "g", meaning: "еркін түсу үдеуі", unit: "м/с²" }
      ],
      conditions: "Кішкентай бұрышта (\\(\\theta < 15°\\)). Жіп массасы ескерілмейді. Ауа кедергісі жоқ.",
      law: "Гармоникалық тербеліс",
      related: ["wav_spring", "wav_harmonic"],
      example: "\\(l = 1\\) м, \\(g = 10\\) м/с²: \\(T = 2\\pi\\sqrt{0{,}1} = 2\\pi \\cdot 0{,}316 \\approx 1{,}99\\) с.",
      difficulty: 1
    },
    {
      id: "wav_spring",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Серіппелі маятник периоды",
      latex: "T = 2\\pi\\sqrt{\\frac{m}{k}}",
      derivation: "Серіппелі жүйенің қозғалыс теңдеуі: \\(m\\ddot{x} = -kx\\), яғни \\(\\ddot{x} + (k/m)x = 0\\). \\(\\omega^2 = k/m\\), \\(T = 2\\pi/\\omega\\).",
      meaning: "Серіппелі маятниктің тербеліс периоды массаға тура, қаттылыққа кері пропорционал.",
      variables: [
        { symbol: "T", meaning: "тербеліс периоды", unit: "с" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "k", meaning: "серіппенің қаттылық коэффициенті", unit: "Н/м" }
      ],
      conditions: "Серпімді деформация шегінде (Гук заңы). Тік немесе көлденең серіппе.",
      law: "Гармоникалық тербеліс",
      related: ["wav_pendulum", "wav_harmonic"],
      example: "\\(m = 0{,}5\\) кг, \\(k = 200\\) Н/м: \\(T = 2\\pi\\sqrt{0{,}5/200} = 2\\pi \\cdot 0{,}05 \\approx 0{,}314\\) с.",
      difficulty: 1
    },
    {
      id: "wav_harmonic",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Гармоникалық тербеліс теңдеуі",
      latex: "x(t) = A\\cos(\\omega t + \\varphi_0)",
      derivation: "Гармоникалық осциллятор теңдеуінің жалпы шешімі: \\(\\ddot{x} + \\omega^2 x = 0\\). Шешімі: \\(x = A\\cos(\\omega t + \\varphi_0)\\).",
      meaning: "Гармоникалық тербелістегі координатаның уақытқа тәуелділігі. Косинус (немесе синус) функциясы.",
      variables: [
        { symbol: "x", meaning: "ауытқу", unit: "м" },
        { symbol: "A", meaning: "амплитуда", unit: "м" },
        { symbol: "\\omega", meaning: "циклдік жиілік", unit: "рад/с" },
        { symbol: "t", meaning: "уақыт", unit: "с" },
        { symbol: "\\varphi_0", meaning: "бастапқы фаза", unit: "рад" }
      ],
      conditions: "Сөнбейтін тербеліс үшін. Жылдамдық: \\(v = -A\\omega\\sin(\\omega t + \\varphi_0)\\). Үдеу: \\(a = -A\\omega^2\\cos(\\omega t + \\varphi_0)\\).",
      law: "Гармоникалық тербеліс",
      related: ["wav_pendulum", "wav_spring"],
      example: "\\(A = 0{,}1\\) м, \\(f = 2\\) Гц: \\(\\omega = 4\\pi\\) рад/с, \\(x(t) = 0{,}1\\cos(4\\pi t)\\) м.",
      difficulty: 2
    },
    {
      id: "wav_wave_speed",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Толқын жылдамдығы",
      latex: "v = \\lambda f = \\frac{\\lambda}{T}",
      derivation: "Толқын бір период \\(T\\) ішінде бір толқын ұзындығы \\(\\lambda\\) жол жүреді: \\(v = \\lambda/T = \\lambda f\\).",
      meaning: "Толқынның кеңістікте таралу жылдамдығы. Ортаның қасиетіне байланысты.",
      variables: [
        { symbol: "v", meaning: "толқын жылдамдығы", unit: "м/с" },
        { symbol: "\\lambda", meaning: "толқын ұзындығы", unit: "м" },
        { symbol: "f", meaning: "жиілік", unit: "Гц" },
        { symbol: "T", meaning: "период", unit: "с" }
      ],
      conditions: "Барлық толқын түрлеріне қолданылады. Дыбыс ауада: \\(v \\approx 340\\) м/с. Жарық вакуумда: \\(c = 3 \\times 10^8\\) м/с.",
      law: "Толқын теориясы",
      related: ["wav_harmonic"],
      example: "Дыбыс жиілігі 440 Гц, ауадағы жылдамдығы 340 м/с: \\(\\lambda = 340/440 \\approx 0{,}77\\) м.",
      difficulty: 1
    },

    // ══════════════════════════════════════════════════════════
    // OPTICS
    // ══════════════════════════════════════════════════════════
    {
      id: "opt_snell",
      moduleId: "optics",
      moduleName: "Оптика",
      name: "Снеллиус заңы (жарықтың сынуы)",
      latex: "n_1\\sin\\theta_1 = n_2\\sin\\theta_2",
      derivation: "Гюйгенс принципінен немесе Ферма принципінен шығарылады. Жарық жылдамдығы ортада: \\(v = c/n\\). Толқын фронтының геометриясынан: \\(n_1\\sin\\theta_1 = n_2\\sin\\theta_2\\).",
      meaning: "Жарықтың бір ортадан екіншісіне өткенде бұрылу заңы. Сыну көрсеткіші жоғары ортада бұрыш кішірейеді.",
      variables: [
        { symbol: "n_1, n_2", meaning: "бірінші және екінші ортаның сыну көрсеткіштері", unit: "өлшемсіз" },
        { symbol: "\\theta_1", meaning: "түсу бұрышы (нормальмен)", unit: "°" },
        { symbol: "\\theta_2", meaning: "сыну бұрышы (нормальмен)", unit: "°" }
      ],
      conditions: "Вакуум үшін \\(n=1\\), шыны \\(n \\approx 1{,}5\\), су \\(n \\approx 1{,}33\\). Толық ішкі шағылу: \\(\\sin\\theta_c = n_2/n_1\\) (\\(n_1 > n_2\\)).",
      law: "Снеллиус заңы (1621)",
      related: ["opt_lens", "opt_tir"],
      example: "Жарық ауадан (\\(n_1=1\\)) шыныға (\\(n_2=1{,}5\\)) 30° бұрышпен түседі: \\(\\sin\\theta_2 = \\sin 30°/1{,}5 = 0{,}333\\), \\(\\theta_2 \\approx 19{,}5°\\).",
      difficulty: 2
    },
    {
      id: "opt_tir",
      moduleId: "optics",
      moduleName: "Оптика",
      name: "Толық ішкі шағылудың критикалық бұрышы",
      latex: "\\sin\\theta_c = \\frac{n_2}{n_1}",
      derivation: "Снеллиус заңынан \\(\\theta_2 = 90°\\) болғанда: \\(n_1\\sin\\theta_c = n_2\\sin 90° = n_2\\), яғни \\(\\sin\\theta_c = n_2/n_1\\).",
      meaning: "Тығыз ортадан сирек ортаға өткенде, критикалық бұрыштан үлкен бұрышта жарық толығымен шағылады. Оптикалық талшықтың негізі.",
      variables: [
        { symbol: "\\theta_c", meaning: "критикалық бұрыш", unit: "°" },
        { symbol: "n_1", meaning: "тығыз ортаның сыну көрсеткіші", unit: "өлшемсіз" },
        { symbol: "n_2", meaning: "сирек ортаның сыну көрсеткіші", unit: "өлшемсіз" }
      ],
      conditions: "\\(n_1 > n_2\\) болуы міндетті (тығыз ортадан сирек ортаға). Оптикалық талшықта: \\(n_{шыны} > n_{қабық}\\).",
      law: "Снеллиус заңы",
      related: ["opt_snell"],
      example: "Шыны (\\(n_1=1{,}5\\)) мен ауа (\\(n_2=1\\)) шекарасы: \\(\\sin\\theta_c = 1/1{,}5 = 0{,}667\\), \\(\\theta_c \\approx 41{,}8°\\).",
      difficulty: 2
    },
    {
      id: "opt_lens",
      moduleId: "optics",
      moduleName: "Оптика",
      name: "Жұқа линза формуласы",
      latex: "\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{v}",
      derivation: "Геометриялық оптика заңдарынан (шағылу + сыну). Жұқа линза жуықтауында: \\(1/f = 1/d_o + 1/d_i\\).",
      meaning: "Жұқа линзадағы зат, кескін және фокус ара қашықтықтарының байланысы.",
      variables: [
        { symbol: "f", meaning: "фокус ара қашықтығы", unit: "м" },
        { symbol: "d", meaning: "заттан линзаға дейінгі қашықтық", unit: "м" },
        { symbol: "v", meaning: "кескіннен линзаға дейінгі қашықтық", unit: "м" }
      ],
      conditions: "Жинақтаушы линза: \\(f > 0\\). Шашыратқыш линза: \\(f < 0\\). Нақты кескін: \\(v > 0\\). Жалған кескін: \\(v < 0\\). Оптикалық күш: \\(D = 1/f\\) (дптр).",
      law: "Геометриялық оптика",
      related: ["opt_snell", "opt_magnification"],
      example: "\\(f = 20\\) см, \\(d = 30\\) см: \\(1/v = 1/20 - 1/30 = 1/60\\), \\(v = 60\\) см (нақты кескін).",
      difficulty: 2
    },
    {
      id: "opt_magnification",
      moduleId: "optics",
      moduleName: "Оптика",
      name: "Линзаның үлкейтуі",
      latex: "\\Gamma = \\frac{v}{d} = \\frac{h'}{h}",
      derivation: "Ұқсас үшбұрыштардан: кескін биіктігінің зат биіктігіне қатынасы кескін мен зат қашықтықтарының қатынасына тең.",
      meaning: "Линзаның кескінді үлкейту немесе кішірейту коэффициенті. \\(|\\Gamma| > 1\\) — үлкейту, \\(|\\Gamma| < 1\\) — кішірейту.",
      variables: [
        { symbol: "\\Gamma", meaning: "үлкейту", unit: "өлшемсіз" },
        { symbol: "v", meaning: "кескін қашықтығы", unit: "м" },
        { symbol: "d", meaning: "зат қашықтығы", unit: "м" },
        { symbol: "h', h", meaning: "кескін және зат биіктіктері", unit: "м" }
      ],
      conditions: "Теріс мән — кескін төңкерілген. Оң мән — тік кескін (жалған кескін).",
      law: "Геометриялық оптика",
      related: ["opt_lens"],
      example: "\\(d = 30\\) см, \\(v = 60\\) см: \\(\\Gamma = 60/30 = 2\\) (2 есе үлкейтілген, төңкерілген).",
      difficulty: 2
    },
    {
      id: "opt_young",
      moduleId: "optics",
      moduleName: "Оптика",
      name: "Юнг тәжірибесіндегі жолақ аралығы",
      latex: "\\Delta x = \\frac{\\lambda L}{d}",
      derivation: "Екі саңылаудан шыққан толқындардың жол айырымы: \\(\\Delta = d\\sin\\theta \\approx dx/L\\). Жарық жолақтары: \\(\\Delta = m\\lambda\\), яғни \\(x_m = m\\lambda L/d\\). Жолақ аралығы: \\(\\Delta x = \\lambda L/d\\).",
      meaning: "Юнг тәжірибесіндегі интерференциялық жолақтар арасындағы қашықтық.",
      variables: [
        { symbol: "\\Delta x", meaning: "жолақ аралығы", unit: "м" },
        { symbol: "\\lambda", meaning: "жарық толқын ұзындығы", unit: "м" },
        { symbol: "L", meaning: "саңылаулардан экранға дейінгі қашықтық", unit: "м" },
        { symbol: "d", meaning: "саңылаулар арасындағы қашықтық", unit: "м" }
      ],
      conditions: "\\(L \\gg d\\) болуы керек. Когерентті жарық қажет. Жарық жолақтары: \\(\\Delta = m\\lambda\\). Қараңғы жолақтар: \\(\\Delta = (m+1/2)\\lambda\\).",
      law: "Жарықтың интерференциясы",
      related: ["opt_diffraction"],
      example: "\\(\\lambda = 600\\) нм, \\(L = 2\\) м, \\(d = 0{,}5\\) мм: \\(\\Delta x = 600 \\times 10^{-9} \\cdot 2/5 \\times 10^{-4} = 2{,}4\\) мм.",
      difficulty: 3
    },
    {
      id: "opt_diffraction",
      moduleId: "optics",
      moduleName: "Оптика",
      name: "Дифракциялық тор формуласы",
      latex: "d\\sin\\theta = m\\lambda",
      derivation: "Дифракциялық тордың \\(d\\) периодты саңылауларынан шыққан толқындардың жол айырымы \\(d\\sin\\theta\\). Күшейту шарты: \\(d\\sin\\theta = m\\lambda\\).",
      meaning: "Дифракциялық тордан шыққан жарықтың максимум бағыттарын анықтайды. Спектрлерді зерттеуге қолданылады.",
      variables: [
        { symbol: "d", meaning: "тор периоды (саңылаулар арасындағы қашықтық)", unit: "м" },
        { symbol: "\\theta", meaning: "дифракция бұрышы", unit: "°" },
        { symbol: "m", meaning: "дифракция реті (0, ±1, ±2, ...)", unit: "өлшемсіз" },
        { symbol: "\\lambda", meaning: "толқын ұзындығы", unit: "м" }
      ],
      conditions: "\\(d\\sin\\theta \\leq d\\) болуы керек, яғни \\(m \\leq d/\\lambda\\). Тор периоды: \\(d = 1/N\\), мұнда \\(N\\) — 1 мм-дегі саңылаулар саны.",
      law: "Жарықтың дифракциясы",
      related: ["opt_young"],
      example: "\\(d = 2\\) мкм, \\(\\lambda = 500\\) нм, \\(m = 1\\): \\(\\sin\\theta = 500/2000 = 0{,}25\\), \\(\\theta \\approx 14{,}5°\\).",
      difficulty: 3
    },

    // ══════════════════════════════════════════════════════════
    // QUANTUM PHYSICS
    // ══════════════════════════════════════════════════════════
    {
      id: "qm_photon",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Фотон энергиясы",
      latex: "E = h\\nu = \\frac{hc}{\\lambda}",
      derivation: "Планк гипотезасы (1900): жарық энергиясы үздіксіз емес, кванттар түрінде шығарылады. Фотон энергиясы жиілікке пропорционал.",
      meaning: "Жарық фотонының энергиясы. Жиілік жоғары болған сайын фотон энергиясы жоғары (рентген > көрінетін жарық > инфрақызыл).",
      variables: [
        { symbol: "E", meaning: "фотон энергиясы", unit: "Дж немесе эВ" },
        { symbol: "h", meaning: "Планк тұрақтысы (6,626×10⁻³⁴ Дж·с)", unit: "Дж·с" },
        { symbol: "\\nu", meaning: "жарық жиілігі", unit: "Гц" },
        { symbol: "c", meaning: "жарық жылдамдығы (3×10⁸ м/с)", unit: "м/с" },
        { symbol: "\\lambda", meaning: "толқын ұзындығы", unit: "м" }
      ],
      conditions: "1 эВ = 1,6×10⁻¹⁹ Дж. Көрінетін жарық: \\(\\lambda = 400-700\\) нм, \\(E \\approx 1{,}8-3{,}1\\) эВ.",
      law: "Планк кванттық гипотезасы (1900)",
      related: ["qm_photoeffect", "qm_debroglie"],
      example: "\\(\\lambda = 500\\) нм жасыл жарықтың фотон энергиясы: \\(E = hc/\\lambda = 6{,}626 \\times 10^{-34} \\cdot 3 \\times 10^8 / 5 \\times 10^{-7} = 3{,}98 \\times 10^{-19}\\) Дж \\(\\approx 2{,}49\\) эВ.",
      difficulty: 2
    },
    {
      id: "qm_photoeffect",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Фотоэффект теңдеуі (Эйнштейн)",
      latex: "h\\nu = A + \\frac{mv^2}{2}",
      derivation: "Эйнштейн (1905): фотон металл электронымен соқтығысады. Фотон энергиясы шығу жұмысына және электронның кинетикалық энергиясына жұмсалады.",
      meaning: "Фотоэффект кезінде фотон энергиясы электронды металдан шығаруға (шығу жұмысы) және оған кинетикалық энергия беруге жұмсалады.",
      variables: [
        { symbol: "h\\nu", meaning: "фотон энергиясы", unit: "Дж" },
        { symbol: "A", meaning: "шығу жұмысы", unit: "Дж немесе эВ" },
        { symbol: "mv^2/2", meaning: "электронның максималды кинетикалық энергиясы", unit: "Дж" }
      ],
      conditions: "Қызыл шек: \\(\\nu_0 = A/h\\) — фотоэффект басталатын минималды жиілік. \\(\\nu < \\nu_0\\) болса фотоэффект болмайды.",
      law: "Эйнштейн фотоэффект теңдеуі (1905)",
      related: ["qm_photon", "qm_bohr"],
      example: "\\(A = 2\\) эВ металға \\(\\nu = 8 \\times 10^{14}\\) Гц жарық түседі: \\(E_k = h\\nu - A = 3{,}31 - 2 = 1{,}31\\) эВ.",
      difficulty: 2
    },
    {
      id: "qm_debroglie",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "де Бройль толқын ұзындығы",
      latex: "\\lambda = \\frac{h}{mv} = \\frac{h}{p}",
      derivation: "де Бройль (1924): жарыққа толқын-бөлшек дуализмі тән болса, материяға да тән болуы керек. Фотон үшін \\(p = h/\\lambda\\), демек кез келген бөлшек үшін \\(\\lambda = h/p\\).",
      meaning: "Кез келген қозғалатын бөлшекке толқын ұзындығы сәйкес келеді. Электрон микроскопының негізі.",
      variables: [
        { symbol: "\\lambda", meaning: "де Бройль толқын ұзындығы", unit: "м" },
        { symbol: "h", meaning: "Планк тұрақтысы", unit: "Дж·с" },
        { symbol: "m", meaning: "бөлшек массасы", unit: "кг" },
        { symbol: "v", meaning: "бөлшек жылдамдығы", unit: "м/с" },
        { symbol: "p", meaning: "бөлшек импульсі", unit: "кг·м/с" }
      ],
      conditions: "Макроскопиялық денелерде \\(\\lambda\\) өте кішкентай (байқалмайды). Электрондарда байқалады (Дэвиссон-Джермер тәжірибесі, 1927).",
      law: "де Бройль гипотезасы (1924)",
      related: ["qm_photon", "qm_heisenberg"],
      example: "Электрон (\\(m = 9{,}11 \\times 10^{-31}\\) кг) \\(v = 10^6\\) м/с жылдамдықпен: \\(\\lambda = 6{,}626 \\times 10^{-34}/(9{,}11 \\times 10^{-25}) \\approx 0{,}73\\) нм.",
      difficulty: 3
    },
    {
      id: "qm_bohr",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Сутегі атомының энергия деңгейлері",
      latex: "E_n = -\\frac{13{,}6}{n^2} \\text{ эВ}",
      derivation: "Бор постулаттарынан: электрон тек \\(mvr = n\\hbar\\) шартын қанағаттандыратын орбиталарда болады. Кулон күші мен центрге тартқыш күшті теңестіріп, энергияны есептейміз.",
      meaning: "Сутегі атомының электроны тек белгілі энергия деңгейлерінде болады. Негізгі күй: \\(n=1\\), \\(E_1 = -13{,}6\\) эВ.",
      variables: [
        { symbol: "E_n", meaning: "n-ші деңгейдің энергиясы", unit: "эВ" },
        { symbol: "n", meaning: "бас кванттық сан (1, 2, 3, ...)", unit: "өлшемсіз" }
      ],
      conditions: "Тек сутегі атомы үшін дәл. Сәуле шығару: \\(h\\nu = E_n - E_m\\) (\\(n > m\\)). Бальмер сериясы: \\(m=2\\), \\(n=3,4,5,...\\)",
      law: "Бор атом моделі (1913)",
      related: ["qm_photon", "qm_photoeffect"],
      example: "Бальмер сериясының бірінші сызығы (\\(n=3 \\to n=2\\)): \\(\\Delta E = 13{,}6(1/4 - 1/9) = 1{,}89\\) эВ, \\(\\lambda = hc/\\Delta E \\approx 656\\) нм (қызыл).",
      difficulty: 3
    },
    {
      id: "qm_heisenberg",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Гейзенберг белгісіздік принципі",
      latex: "\\Delta x \\cdot \\Delta p \\geq \\frac{\\hbar}{2}",
      derivation: "Толқын пакетінің математикалық талдауынан: координата мен импульстің Фурье-трансформациялары бір-бірімен байланысты. Бір шаманы дәл өлшеген сайын екіншісінің белгісіздігі артады.",
      meaning: "Бөлшектің координатасы мен импульсін бір мезгілде дәл өлшеу мүмкін емес. Бұл — табиғаттың іргелі қасиеті.",
      variables: [
        { symbol: "\\Delta x", meaning: "координата белгісіздігі", unit: "м" },
        { symbol: "\\Delta p", meaning: "импульс белгісіздігі", unit: "кг·м/с" },
        { symbol: "\\hbar", meaning: "қысқартылған Планк тұрақтысы (h/2π = 1,055×10⁻³⁴ Дж·с)", unit: "Дж·с" }
      ],
      conditions: "Энергия-уақыт белгісіздігі: \\(\\Delta E \\cdot \\Delta t \\geq \\hbar/2\\). Классикалық механикада \\(\\hbar \\to 0\\) деп есептеледі.",
      law: "Гейзенберг белгісіздік принципі (1927)",
      related: ["qm_debroglie"],
      example: "Электронның орны \\(\\Delta x = 0{,}1\\) нм дәлдікпен белгілі болса: \\(\\Delta p \\geq \\hbar/(2\\Delta x) = 1{,}055 \\times 10^{-25}\\) кг·м/с.",
      difficulty: 4
    },

    // ══════════════════════════════════════════════════════════
    // NUCLEAR PHYSICS
    // ══════════════════════════════════════════════════════════
    {
      id: "nuc_binding",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Байланыс энергиясы",
      latex: "E_{св} = \\Delta m \\cdot c^2",
      derivation: "Эйнштейн масса-энергия эквиваленттілігінен: масса дефекті \\(\\Delta m = Zm_p + Nm_n - m_{ядро}\\) ядроны бөлшектерге ыдырату үшін қажетті энергияға сәйкес.",
      meaning: "Ядроны жеке нуклондарға ыдырату үшін қажетті энергия. Ядроның тұрақтылығының өлшемі.",
      variables: [
        { symbol: "E_{св}", meaning: "байланыс энергиясы", unit: "МэВ немесе Дж" },
        { symbol: "\\Delta m", meaning: "масса дефекті", unit: "кг немесе а.м.б." },
        { symbol: "c", meaning: "жарық жылдамдығы", unit: "м/с" }
      ],
      conditions: "1 а.м.б. = 931,5 МэВ. Меншікті байланыс энергиясы: \\(\\varepsilon = E_{св}/A\\). Максимум — темір (Fe-56) ядросында.",
      law: "Эйнштейн масса-энергия эквиваленттілігі",
      related: ["nuc_decay", "mod_mc2"],
      example: "Гелий-4 үшін \\(\\Delta m = 0{,}03038\\) а.м.б.: \\(E_{св} = 0{,}03038 \\cdot 931{,}5 = 28{,}3\\) МэВ. Меншікті: \\(28{,}3/4 = 7{,}07\\) МэВ/нуклон.",
      difficulty: 3
    },
    {
      id: "nuc_decay",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Радиоактивті ыдырау заңы",
      latex: "N(t) = N_0 \\cdot 2^{-t/T_{1/2}}",
      derivation: "Ыдырау ықтималдығы тұрақты болса: \\(dN/dt = -\\lambda N\\). Шешімі: \\(N = N_0 e^{-\\lambda t}\\). \\(T_{1/2} = \\ln 2/\\lambda\\) арқылы: \\(N = N_0 \\cdot 2^{-t/T_{1/2}}\\).",
      meaning: "Радиоактивті ядролардың саны экспоненциалды азаяды. Жартылай ыдырау периоды \\(T_{1/2}\\) — ядролардың жартысы ыдырайтын уақыт.",
      variables: [
        { symbol: "N(t)", meaning: "t уақытындағы ядролар саны", unit: "өлшемсіз" },
        { symbol: "N_0", meaning: "бастапқы ядролар саны", unit: "өлшемсіз" },
        { symbol: "T_{1/2}", meaning: "жартылай ыдырау периоды", unit: "с, мин, жыл" },
        { symbol: "t", meaning: "уақыт", unit: "с" }
      ],
      conditions: "Белсенділік: \\(A = \\lambda N = A_0 \\cdot 2^{-t/T_{1/2}}\\). Орташа өмір: \\(\\tau = T_{1/2}/\\ln 2 \\approx 1{,}44 T_{1/2}\\).",
      law: "Радиоактивті ыдырау заңы",
      related: ["nuc_binding"],
      example: "\\(T_{1/2} = 5\\) жыл, \\(t = 15\\) жыл: \\(N/N_0 = 2^{-3} = 1/8 = 12{,}5\\%\\) қалады.",
      difficulty: 2
    },

    // ══════════════════════════════════════════════════════════
    // MODERN PHYSICS
    // ══════════════════════════════════════════════════════════
    {
      id: "mod_mc2",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Масса-энергия эквиваленттілігі",
      latex: "E_0 = mc^2",
      derivation: "Эйнштейн арнайы салыстырмалылық теориясынан (1905): толық энергия \\(E = \\gamma mc^2\\). Тыныштықта (\\(v=0\\), \\(\\gamma=1\\)): \\(E_0 = mc^2\\).",
      meaning: "Масса мен энергия эквивалентті. Тыныштық массасы \\(m\\) болатын дене \\(E_0 = mc^2\\) тыныштық энергиясына ие.",
      variables: [
        { symbol: "E_0", meaning: "тыныштық энергиясы", unit: "Дж" },
        { symbol: "m", meaning: "тыныштық массасы", unit: "кг" },
        { symbol: "c", meaning: "жарық жылдамдығы (3×10⁸ м/с)", unit: "м/с" }
      ],
      conditions: "Толық энергия: \\(E = \\gamma mc^2\\). Кинетикалық энергия: \\(E_k = (\\gamma-1)mc^2\\). Ядролық реакцияларда масса дефекті энергияға айналады.",
      law: "Арнайы салыстырмалылық теориясы (Эйнштейн, 1905)",
      related: ["mod_lorentz", "nuc_binding"],
      example: "1 кг заттың толық аннигиляциясы: \\(E = 1 \\cdot (3 \\times 10^8)^2 = 9 \\times 10^{16}\\) Дж = 90 ПДж.",
      difficulty: 2
    },
    {
      id: "mod_lorentz",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Лоренц факторы",
      latex: "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}",
      derivation: "Эйнштейн постулаттарынан: жарық жылдамдығы барлық инерциялық жүйелерде тұрақты болуы үшін уақыт пен кеңістік өлшемдері өзгеруі керек. Лоренц түрлендірулерінен шығады.",
      meaning: "Релятивистік эффекттердің күшін сипаттайды. \\(v \\ll c\\) болғанда \\(\\gamma \\approx 1\\). \\(v \\to c\\) болғанда \\(\\gamma \\to \\infty\\).",
      variables: [
        { symbol: "\\gamma", meaning: "Лоренц факторы", unit: "өлшемсіз" },
        { symbol: "v", meaning: "жүйенің жылдамдығы", unit: "м/с" },
        { symbol: "c", meaning: "жарық жылдамдығы", unit: "м/с" }
      ],
      conditions: "Уақыт кеңеюі: \\(\\Delta t = \\gamma \\Delta t_0\\). Ұзындық қысқаруы: \\(l = l_0/\\gamma\\). Релятивистік масса: \\(m_{rel} = \\gamma m\\).",
      law: "Арнайы салыстырмалылық теориясы",
      related: ["mod_mc2", "mod_time_dilation"],
      example: "\\(v = 0{,}8c\\): \\(\\gamma = 1/\\sqrt{1-0{,}64} = 1/0{,}6 \\approx 1{,}667\\). Уақыт 1,667 есе баяулайды.",
      difficulty: 3
    },
    {
      id: "mod_time_dilation",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Уақыт кеңеюі",
      latex: "\\Delta t = \\frac{\\Delta t_0}{\\sqrt{1-v^2/c^2}} = \\gamma \\Delta t_0",
      derivation: "Жарық сағатының тәжірибесінен: қозғалатын жүйеде жарық ұзынырақ жол жүреді, бірақ жылдамдығы тұрақты болғандықтан уақыт ұзарады.",
      meaning: "Қозғалатын жүйедегі уақыт баяулайды. Жылдамдық жоғарылаған сайын уақыт баяулауы күшейеді.",
      variables: [
        { symbol: "\\Delta t", meaning: "бақылаушы жүйесіндегі уақыт аралығы", unit: "с" },
        { symbol: "\\Delta t_0", meaning: "меншікті уақыт (қозғалатын жүйеде)", unit: "с" },
        { symbol: "\\gamma", meaning: "Лоренц факторы", unit: "өлшемсіз" }
      ],
      conditions: "Тәжірибеде дәлелденген: мюондар атмосферада ыдырамай жерге жетеді (уақыт кеңеюі). GPS спутниктерінде түзету қажет.",
      law: "Арнайы салыстырмалылық теориясы",
      related: ["mod_lorentz", "mod_mc2"],
      example: "Ракета \\(v = 0{,}6c\\) жылдамдықпен ұшады, \\(\\gamma = 1{,}25\\). Ракетада 10 жыл өтсе, Жерде \\(10 \\cdot 1{,}25 = 12{,}5\\) жыл өтеді.",
      difficulty: 3
    },
    // Additional waves formulas
    {
      id: "wav_energy",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Тербелістің толық энергиясы",
      latex: "E = \\frac{m\\omega^2 A^2}{2} = \\frac{kA^2}{2}",
      derivation: "Максималды кинетикалық энергия тепе-теңдік күйінде: \\(E_k^{max} = mv_{max}^2/2 = m\\omega^2 A^2/2\\). Серіппелі жүйеде: \\(E = kA^2/2\\).",
      meaning: "Гармоникалық тербелістің толық механикалық энергиясы амплитуданың квадратына пропорционал және тұрақты.",
      variables: [
        { symbol: "E", meaning: "толық энергия", unit: "Дж" },
        { symbol: "m", meaning: "масса", unit: "кг" },
        { symbol: "\\omega", meaning: "циклдік жиілік", unit: "рад/с" },
        { symbol: "A", meaning: "амплитуда", unit: "м" },
        { symbol: "k", meaning: "серіппе қаттылығы", unit: "Н/м" }
      ],
      conditions: "Сөнбейтін тербеліс үшін. Тепе-теңдік күйінде барлық энергия кинетикалық, максималды ауытқуда — потенциалдық.",
      law: "Гармоникалық тербеліс",
      related: ["wav_spring", "wav_harmonic"],
      example: "\\(m = 0{,}2\\) кг, \\(\\omega = 10\\) рад/с, \\(A = 0{,}05\\) м: \\(E = 0{,}2 \\cdot 100 \\cdot 0{,}0025/2 = 0{,}025\\) Дж.",
      difficulty: 2
    },
    {
      id: "wav_doppler",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Доплер эффектісі",
      latex: "f' = f\\frac{v \\pm v_{obs}}{v \\mp v_{src}}",
      derivation: "Бақылаушы немесе дыбыс көзі қозғалғанда толқын ұзындығы немесе толқындардың келу жиілігі өзгереді. Геометриялық талдаудан шығарылады.",
      meaning: "Дыбыс немесе жарық көзі мен бақылаушы арасындағы қатысты қозғалыс кезінде қабылданатын жиілік өзгереді.",
      variables: [
        { symbol: "f'", meaning: "қабылданатын жиілік", unit: "Гц" },
        { symbol: "f", meaning: "шығарылатын жиілік", unit: "Гц" },
        { symbol: "v", meaning: "толқын жылдамдығы ортада", unit: "м/с" },
        { symbol: "v_{obs}", meaning: "бақылаушы жылдамдығы", unit: "м/с" },
        { symbol: "v_{src}", meaning: "дыбыс көзінің жылдамдығы", unit: "м/с" }
      ],
      conditions: "Бақылаушы жақындаса '+', алыстаса '−' (алымда). Көз жақындаса '−', алыстаса '+' (бөлімде). Жарық үшін релятивистік формула қолданылады.",
      law: "Доплер эффектісі (1842)",
      related: ["wav_wave_speed"],
      example: "Жылдамдығы 30 м/с жақындап келе жатқан машина 440 Гц дыбыс шығарады. \\(f' = 440 \\cdot 340/(340-30) = 440 \\cdot 1{,}097 \\approx 483\\) Гц.",
      difficulty: 3
    },
    {
      id: "wav_standing",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Тұрғын толқын шарты",
      latex: "l = n\\frac{\\lambda}{2}, \\quad n = 1, 2, 3, \\ldots",
      derivation: "Екі жағы бекітілген ішекте тұрғын толқын пайда болу үшін ішек ұзындығы жарты толқын ұзындығының бүтін санына тең болуы керек.",
      meaning: "Тұрғын толқын — екі қарама-қарсы бағытта таралатын бірдей толқындардың интерференциясы. Музыкалық аспаптардың негізі.",
      variables: [
        { symbol: "l", meaning: "ішек немесе труба ұзындығы", unit: "м" },
        { symbol: "n", meaning: "гармоника нөмірі", unit: "өлшемсіз" },
        { symbol: "\\lambda", meaning: "толқын ұзындығы", unit: "м" }
      ],
      conditions: "Екі жағы бекітілген ішек үшін. Бір жағы ашық труба: \\(l = (2n-1)\\lambda/4\\). Резонанс жиіліктері: \\(f_n = nv/(2l)\\).",
      law: "Толқындар суперпозициясы",
      related: ["wav_wave_speed", "wav_harmonic"],
      example: "Ұзындығы 0,5 м ішекте дыбыс жылдамдығы 300 м/с. Негізгі жиілік: \\(f_1 = 300/(2 \\cdot 0{,}5) = 300\\) Гц.",
      difficulty: 2
    },
    // Additional nuclear formulas
    {
      id: "nuc_activity",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Радиоактивті белсенділік",
      latex: "A = \\lambda N = \\frac{N_0 \\ln 2}{T_{1/2}} \\cdot 2^{-t/T_{1/2}}",
      derivation: "Белсенділік — уақыт бірлігіндегі ыдырау саны: \\(A = |dN/dt| = \\lambda N\\). \\(\\lambda = \\ln 2/T_{1/2}\\) және \\(N = N_0 \\cdot 2^{-t/T_{1/2}}\\) арқылы.",
      meaning: "Радиоактивті препараттың белсенділігі — уақыт бірлігінде ыдырайтын ядролар саны. Беккерельмен өлшенеді.",
      variables: [
        { symbol: "A", meaning: "белсенділік", unit: "Бк (Беккерель) = 1 ыдырау/с" },
        { symbol: "\\lambda", meaning: "ыдырау тұрақтысы", unit: "с⁻¹" },
        { symbol: "N", meaning: "ядролар саны", unit: "өлшемсіз" },
        { symbol: "T_{1/2}", meaning: "жартылай ыдырау периоды", unit: "с" }
      ],
      conditions: "1 Кюри = 3,7×10¹⁰ Бк. Орташа өмір: \\(\\tau = 1/\\lambda = T_{1/2}/\\ln 2 \\approx 1{,}44 T_{1/2}\\).",
      law: "Радиоактивті ыдырау заңы",
      related: ["nuc_decay", "nuc_binding"],
      example: "\\(N_0 = 10^{20}\\) ядро, \\(T_{1/2} = 10\\) жыл = \\(3{,}15 \\times 10^8\\) с. \\(A_0 = N_0 \\ln 2/T_{1/2} = 10^{20} \\cdot 0{,}693/3{,}15 \\times 10^8 \\approx 2{,}2 \\times 10^{11}\\) Бк.",
      difficulty: 3
    },
    {
      id: "nuc_alpha_decay",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Альфа ыдырау теңдеуі",
      latex: "{}^A_Z X \\to {}^{A-4}_{Z-2}Y + {}^4_2He",
      derivation: "Альфа ыдырауда масса саны 4-ке, заряд саны 2-ге кемиді. Масса саны мен заряд санының сақталу заңдарынан шығады.",
      meaning: "Тұрақсыз ауыр ядро гелий-4 ядросын (альфа бөлшегін) шығарып, жеңілірек ядроға айналады.",
      variables: [
        { symbol: "A", meaning: "бастапқы ядроның масса саны", unit: "өлшемсіз" },
        { symbol: "Z", meaning: "бастапқы ядроның заряд саны", unit: "өлшемсіз" },
        { symbol: "{}^4_2He", meaning: "альфа бөлшегі (гелий-4 ядросы)", unit: "—" }
      ],
      conditions: "Масса саны мен заряд саны сақталады. Альфа бөлшектері 4-9 МэВ энергиямен шығарылады. Өту қабілеті төмен (қағаз тоқтатады).",
      law: "Масса саны мен заряд санының сақталу заңдары",
      related: ["nuc_decay", "nuc_binding"],
      example: "Радий-226 альфа ыдырауы: \\({}^{226}_{88}Ra \\to {}^{222}_{86}Rn + {}^4_2He\\). Радон-222 пайда болады.",
      difficulty: 2
    },
    {
      id: "nuc_energy_reaction",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Ядролық реакция энергиясы",
      latex: "Q = (m_{реагенттер} - m_{өнімдер}) \\cdot c^2",
      derivation: "Эйнштейн масса-энергия эквиваленттілігінен: реакция кезіндегі масса айырымы энергияға айналады. \\(Q > 0\\) — экзотермиялық, \\(Q < 0\\) — эндотермиялық.",
      meaning: "Ядролық реакция кезінде бөлінетін немесе жұтылатын энергия. Масса дефектінен есептеледі.",
      variables: [
        { symbol: "Q", meaning: "реакция энергиясы", unit: "МэВ немесе Дж" },
        { symbol: "m_{реагенттер}", meaning: "реагенттердің жалпы массасы", unit: "а.м.б. немесе кг" },
        { symbol: "m_{өнімдер}", meaning: "өнімдердің жалпы массасы", unit: "а.м.б. немесе кг" },
        { symbol: "c", meaning: "жарық жылдамдығы", unit: "м/с" }
      ],
      conditions: "1 а.м.б. = 931,5 МэВ. Уран-235 бөлінуінде: \\(Q \\approx 200\\) МэВ. Дейтерий-тритий синтезінде: \\(Q = 17{,}6\\) МэВ.",
      law: "Масса-энергия эквиваленттілігі",
      related: ["nuc_binding", "mod_mc2"],
      example: "D+T синтезі: \\({}^2H + {}^3H \\to {}^4He + n\\). Масса айырымы: \\(\\Delta m = 0{,}01888\\) а.м.б. \\(Q = 0{,}01888 \\cdot 931{,}5 = 17{,}6\\) МэВ.",
      difficulty: 3
    },
    // Additional modern physics formulas
    {
      id: "mod_length_contraction",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Ұзындықтың Лоренц қысқаруы",
      latex: "l = l_0\\sqrt{1 - \\frac{v^2}{c^2}} = \\frac{l_0}{\\gamma}",
      derivation: "Лоренц түрлендірулерінен: қозғалыс бағытындағы ұзындық \\(l = l_0/\\gamma\\) болады. Жарық жылдамдығының тұрақтылығы постулатынан шығады.",
      meaning: "Қозғалатын дененің ұзындығы қозғалыс бағытында қысқарады. Перпендикуляр бағытта өзгермейді.",
      variables: [
        { symbol: "l", meaning: "бақылаушы жүйесіндегі ұзындық", unit: "м" },
        { symbol: "l_0", meaning: "меншікті ұзындық (тыныштықтағы)", unit: "м" },
        { symbol: "\\gamma", meaning: "Лоренц факторы", unit: "өлшемсіз" },
        { symbol: "v", meaning: "жылдамдық", unit: "м/с" }
      ],
      conditions: "Тек қозғалыс бағытында. \\(v \\to c\\) болғанда \\(l \\to 0\\). Тәжірибеде: мюондар атмосферада ыдырамай жерге жетеді.",
      law: "Арнайы салыстырмалылық теориясы",
      related: ["mod_lorentz", "mod_time_dilation"],
      example: "Ракета \\(v = 0{,}8c\\), \\(\\gamma = 5/3\\). Меншікті ұзындығы 100 м болса: \\(l = 100/1{,}667 = 60\\) м.",
      difficulty: 3
    },
    {
      id: "mod_rel_momentum",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Релятивистік импульс",
      latex: "p = \\gamma mv = \\frac{mv}{\\sqrt{1-v^2/c^2}}",
      derivation: "Классикалық импульс \\(p = mv\\) жарық жылдамдығына жақын дұрыс болмайды. Лоренц инварианттылығынан: \\(p = \\gamma mv\\).",
      meaning: "Жарық жылдамдығына жақын қозғалатын бөлшектің импульсі. Жылдамдық артқан сайын импульс шексіз артады.",
      variables: [
        { symbol: "p", meaning: "релятивистік импульс", unit: "кг·м/с" },
        { symbol: "\\gamma", meaning: "Лоренц факторы", unit: "өлшемсіз" },
        { symbol: "m", meaning: "тыныштық массасы", unit: "кг" },
        { symbol: "v", meaning: "жылдамдық", unit: "м/с" }
      ],
      conditions: "Энергия-импульс байланысы: \\(E^2 = (pc)^2 + (mc^2)^2\\). Фотон үшін \\(m=0\\): \\(E = pc\\), \\(p = h/\\lambda\\).",
      law: "Арнайы салыстырмалылық теориясы",
      related: ["mod_lorentz", "mod_mc2"],
      example: "Протон (\\(m = 1{,}67 \\times 10^{-27}\\) кг) \\(v = 0{,}9c\\), \\(\\gamma \\approx 2{,}29\\): \\(p = 2{,}29 \\cdot 1{,}67 \\times 10^{-27} \\cdot 2{,}7 \\times 10^8 \\approx 1{,}03 \\times 10^{-18}\\) кг·м/с.",
      difficulty: 4
    },
    {
      id: "mod_hubble",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Хаббл заңы",
      latex: "v = H_0 d",
      derivation: "Хаббл (1929) галактикалардың спектрлерін зерттеп, қашықтық пен алыстау жылдамдығы арасындағы сызықтық байланысты анықтады.",
      meaning: "Галактикалар бізден алыстайды, жылдамдық қашықтыққа пропорционал. Ғаламның кеңеюін дәлелдейді.",
      variables: [
        { symbol: "v", meaning: "галактиканың алыстау жылдамдығы", unit: "км/с" },
        { symbol: "H_0", meaning: "Хаббл тұрақтысы (≈70 км/с/Мпк)", unit: "км/с/Мпк" },
        { symbol: "d", meaning: "галактикаға дейінгі қашықтық", unit: "Мпк" }
      ],
      conditions: "1 Мпк = 3,086×10²² м. Ғаламның жасы: \\(t \\approx 1/H_0 \\approx 13{,}8\\) млрд жыл. Қызыл ығысу: \\(z = v/c = H_0 d/c\\).",
      law: "Хаббл заңы (1929)",
      related: ["mod_schwarzschild"],
      example: "Галактика 100 Мпк қашықтықта: \\(v = 70 \\cdot 100 = 7000\\) км/с = 7 Мм/с.",
      difficulty: 3
    },
    {
      id: "mod_schwarzschild",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Шварцшильд радиусы",
      latex: "r_s = \\frac{2GM}{c^2}",
      derivation: "Жалпы салыстырмалылық теориясынан (Шварцшильд, 1916). Қара тесіктің оқиғалар горизонтының радиусы — жарық шыға алмайтын шекара.",
      meaning: "Берілген массадағы дене қара тесікке айналу үшін сығылуы керек радиус. Оқиғалар горизонтының радиусы.",
      variables: [
        { symbol: "r_s", meaning: "Шварцшильд радиусы", unit: "м" },
        { symbol: "G", meaning: "тартылыс тұрақтысы", unit: "Н·м²/кг²" },
        { symbol: "M", meaning: "масса", unit: "кг" },
        { symbol: "c", meaning: "жарық жылдамдығы", unit: "м/с" }
      ],
      conditions: "Жер үшін: \\(r_s \\approx 9\\) мм. Күн үшін: \\(r_s \\approx 3\\) км. Нақты қара тесіктер жұлдыздардың гравитациялық коллапсынан пайда болады.",
      law: "Жалпы салыстырмалылық теориясы",
      related: ["mod_mc2", "mech_grav_universal"],
      example: "Күн (\\(M = 2 \\times 10^{30}\\) кг): \\(r_s = 2 \\cdot 6{,}67 \\times 10^{-11} \\cdot 2 \\times 10^{30}/(9 \\times 10^{16}) \\approx 2{,}96\\) км.",
      difficulty: 4
    },

    // ══════════════════════════════════════════════════════════
    // UNIVERSITY-LEVEL ADDITIONS
    // ══════════════════════════════════════════════════════════

    // ── MECHANICS (University) ────────────────────────────────
    {
      id: "mech_moment_inertia",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Инерция моменті",
      latex: "I = \\sum_i m_i r_i^2 = \\int r^2\\,dm",
      derivation: "Айналмалы қозғалыстағы кинетикалық энергия: \\(E_k = \\sum_i \\frac{1}{2}m_i v_i^2 = \\sum_i \\frac{1}{2}m_i \\omega^2 r_i^2 = \\frac{1}{2}I\\omega^2\\). Осыдан \\(I = \\sum_i m_i r_i^2\\). Үздіксіз дене үшін интеграл қолданылады.",
      meaning: "Инерция моменті — айналмалы қозғалыстағы инерцияның өлшемі. Масса қаншалықты айналу осінен алыс болса, инерция моменті соншалықты үлкен.",
      variables: [
        { symbol: "I", meaning: "инерция моменті", unit: "кг·м²" },
        { symbol: "m_i", meaning: "i-ші бөлшектің массасы", unit: "кг" },
        { symbol: "r_i", meaning: "i-ші бөлшектің осьтен қашықтығы", unit: "м" }
      ],
      conditions: "Цилиндр (ось бойымен): \\(I = \\frac{1}{2}MR^2\\). Шар: \\(I = \\frac{2}{5}MR^2\\). Жіңішке таяқша (ортасынан): \\(I = \\frac{1}{12}ML^2\\). Штейнер теоремасы: \\(I = I_c + Md^2\\).",
      law: "Айналмалы қозғалыс динамикасы",
      related: ["mech_torque", "mech_angular_momentum"],
      example: "Радиусы \\(R = 0{,}2\\) м, массасы \\(M = 5\\) кг цилиндр: \\(I = \\frac{1}{2} \\cdot 5 \\cdot 0{,}04 = 0{,}1\\) кг·м².",
      difficulty: 4
    },
    {
      id: "mech_torque",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Айналмалы қозғалыстың негізгі теңдеуі",
      latex: "\\vec{M} = I\\vec{\\alpha} = \\vec{r} \\times \\vec{F}",
      derivation: "Ньютонның II заңының айналмалы қозғалысқа аналогы: \\(\\vec{M} = d\\vec{L}/dt\\). Тұрақты инерция моментінде: \\(M = I\\alpha\\). Момент анықтамасы: \\(M = rF\\sin\\theta\\).",
      meaning: "Күш моменті (момент) — күштің айналдыру әсерінің өлшемі. Айналмалы қозғалыстағы Ньютонның II заңы.",
      variables: [
        { symbol: "\\vec{M}", meaning: "күш моменті (момент)", unit: "Н·м" },
        { symbol: "I", meaning: "инерция моменті", unit: "кг·м²" },
        { symbol: "\\vec{\\alpha}", meaning: "бұрыштық үдеу", unit: "рад/с²" },
        { symbol: "\\vec{r}", meaning: "иық векторы", unit: "м" },
        { symbol: "\\vec{F}", meaning: "күш", unit: "Н" }
      ],
      conditions: "Инерция моменті тұрақты болғанда. Жалпы жағдайда: \\(M = dL/dt\\). Тепе-теңдік шарты: \\(\\sum M_i = 0\\).",
      law: "Айналмалы қозғалыс динамикасы (Ньютон II заңының аналогы)",
      related: ["mech_moment_inertia", "mech_angular_momentum"],
      example: "\\(I = 2\\) кг·м², \\(\\alpha = 3\\) рад/с²: \\(M = 2 \\cdot 3 = 6\\) Н·м.",
      difficulty: 4
    },
    {
      id: "mech_angular_momentum",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Бұрыштық импульстің сақталу заңы",
      latex: "\\vec{L} = I\\vec{\\omega} = \\text{const} \\quad (\\text{егер } \\vec{M}_{ext} = 0)",
      derivation: "Ньютонның II заңынан: \\(\\vec{M} = d\\vec{L}/dt\\). Сыртқы момент нөлге тең болса: \\(d\\vec{L}/dt = 0\\), яғни \\(\\vec{L} = \\text{const}\\).",
      meaning: "Сыртқы күш моменті нөлге тең болса, жүйенің бұрыштық импульсі сақталады. Фигуристтің айналу жылдамдығын өзгертуі — осы заңның мысалы.",
      variables: [
        { symbol: "\\vec{L}", meaning: "бұрыштық импульс", unit: "кг·м²/с" },
        { symbol: "I", meaning: "инерция моменті", unit: "кг·м²" },
        { symbol: "\\vec{\\omega}", meaning: "бұрыштық жылдамдық", unit: "рад/с" }
      ],
      conditions: "Тұйық жүйеде немесе сыртқы момент нөлге тең болғанда. \\(I_1\\omega_1 = I_2\\omega_2\\) — инерция моменті өзгергенде бұрыштық жылдамдық өзгереді.",
      law: "Бұрыштық импульстің сақталу заңы",
      related: ["mech_moment_inertia", "mech_torque"],
      example: "Фигурист қолдарын жиыстырып \\(I_1 = 4\\) кг·м²-ден \\(I_2 = 1\\) кг·м²-ге өзгертеді. \\(\\omega_1 = 2\\) рад/с болса: \\(\\omega_2 = I_1\\omega_1/I_2 = 8\\) рад/с.",
      difficulty: 4
    },
    {
      id: "mech_lagrange",
      moduleId: "mechanics",
      moduleName: "Механика",
      name: "Лагранж теңдеуі (аналитикалық механика)",
      latex: "\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot{q}_i} - \\frac{\\partial L}{\\partial q_i} = Q_i",
      derivation: "Гамильтон вариациялық принципінен: \\(\\delta \\int_{t_1}^{t_2} L\\,dt = 0\\), мұнда \\(L = T - V\\) — Лагранжиан (кинетикалық минус потенциалдық энергия). Эйлер-Лагранж теңдеулері шығарылады.",
      meaning: "Аналитикалық механиканың іргелі теңдеуі. Жалпыланған координаталарда кез келген механикалық жүйені сипаттауға мүмкіндік береді.",
      variables: [
        { symbol: "L = T - V", meaning: "Лагранжиан", unit: "Дж" },
        { symbol: "q_i", meaning: "жалпыланған координата", unit: "әртүрлі" },
        { symbol: "\\dot{q}_i", meaning: "жалпыланған жылдамдық", unit: "әртүрлі" },
        { symbol: "Q_i", meaning: "жалпыланған күш", unit: "әртүрлі" }
      ],
      conditions: "Голономды байланыстар үшін. Консервативті жүйеде \\(Q_i = 0\\). Ньютон механикасына эквивалентті, бірақ координата жүйесіне тәуелсіз.",
      law: "Лагранж аналитикалық механикасы (1788)",
      related: ["mech_moment_inertia", "mech_conservation"],
      example: "Серіппелі маятник үшін \\(L = \\frac{1}{2}m\\dot{x}^2 - \\frac{1}{2}kx^2\\). Лагранж теңдеуі: \\(m\\ddot{x} + kx = 0\\) — гармоникалық осциллятор теңдеуі.",
      difficulty: 5
    },

    // ── THERMODYNAMICS (University) ───────────────────────────
    {
      id: "thermo_van_der_waals",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Ван-дер-Ваальс теңдеуі (нақты газ)",
      latex: "\\left(p + \\frac{a}{V_m^2}\\right)(V_m - b) = RT",
      derivation: "Идеал газ теңдеуіне екі түзету енгізіледі: 1) молекулалар арасындағы тартылыс күші қысымды азайтады: \\(p \\to p + a/V_m^2\\); 2) молекулалардың өзіндік көлемі бос көлемді азайтады: \\(V_m \\to V_m - b\\).",
      meaning: "Нақты газдардың мінез-құлқын идеал газ теңдеуіне қарағанда дәлірек сипаттайды. Жоғары қысым мен төмен температурада маңызды.",
      variables: [
        { symbol: "p", meaning: "қысым", unit: "Па" },
        { symbol: "V_m", meaning: "молярлық көлем", unit: "м³/моль" },
        { symbol: "a", meaning: "молекулааралық тартылыс тұрақтысы", unit: "Па·м⁶/моль²" },
        { symbol: "b", meaning: "молекулалардың меншікті көлемі", unit: "м³/моль" },
        { symbol: "R", meaning: "универсал газ тұрақтысы", unit: "Дж/(моль·К)" },
        { symbol: "T", meaning: "температура", unit: "К" }
      ],
      conditions: "CO₂ үшін: \\(a = 0{,}3658\\) Па·м⁶/моль², \\(b = 4{,}29 \\times 10^{-5}\\) м³/моль. Критикалық нүкте: \\(T_c = 8a/(27Rb)\\), \\(p_c = a/(27b^2)\\).",
      law: "Ван-дер-Ваальс теңдеуі (1873)",
      related: ["thermo_ideal_gas", "thermo_boyle"],
      example: "CO₂ үшін \\(T = 300\\) К, \\(V_m = 0{,}001\\) м³/моль: идеал газ \\(p = RT/V_m = 2494\\) кПа, Ван-дер-Ваальс \\(p \\approx 2130\\) кПа — айырым 15%.",
      difficulty: 5
    },
    {
      id: "thermo_entropy",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Энтропия (Клаузиус)",
      latex: "dS = \\frac{\\delta Q_{rev}}{T}, \\quad \\Delta S = \\int_1^2 \\frac{\\delta Q_{rev}}{T}",
      derivation: "Клаузиус (1865) кері айналымды процестерді зерттеп, \\(\\oint \\delta Q_{rev}/T = 0\\) екенін анықтады. Бұл \\(\\delta Q_{rev}/T\\) толық дифференциал екенін білдіреді — жаңа күй функциясы: энтропия.",
      meaning: "Энтропия — жүйенің реттелмегендік өлшемі. Тұйық жүйеде энтропия кемімейді (термодинамиканың II заңы). Статистикалық мағынасы: \\(S = k\\ln W\\) (Больцман).",
      variables: [
        { symbol: "S", meaning: "энтропия", unit: "Дж/К" },
        { symbol: "\\delta Q_{rev}", meaning: "кері айналымды процестегі жылу", unit: "Дж" },
        { symbol: "T", meaning: "абсолют температура", unit: "К" }
      ],
      conditions: "Кері айналымды процесте \\(\\Delta S = 0\\). Кері айналымсыз процесте \\(\\Delta S > 0\\). Изотермиялық процесте: \\(\\Delta S = Q/T\\). Адиабаталық кері айналымды процесте: \\(\\Delta S = 0\\).",
      law: "Термодинамиканың II заңы (Клаузиус, 1865)",
      related: ["thermo_1st_law", "thermo_carnot"],
      example: "1 кг су 100°C = 373 К-де буланады. Булану жылуы \\(L = 2{,}26 \\times 10^6\\) Дж/кг. \\(\\Delta S = Q/T = 2{,}26 \\times 10^6/373 \\approx 6060\\) Дж/К.",
      difficulty: 4
    },
    {
      id: "thermo_boltzmann_entropy",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Больцман энтропиясы (статистикалық)",
      latex: "S = k_B \\ln W",
      derivation: "Больцман (1877) энтропияны микрокүйлердің санымен байланыстырды. \\(W\\) — берілген макрокүйге сәйкес келетін микрокүйлердің саны (термодинамикалық ықтималдылық). Максималды \\(W\\) — тепе-теңдік күйі.",
      meaning: "Энтропияның молекулалық-статистикалық мағынасы: жүйенің реттелмегендігі артқан сайын энтропия өседі. Бұл формула Больцманның зираттасына жазылған.",
      variables: [
        { symbol: "S", meaning: "энтропия", unit: "Дж/К" },
        { symbol: "k_B", meaning: "Больцман тұрақтысы (1,38×10⁻²³ Дж/К)", unit: "Дж/К" },
        { symbol: "W", meaning: "термодинамикалық ықтималдылық (микрокүйлер саны)", unit: "өлшемсіз" }
      ],
      conditions: "Тепе-теңдік жүйелер үшін. Тепе-теңдіктен алыс жүйелерде Больцман-Гиббс жалпылауы қолданылады. \\(W = 1\\) болса \\(S = 0\\) — абсолют нөлде кристалл үшін.",
      law: "Статистикалық термодинамика (Больцман, 1877)",
      related: ["thermo_entropy", "thermo_mkt_energy"],
      example: "Екі күйі бар \\(N = 10^{23}\\) бөлшек жүйесі. Максималды реттелмегендік: \\(W = 2^N\\), \\(S = k_B N \\ln 2 = 1{,}38 \\times 10^{-23} \\cdot 10^{23} \\cdot 0{,}693 \\approx 0{,}957\\) Дж/К.",
      difficulty: 5
    },
    {
      id: "thermo_maxwell_distribution",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Максвелл жылдамдықтар үлестірілуі",
      latex: "f(v) = 4\\pi n \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 e^{-mv^2/(2k_B T)}",
      derivation: "Максвелл (1860) молекулалардың жылдамдықтарының изотропты үлестірілуін болжады. Жылдамдықтың үш компоненті тәуелсіз Гаусс үлестірілуіне бағынады. Сфералық координатаға өтіп, \\(v^2\\) факторы пайда болады.",
      meaning: "Идеал газ молекулаларының жылдамдықтары бойынша үлестірілуі. Ең ықтималды жылдамдық \\(v_p = \\sqrt{2k_BT/m}\\), орташа \\(\\bar{v} = \\sqrt{8k_BT/(\\pi m)}\\), орташа квадраттық \\(v_{rms} = \\sqrt{3k_BT/m}\\).",
      variables: [
        { symbol: "f(v)", meaning: "жылдамдықтар үлестірілуі функциясы", unit: "с/м" },
        { symbol: "n", meaning: "молекулалар концентрациясы", unit: "м⁻³" },
        { symbol: "m", meaning: "молекула массасы", unit: "кг" },
        { symbol: "k_B", meaning: "Больцман тұрақтысы", unit: "Дж/К" },
        { symbol: "T", meaning: "температура", unit: "К" },
        { symbol: "v", meaning: "молекула жылдамдығы", unit: "м/с" }
      ],
      conditions: "Тепе-теңдік идеал газ үшін. Температура жоғарылаған сайын максимум тегістеліп оңға жылжиды. Жылдамдықтар қатынасы: \\(v_p : \\bar{v} : v_{rms} = 1 : 1{,}128 : 1{,}225\\).",
      law: "Максвелл жылдамдықтар үлестірілуі (1860)",
      related: ["thermo_vrms", "thermo_mkt_energy"],
      example: "N₂ (\\(m = 4{,}65 \\times 10^{-26}\\) кг) T=300 К кезінде ең ықтималды жылдамдық: \\(v_p = \\sqrt{2 \\cdot 1{,}38 \\times 10^{-23} \\cdot 300/(4{,}65 \\times 10^{-26})} \\approx 422\\) м/с.",
      difficulty: 5
    },
    {
      id: "thermo_heat_capacity_ratio",
      moduleId: "thermo",
      moduleName: "Термодинамика",
      name: "Жылу сыйымдылықтарының қатынасы (адиабата көрсеткіші)",
      latex: "\\gamma = \\frac{C_p}{C_V} = \\frac{i+2}{i}",
      derivation: "Идеал газ үшін: \\(C_V = \\frac{i}{2}R\\), \\(C_p = C_V + R = \\frac{i+2}{2}R\\). Осыдан \\(\\gamma = C_p/C_V = (i+2)/i\\). Адиабаталық процесс: \\(pV^\\gamma = \\text{const}\\).",
      meaning: "Тұрақты қысымдағы және тұрақты көлемдегі жылу сыйымдылықтарының қатынасы. Адиабаталық процестерде маңызды. Бір атомды газда \\(\\gamma = 5/3\\), екі атомды газда \\(\\gamma = 7/5\\).",
      variables: [
        { symbol: "\\gamma", meaning: "адиабата көрсеткіші (Пуассон коэффициенті)", unit: "өлшемсіз" },
        { symbol: "C_p", meaning: "тұрақты қысымдағы молярлық жылу сыйымдылығы", unit: "Дж/(моль·К)" },
        { symbol: "C_V", meaning: "тұрақты көлемдегі молярлық жылу сыйымдылығы", unit: "Дж/(моль·К)" },
        { symbol: "i", meaning: "еркіндік дәрежелерінің саны", unit: "өлшемсіз" }
      ],
      conditions: "Адиабаталық процесс: \\(pV^\\gamma = \\text{const}\\), \\(TV^{\\gamma-1} = \\text{const}\\). Дыбыс жылдамдығы: \\(v_s = \\sqrt{\\gamma RT/M}\\).",
      law: "Термодинамика + МКТ",
      related: ["thermo_1st_law", "thermo_mkt_energy"],
      example: "Екі атомды газ (O₂, N₂): \\(i = 5\\), \\(\\gamma = 7/5 = 1{,}4\\). Ауадағы дыбыс жылдамдығы: \\(v_s = \\sqrt{1{,}4 \\cdot 8{,}314 \\cdot 293/0{,}029} \\approx 343\\) м/с.",
      difficulty: 4
    },

    // ── ELECTRICITY (University) ──────────────────────────────
    {
      id: "el_maxwell_eq1",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Максвелл теңдеуі I (Гаусс заңы, электр)",
      latex: "\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{enc}}{\\varepsilon_0}",
      derivation: "Кулон заңынан шығарылады. Нүктелік зарядтың өрісі \\(E = kQ/r^2\\). Сфера бетіндегі ағын: \\(\\Phi = E \\cdot 4\\pi r^2 = Q/\\varepsilon_0\\). Суперпозиция принципімен кез келген бетке жалпыланады.",
      meaning: "Электр өрісінің дивергенциясы зарядтар тығыздығына пропорционал. Электр өрісінің сызықтары зарядтардан шығып, зарядтарға кіреді.",
      variables: [
        { symbol: "\\vec{E}", meaning: "электр өрісінің кернеулігі", unit: "В/м" },
        { symbol: "d\\vec{A}", meaning: "бет элементінің нормаль векторы", unit: "м²" },
        { symbol: "Q_{enc}", meaning: "бет ішіндегі жалпы заряд", unit: "Кл" },
        { symbol: "\\varepsilon_0", meaning: "электрлік тұрақты (8,85×10⁻¹² Ф/м)", unit: "Ф/м" }
      ],
      conditions: "Дифференциалдық түрі: \\(\\nabla \\cdot \\vec{E} = \\rho/\\varepsilon_0\\). Симметриялы жүйелерде (сфера, цилиндр, жазықтық) есептеуді жеңілдетеді.",
      law: "Максвелл теңдеулері I (Гаусс заңы)",
      related: ["el_coulomb", "el_maxwell_eq3"],
      example: "Зарядталған сфера (\\(Q = 1\\) мкКл, \\(R = 0{,}1\\) м) сыртындағы өріс: \\(E = Q/(4\\pi\\varepsilon_0 r^2) = kQ/r^2\\) — нүктелік зарядтың өрісімен бірдей.",
      difficulty: 5
    },
    {
      id: "el_maxwell_eq3",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Максвелл теңдеуі III (Фарадей заңы, дифференциалдық)",
      latex: "\\oint_C \\vec{E} \\cdot d\\vec{l} = -\\frac{d}{dt}\\int_S \\vec{B} \\cdot d\\vec{A}",
      derivation: "Фарадей индукция заңының интегралдық түрі. Стокс теоремасымен дифференциалдық түрге өтеді: \\(\\nabla \\times \\vec{E} = -\\partial\\vec{B}/\\partial t\\).",
      meaning: "Өзгермелі магнит өрісі айналмалы электр өрісін тудырады. Электромагниттік толқындардың таралуының негізі.",
      variables: [
        { symbol: "\\vec{E}", meaning: "электр өрісі", unit: "В/м" },
        { symbol: "\\vec{B}", meaning: "магнит индукциясы", unit: "Тл" },
        { symbol: "d\\vec{l}", meaning: "контур элементі", unit: "м" },
        { symbol: "d\\vec{A}", meaning: "бет элементі", unit: "м²" }
      ],
      conditions: "Дифференциалдық түрі: \\(\\nabla \\times \\vec{E} = -\\partial\\vec{B}/\\partial t\\). Тұрақты өрісте: \\(\\oint \\vec{E} \\cdot d\\vec{l} = 0\\) — электростатикалық өріс консервативті.",
      law: "Максвелл теңдеулері III (Фарадей заңы)",
      related: ["el_faraday", "el_maxwell_eq1"],
      example: "Соленоидтағы магнит өрісі \\(dB/dt = 100\\) Тл/с өзгереді. Радиусы \\(r = 0{,}05\\) м шеңберде: \\(E = r/2 \\cdot dB/dt = 0{,}025 \\cdot 100 = 2{,}5\\) В/м.",
      difficulty: 5
    },
    {
      id: "el_maxwell_em_wave",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Электромагниттік толқын жылдамдығы",
      latex: "c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}}",
      derivation: "Максвелл теңдеулерінен толқын теңдеуі шығарылады: \\(\\nabla^2 \\vec{E} = \\varepsilon_0\\mu_0 \\partial^2\\vec{E}/\\partial t^2\\). Толқын жылдамдығы: \\(c = 1/\\sqrt{\\varepsilon_0\\mu_0}\\). Максвелл бұл мәнді есептеп, жарық жылдамдығымен сәйкес екенін анықтады.",
      meaning: "Электромагниттік толқындардың вакуумдағы жылдамдығы электрлік және магниттік тұрақтылармен анықталады. Жарық — электромагниттік толқын.",
      variables: [
        { symbol: "c", meaning: "жарық жылдамдығы (3×10⁸ м/с)", unit: "м/с" },
        { symbol: "\\varepsilon_0", meaning: "электрлік тұрақты (8,85×10⁻¹² Ф/м)", unit: "Ф/м" },
        { symbol: "\\mu_0", meaning: "магниттік тұрақты (4π×10⁻⁷ Гн/м)", unit: "Гн/м" }
      ],
      conditions: "Ортада: \\(v = c/\\sqrt{\\varepsilon\\mu}\\), мұнда \\(\\varepsilon, \\mu\\) — салыстырмалы диэлектрлік және магниттік өтімділіктер. Сыну көрсеткіші: \\(n = \\sqrt{\\varepsilon\\mu}\\).",
      law: "Максвелл электромагнетизм теориясы (1865)",
      related: ["el_maxwell_eq3", "el_faraday"],
      example: "\\(\\varepsilon_0 = 8{,}85 \\times 10^{-12}\\) Ф/м, \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) Гн/м: \\(c = 1/\\sqrt{8{,}85 \\times 10^{-12} \\cdot 1{,}257 \\times 10^{-6}} = 3 \\times 10^8\\) м/с.",
      difficulty: 5
    },
    {
      id: "el_poynting",
      moduleId: "electro",
      moduleName: "Электр",
      name: "Пойнтинг векторы (электромагниттік энергия ағыны)",
      latex: "\\vec{S} = \\frac{1}{\\mu_0}\\vec{E} \\times \\vec{B}",
      derivation: "Максвелл теңдеулерінен энергия сақталу теңдеуі шығарылады: \\(\\partial u/\\partial t + \\nabla \\cdot \\vec{S} = -\\vec{J} \\cdot \\vec{E}\\), мұнда \\(u = (\\varepsilon_0 E^2 + B^2/\\mu_0)/2\\) — электромагниттік энергия тығыздығы.",
      meaning: "Пойнтинг векторы электромагниттік энергияның ағын тығыздығын сипаттайды. Бағыты — энергия тасымалдану бағыты.",
      variables: [
        { symbol: "\\vec{S}", meaning: "Пойнтинг векторы (энергия ағыны)", unit: "Вт/м²" },
        { symbol: "\\vec{E}", meaning: "электр өрісі", unit: "В/м" },
        { symbol: "\\vec{B}", meaning: "магнит индукциясы", unit: "Тл" },
        { symbol: "\\mu_0", meaning: "магниттік тұрақты", unit: "Гн/м" }
      ],
      conditions: "Жазық электромагниттік толқын үшін: \\(S = E^2/(\\mu_0 c) = cB^2/\\mu_0\\). Орташа қарқындылық: \\(I = S_{avg} = E_0^2/(2\\mu_0 c)\\).",
      law: "Пойнтинг теоремасы (1884)",
      related: ["el_maxwell_em_wave", "el_maxwell_eq3"],
      example: "Лазер сәулесі \\(E_0 = 10^6\\) В/м: \\(I = (10^6)^2/(2 \\cdot 4\\pi \\times 10^{-7} \\cdot 3 \\times 10^8) \\approx 1{,}33 \\times 10^9\\) Вт/м².",
      difficulty: 5
    },

    // ── WAVES (University) ────────────────────────────────────
    {
      id: "wav_wave_equation",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Толқын теңдеуі",
      latex: "\\frac{\\partial^2 u}{\\partial t^2} = v^2 \\frac{\\partial^2 u}{\\partial x^2}",
      derivation: "Серпімді ортадағы кішкентай элементке Ньютонның II заңын қолданып шығарылады. Шешімі: \\(u(x,t) = f(x - vt) + g(x + vt)\\) — оңға және солға бағытталған толқындар.",
      meaning: "Кез келген механикалық немесе электромагниттік толқынды сипаттайтын іргелі дифференциалдық теңдеу.",
      variables: [
        { symbol: "u", meaning: "толқын функциясы (ауытқу, өріс)", unit: "әртүрлі" },
        { symbol: "v", meaning: "толқын жылдамдығы", unit: "м/с" },
        { symbol: "x", meaning: "координата", unit: "м" },
        { symbol: "t", meaning: "уақыт", unit: "с" }
      ],
      conditions: "Жазық гармоникалық толқын: \\(u = A\\cos(kx - \\omega t)\\), мұнда \\(k = 2\\pi/\\lambda\\) — толқын саны, \\(\\omega = 2\\pi f\\) — циклдік жиілік. Дисперсиялық қатынас: \\(\\omega = vk\\).",
      law: "Толқын теориясы",
      related: ["wav_wave_speed", "wav_harmonic"],
      example: "Ішектегі толқын жылдамдығы: \\(v = \\sqrt{T/\\mu}\\), мұнда \\(T\\) — кернеу (Н), \\(\\mu\\) — сызықтық тығыздық (кг/м). \\(T = 100\\) Н, \\(\\mu = 0{,}01\\) кг/м: \\(v = 100\\) м/с.",
      difficulty: 4
    },
    {
      id: "wav_group_phase",
      moduleId: "waves",
      moduleName: "Толқындар",
      name: "Фазалық және топтық жылдамдықтар",
      latex: "v_{ph} = \\frac{\\omega}{k}, \\quad v_g = \\frac{d\\omega}{dk}",
      derivation: "Фазалық жылдамдық — тұрақты фазаның таралу жылдамдығы. Топтық жылдамдық — толқын пакетінің (энергия тасымалдануының) жылдамдығы. Дисперсиясыз ортада \\(v_{ph} = v_g\\).",
      meaning: "Дисперсиялы ортада (шыны, плазма) фазалық және топтық жылдамдықтар ерекшеленеді. Энергия топтық жылдамдықпен тасымалданады.",
      variables: [
        { symbol: "v_{ph}", meaning: "фазалық жылдамдық", unit: "м/с" },
        { symbol: "v_g", meaning: "топтық жылдамдық", unit: "м/с" },
        { symbol: "\\omega", meaning: "циклдік жиілік", unit: "рад/с" },
        { symbol: "k", meaning: "толқын саны", unit: "рад/м" }
      ],
      conditions: "Дисперсиясыз орта: \\(v_{ph} = v_g = v\\). Нормаль дисперсия: \\(v_g < v_{ph}\\). Аномаль дисперсия: \\(v_g > v_{ph}\\). Релятивистік бөлшектер: \\(v_{ph} \\cdot v_g = c^2\\).",
      law: "Толқын оптикасы + кванттық механика",
      related: ["wav_wave_equation", "wav_wave_speed"],
      example: "Терең судағы гравитациялық толқын: \\(\\omega = \\sqrt{gk}\\). \\(v_{ph} = \\sqrt{g/k}\\), \\(v_g = \\frac{1}{2}\\sqrt{g/k} = v_{ph}/2\\) — топтық жылдамдық фазалықтан 2 есе аз.",
      difficulty: 5
    },

    // ── QUANTUM (University) ──────────────────────────────────
    {
      id: "qm_schrodinger_time",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Шрёдингер теңдеуі (уақытқа тәуелді)",
      latex: "i\\hbar\\frac{\\partial \\Psi}{\\partial t} = \\hat{H}\\Psi = \\left(-\\frac{\\hbar^2}{2m}\\nabla^2 + V\\right)\\Psi",
      derivation: "Шрёдингер (1926) де Бройль толқын идеясын дамытып, кванттық механиканың негізгі теңдеуін ұсынды. Классикалық энергия \\(E = p^2/(2m) + V\\) операторлармен алмастырылады: \\(E \\to i\\hbar\\partial/\\partial t\\), \\(p \\to -i\\hbar\\nabla\\).",
      meaning: "Кванттық механиканың іргелі теңдеуі. Толқын функциясы \\(\\Psi\\) бөлшектің кванттық күйін толық сипаттайды. \\(|\\Psi|^2\\) — бөлшекті табу ықтималдылығының тығыздығы.",
      variables: [
        { symbol: "\\Psi", meaning: "толқын функциясы", unit: "м⁻³/²" },
        { symbol: "\\hbar = h/(2\\pi)", meaning: "қысқартылған Планк тұрақтысы", unit: "Дж·с" },
        { symbol: "\\hat{H}", meaning: "Гамильтон операторы (энергия операторы)", unit: "Дж" },
        { symbol: "V", meaning: "потенциалдық энергия", unit: "Дж" },
        { symbol: "m", meaning: "бөлшек массасы", unit: "кг" }
      ],
      conditions: "Нормалану шарты: \\(\\int |\\Psi|^2 dV = 1\\). Тұрақты потенциалда уақытқа тәуелсіз Шрёдингер теңдеуі: \\(\\hat{H}\\psi = E\\psi\\). Релятивистік жалпылауы — Дирак теңдеуі.",
      law: "Шрёдингер теңдеуі (1926)",
      related: ["qm_heisenberg", "qm_debroglie", "qm_bohr"],
      example: "Шексіз терең потенциалдық ұңғымада (\\(0 < x < L\\)): энергия деңгейлері \\(E_n = n^2\\pi^2\\hbar^2/(2mL^2)\\), толқын функциялары \\(\\psi_n = \\sqrt{2/L}\\sin(n\\pi x/L)\\).",
      difficulty: 5
    },
    {
      id: "qm_hydrogen_wavefunction",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Сутегі атомының кванттық сандары",
      latex: "E_n = -\\frac{m_e e^4}{8\\varepsilon_0^2 h^2 n^2} = -\\frac{13{,}6}{n^2}\\text{ эВ}",
      derivation: "Шрёдингер теңдеуін сфералық координатада шешкенде үш кванттық сан пайда болады: \\(n\\) (бас), \\(l\\) (орбиталдық), \\(m_l\\) (магниттік). Спин кванттық саны \\(m_s = \\pm 1/2\\) релятивистік теориядан шығады.",
      meaning: "Сутегі атомының электронының кванттық күйі 4 кванттық санмен толық сипатталады. Паули принципі: бір атомда екі электрон бірдей 4 кванттық санға ие бола алмайды.",
      variables: [
        { symbol: "n = 1, 2, 3, ...", meaning: "бас кванттық сан", unit: "өлшемсіз" },
        { symbol: "l = 0, 1, ..., n-1", meaning: "орбиталдық кванттық сан", unit: "өлшемсіз" },
        { symbol: "m_l = -l, ..., +l", meaning: "магниттік кванттық сан", unit: "өлшемсіз" },
        { symbol: "m_s = \\pm 1/2", meaning: "спин кванттық саны", unit: "өлшемсіз" }
      ],
      conditions: "Бор радиусы: \\(a_0 = 4\\pi\\varepsilon_0\\hbar^2/(m_e e^2) \\approx 0{,}529\\) Å. \\(n\\)-ші деңгейдегі орбиталдар саны: \\(n^2\\). Паули принципі: \\(2n^2\\) электрон.",
      law: "Кванттық механика + Паули принципі",
      related: ["qm_schrodinger_time", "qm_bohr", "qm_heisenberg"],
      example: "\\(n=2\\) деңгейінде: \\(l = 0\\) (2s орбиталы, 2 электрон) және \\(l = 1\\) (2p орбиталдары, 6 электрон). Барлығы \\(2 \\cdot 2^2 = 8\\) электрон сыйады.",
      difficulty: 5
    },
    {
      id: "qm_compton",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Комптон шашырауы",
      latex: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)",
      derivation: "Фотон электронмен серпімді соқтығысады. Энергия мен импульстің сақталу заңдарын қолданып, шашырау бұрышы \\(\\theta\\) арқылы толқын ұзындығының өзгерісі шығарылады. \\(h/(m_e c) = 2{,}426\\) пм — Комптон толқын ұзындығы.",
      meaning: "Рентген сәулелерінің электрондарда шашырауы кезінде толқын ұзындығы артады. Жарықтың бөлшектік табиғатын дәлелдейді.",
      variables: [
        { symbol: "\\Delta\\lambda", meaning: "толқын ұзындығының өзгерісі", unit: "м" },
        { symbol: "\\lambda, \\lambda'", meaning: "бастапқы және соңғы толқын ұзындықтары", unit: "м" },
        { symbol: "h/(m_e c)", meaning: "Комптон толқын ұзындығы (2,426 пм)", unit: "м" },
        { symbol: "\\theta", meaning: "шашырау бұрышы", unit: "°" }
      ],
      conditions: "\\(\\theta = 0\\): \\(\\Delta\\lambda = 0\\) (алға шашырау). \\(\\theta = 90°\\): \\(\\Delta\\lambda = h/(m_ec) = 2{,}43\\) пм. \\(\\theta = 180°\\): \\(\\Delta\\lambda = 2h/(m_ec) = 4{,}85\\) пм (максимум).",
      law: "Комптон эффектісі (1923)",
      related: ["qm_photon", "qm_debroglie"],
      example: "\\(\\lambda = 0{,}1\\) нм рентген сәулесі \\(\\theta = 90°\\) бұрышта шашырайды: \\(\\lambda' = 0{,}1 + 0{,}00243 = 0{,}10243\\) нм.",
      difficulty: 4
    },
    {
      id: "qm_spin_magnetic",
      moduleId: "quantum",
      moduleName: "Кванттық физика",
      name: "Электронның магниттік моменті (спин)",
      latex: "\\mu_s = g_s \\frac{e\\hbar}{2m_e} = g_s \\mu_B",
      derivation: "Дирак теңдеуінен электронның спині \\(s = 1/2\\) болатыны шығады. \\(g\\)-фактор (Ланде) \\(g_s \\approx 2{,}002\\). Бор магнетоны: \\(\\mu_B = e\\hbar/(2m_e) = 9{,}274 \\times 10^{-24}\\) Дж/Тл.",
      meaning: "Электронның спині магниттік момент тудырады. Магнит өрісінде спин екі бағытта бағдарланады (Штерн-Герлах тәжірибесі). Ядролық магниттік резонанстың (ЯМР) негізі.",
      variables: [
        { symbol: "\\mu_s", meaning: "спиндік магниттік момент", unit: "Дж/Тл" },
        { symbol: "g_s \\approx 2", meaning: "электронның g-факторы", unit: "өлшемсіз" },
        { symbol: "\\mu_B", meaning: "Бор магнетоны (9,274×10⁻²⁴ Дж/Тл)", unit: "Дж/Тл" },
        { symbol: "e", meaning: "элементар заряд", unit: "Кл" },
        { symbol: "m_e", meaning: "электрон массасы", unit: "кг" }
      ],
      conditions: "Зееман эффектісі: магнит өрісінде энергия деңгейлері ажырайды: \\(\\Delta E = m_l \\mu_B B\\). Спин-орбиталдық өзара әрекеттесу атомдық спектрлердің нәзік құрылымын тудырады.",
      law: "Кванттық механика + Дирак теориясы",
      related: ["qm_hydrogen_wavefunction", "qm_heisenberg"],
      example: "\\(B = 1\\) Тл магнит өрісінде спин деңгейлерінің ажырауы: \\(\\Delta E = g_s \\mu_B B \\approx 2 \\cdot 9{,}274 \\times 10^{-24} \\cdot 1 = 1{,}855 \\times 10^{-23}\\) Дж \\(\\approx 0{,}116\\) мэВ.",
      difficulty: 5
    },

    // ── NUCLEAR (University) ──────────────────────────────────
    {
      id: "nuc_bethe_weizsacker",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Бете-Вайцзеккер формуласы (ядро массасы)",
      latex: "B(Z,A) = a_V A - a_S A^{2/3} - a_C \\frac{Z^2}{A^{1/3}} - a_A \\frac{(A-2Z)^2}{A} \\pm \\delta",
      derivation: "Ядроны сұйықтық тамшысы ретінде қарастырады. Мүшелер: 1) көлемдік (\\(a_V\\approx15{,}8\\) МэВ) — ядролық күштер; 2) беттік (\\(a_S\\approx18{,}3\\) МэВ) — бет кернеуі; 3) Кулон (\\(a_C\\approx0{,}714\\) МэВ) — протондар тебілісі; 4) асимметрия (\\(a_A\\approx23{,}2\\) МэВ) — \\(N \\neq Z\\); 5) жұптылық \\(\\delta\\).",
      meaning: "Ядроның байланыс энергиясын жартылай эмпирикалық формуламен есептейді. Ядролық тұрақтылықты, бөліну мен синтез энергиясын болжауға мүмкіндік береді.",
      variables: [
        { symbol: "B(Z,A)", meaning: "байланыс энергиясы", unit: "МэВ" },
        { symbol: "Z", meaning: "протондар саны", unit: "өлшемсіз" },
        { symbol: "A", meaning: "масса саны", unit: "өлшемсіз" },
        { symbol: "a_V, a_S, a_C, a_A", meaning: "эмпирикалық коэффициенттер", unit: "МэВ" }
      ],
      conditions: "\\(\\delta = +12/\\sqrt{A}\\) МэВ (жұп-жұп ядро), \\(0\\) (тақ \\(A\\)), \\(-12/\\sqrt{A}\\) МэВ (тақ-тақ). Максималды тұрақтылық: \\(Z/A \\approx 0{,}4\\) (ауыр ядролар).",
      law: "Ядролық физика — тамшылық модель",
      related: ["nuc_binding", "nuc_decay"],
      example: "Fe-56 (\\(Z=26\\), \\(A=56\\)) үшін: \\(B \\approx 15{,}8 \\cdot 56 - 18{,}3 \\cdot 56^{2/3} - 0{,}714 \\cdot 676/56^{1/3} - 23{,}2 \\cdot 16/56 \\approx 492\\) МэВ. Меншікті: \\(8{,}79\\) МэВ/нуклон.",
      difficulty: 5
    },
    {
      id: "nuc_fission_energy",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Ядролық бөліну энергиясы",
      latex: "{}^{235}_{92}U + n \\to {}^{141}_{56}Ba + {}^{92}_{36}Kr + 3n + Q \\approx 200\\text{ МэВ}",
      derivation: "Масса дефектінен: \\(Q = (m_U + m_n - m_{Ba} - m_{Kr} - 3m_n)c^2\\). Уран-235 бөлінуінде шамамен 200 МэВ бөлінеді. Тізбекті реакция: 3 нейтрон жаңа бөлінулерді тудырады.",
      meaning: "Ауыр ядроның жеңілірек ядроларға бөлінуі кезінде үлкен энергия бөлінеді. Ядролық реактор мен атом бомбасының негізі.",
      variables: [
        { symbol: "Q", meaning: "бөліну энергиясы", unit: "МэВ" },
        { symbol: "{}^{235}U", meaning: "уран-235 (бөлінетін изотоп)", unit: "—" },
        { symbol: "n", meaning: "нейтрон", unit: "—" }
      ],
      conditions: "Тізбекті реакция үшін критикалық масса қажет. Реакторда баяу нейтрондар (термалдық) қолданылады. 1 кг U-235 бөлінуі: \\(\\sim 8{,}2 \\times 10^{13}\\) Дж = 82 ТДж.",
      law: "Масса-энергия эквиваленттілігі + ядролық реакциялар",
      related: ["nuc_binding", "nuc_energy_reaction", "mod_mc2"],
      example: "1 г U-235 толық бөлінуі: \\(N = 6{,}022 \\times 10^{23}/235 = 2{,}56 \\times 10^{21}\\) ядро. \\(E = 2{,}56 \\times 10^{21} \\cdot 200\\) МэВ \\(= 5{,}12 \\times 10^{23}\\) МэВ \\(\\approx 8{,}2 \\times 10^{10}\\) Дж = 82 ГДж.",
      difficulty: 4
    },
    {
      id: "nuc_fusion_energy",
      moduleId: "nuclear",
      moduleName: "Ядролық физика",
      name: "Ядролық синтез (термоядролық реакция)",
      latex: "{}^2_1H + {}^3_1H \\to {}^4_2He + n + 17{,}6\\text{ МэВ}",
      derivation: "Масса дефектінен: \\(\\Delta m = m_D + m_T - m_{He} - m_n = 0{,}01888\\) а.м.б. \\(Q = 0{,}01888 \\times 931{,}5 = 17{,}6\\) МэВ. Меншікті энергия: \\(17{,}6/5 = 3{,}52\\) МэВ/нуклон — бөлінуден жоғары.",
      meaning: "Жеңіл ядролардың бірігуі кезінде бөлінуге қарағанда нуклонға шаққанда көбірек энергия бөлінеді. Жұлдыздардың энергия көзі. Термоядролық реактор (ITER) — болашақтың энергетикасы.",
      variables: [
        { symbol: "{}^2H", meaning: "дейтерий (ауыр сутегі)", unit: "—" },
        { symbol: "{}^3H", meaning: "тритий", unit: "—" },
        { symbol: "{}^4He", meaning: "гелий-4 (альфа бөлшегі)", unit: "—" },
        { symbol: "Q = 17{,}6\\text{ МэВ}", meaning: "бөлінетін энергия", unit: "МэВ" }
      ],
      conditions: "Синтез үшін \\(T \\sim 10^8\\) К температура қажет (плазма). Лоусон критерийі: \\(nT\\tau \\geq 10^{21}\\) м⁻³·К·с. Жұлдыздарда протон-протон тізбегі: \\(4p \\to {}^4He + 2e^+ + 2\\nu_e + 26{,}7\\) МэВ.",
      law: "Масса-энергия эквиваленттілігі + ядролық реакциялар",
      related: ["nuc_binding", "nuc_fission_energy", "mod_mc2"],
      example: "1 г дейтерий + тритий синтезі: \\(N_{D+T} \\approx 1{,}2 \\times 10^{23}\\) жұп. \\(E = 1{,}2 \\times 10^{23} \\cdot 17{,}6\\) МэВ \\(\\approx 3{,}4 \\times 10^{11}\\) Дж = 340 ГДж — U-235 бөлінуінен 4 есе артық.",
      difficulty: 4
    },

    // ── MODERN PHYSICS (University) ───────────────────────────
    {
      id: "mod_energy_momentum",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Релятивистік энергия-импульс байланысы",
      latex: "E^2 = (pc)^2 + (m_0 c^2)^2",
      derivation: "Лоренц инварианттылығынан: 4-импульстің нормасы \\(E^2/c^2 - p^2 = m_0^2 c^2 = \\text{const}\\). Тыныштықта \\(p=0\\): \\(E_0 = m_0 c^2\\). Фотон үшін \\(m_0 = 0\\): \\(E = pc\\).",
      meaning: "Релятивистік бөлшектің энергиясы мен импульсін байланыстыратын іргелі формула. Ускорительдерде бөлшектердің кинетикалық энергиясын есептеуге қолданылады.",
      variables: [
        { symbol: "E", meaning: "толық энергия", unit: "Дж немесе эВ" },
        { symbol: "p", meaning: "релятивистік импульс", unit: "кг·м/с" },
        { symbol: "m_0", meaning: "тыныштық массасы", unit: "кг" },
        { symbol: "c", meaning: "жарық жылдамдығы", unit: "м/с" }
      ],
      conditions: "Кинетикалық энергия: \\(E_k = E - m_0c^2 = (\\gamma-1)m_0c^2\\). \\(v \\ll c\\) болғанда: \\(E_k \\approx p^2/(2m_0)\\) — классикалық нәтиже. Фотон: \\(E = pc = h\\nu\\).",
      law: "Арнайы салыстырмалылық теориясы",
      related: ["mod_mc2", "mod_lorentz", "mod_rel_momentum"],
      example: "Протон (\\(m_0c^2 = 938\\) МэВ) \\(p = 1000\\) МэВ/c импульспен: \\(E = \\sqrt{1000^2 + 938^2} \\approx 1370\\) МэВ. \\(E_k = 1370 - 938 = 432\\) МэВ.",
      difficulty: 4
    },
    {
      id: "mod_general_relativity",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Эйнштейн өрістік теңдеулері (жалпы салыстырмалылық)",
      latex: "G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}",
      derivation: "Эйнштейн (1915) кеңістік-уақыттың қисықтығы масса-энергия таралуымен анықталатынын постулаттады. Риман геометриясы мен вариациялық принциптен шығарылады.",
      meaning: "Жалпы салыстырмалылық теориясының іргелі теңдеуі. Сол жақ — кеңістік-уақыттың геометриясы (қисықтық), оң жақ — масса-энергия тығыздығы. Гравитация — кеңістік-уақыттың қисықтығы.",
      variables: [
        { symbol: "G_{\\mu\\nu}", meaning: "Эйнштейн тензоры (кеңістік-уақыт қисықтығы)", unit: "м⁻²" },
        { symbol: "\\Lambda", meaning: "космологиялық тұрақты", unit: "м⁻²" },
        { symbol: "g_{\\mu\\nu}", meaning: "метрикалық тензор", unit: "өлшемсіз" },
        { symbol: "T_{\\mu\\nu}", meaning: "энергия-импульс тензоры", unit: "Па" },
        { symbol: "G", meaning: "тартылыс тұрақтысы", unit: "Н·м²/кг²" }
      ],
      conditions: "Әлсіз өріс шегінде Ньютон тартылыс заңына өтеді. Шешімдер: Шварцшильд метрикасы (сфералық симметрия), Керр метрикасы (айналатын қара тесік), Фридман метрикасы (кеңейетін Ғалам).",
      law: "Жалпы салыстырмалылық теориясы (Эйнштейн, 1915)",
      related: ["mod_schwarzschild", "mod_mc2"],
      example: "Меркурийдің перигелийінің прецессиясы: жалпы салыстырмалылық 43 бұрыш секундын/ғасыр болжайды — тәжірибемен дәл сәйкес. Ньютон механикасы бұны түсіндіре алмайды.",
      difficulty: 5
    },
    {
      id: "mod_hawking_radiation",
      moduleId: "modern",
      moduleName: "Қазіргі физика",
      name: "Хокинг сәулеленуі (қара тесік температурасы)",
      latex: "T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}",
      derivation: "Хокинг (1974) кванттық өріс теориясын қисық кеңістік-уақытта қолданып, қара тесіктің термалдық сәулелену шығаратынын анықтады. Виртуалды бөлшек жұптары оқиғалар горизонты жанында бөлінеді.",
      meaning: "Қара тесіктер термалдық сәулелену шығарады. Масса азайған сайын температура артады — қара тесік буланады. Кванттық гравитацияның маңызды болжамы.",
      variables: [
        { symbol: "T_H", meaning: "Хокинг температурасы", unit: "К" },
        { symbol: "\\hbar", meaning: "қысқартылған Планк тұрақтысы", unit: "Дж·с" },
        { symbol: "c", meaning: "жарық жылдамдығы", unit: "м/с" },
        { symbol: "G", meaning: "тартылыс тұрақтысы", unit: "Н·м²/кг²" },
        { symbol: "M", meaning: "қара тесік массасы", unit: "кг" },
        { symbol: "k_B", meaning: "Больцман тұрақтысы", unit: "Дж/К" }
      ],
      conditions: "Күн массасындағы қара тесік үшін: \\(T_H \\approx 6 \\times 10^{-8}\\) К — өте суық. Бастапқы қара тесіктер (\\(M \\sim 10^{12}\\) кг) бүгін буланып жатуы мүмкін.",
      law: "Кванттық гравитация (Хокинг, 1974)",
      related: ["mod_schwarzschild", "mod_mc2"],
      example: "\\(M = 10^{12}\\) кг қара тесік: \\(T_H = 1{,}055 \\times 10^{-34} \\cdot (3 \\times 10^8)^3/(8\\pi \\cdot 6{,}67 \\times 10^{-11} \\cdot 10^{12} \\cdot 1{,}38 \\times 10^{-23}) \\approx 1{,}23 \\times 10^{11}\\) К.",
      difficulty: 5
    }
  ];

  // ── State ─────────────────────────────────────────────────────
  var state = {
    filter: "all",
    search: "",
    bookmarks: new Set(),
    collection: new Set(),
    view: "all",   // "all" | "bookmarks" | "collection"
    expanded: null
  };

  // ── Helpers ───────────────────────────────────────────────────
  function esc(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderKaTeX(container) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false,
          trust: true,
          strict: false,
          output: "html",
          macros: {
            "\\vec": "\\boldsymbol{#1}",
            "\\const": "\\mathrm{const}",
            "\\text": "\\textrm{#1}"
          }
        });
      } catch (e) {}
    }
  }

  // Safely render a text field that may contain LaTeX delimiters
  // Returns HTML string with LaTeX rendered inline
  function renderMixedText(text) {
    if (!text) return "";
    // Split on LaTeX delimiters and render each part
    // We create a temporary div, set its text, then render KaTeX
    var div = document.createElement("div");
    div.style.display = "none";
    div.textContent = text;
    document.body.appendChild(div);
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(div, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false,
          trust: true,
          strict: false,
          output: "html",
          macros: {
            "\\vec": "\\boldsymbol{#1}",
            "\\const": "\\mathrm{const}"
          }
        });
      } catch (e) {}
    }
    var result = div.innerHTML;
    document.body.removeChild(div);
    return result;
  }

  // ── Load / save bookmarks & collection ───────────────────────
  async function loadSaved() {
    if (!window.CodeBoxData) return;
    try {
      var docs = await window.CodeBoxData.find({ kind: "formula_bookmark", scope: "mine" });
      state.bookmarks = new Set(docs.map(function (d) { return d.value.formulaId; }));
    } catch (e) {}
    try {
      var cdocs = await window.CodeBoxData.find({ kind: "formula_collection", scope: "mine" });
      state.collection = new Set(cdocs.map(function (d) { return d.value.formulaId; }));
    } catch (e) {}
  }

  async function toggleBookmark(formulaId) {
    if (!window.CodeBoxData) { showToast("Сақтау мүмкіндігі жоқ.", "warning"); return; }
    if (state.bookmarks.has(formulaId)) {
      state.bookmarks.delete(formulaId);
      showToast("Бетбелгіден алынды.", "info");
      try {
        var docs = await window.CodeBoxData.find({ kind: "formula_bookmark", scope: "mine" });
        var match = docs.find(function (d) { return d.value.formulaId === formulaId; });
        if (match) await window.CodeBoxData.delete(match.id);
      } catch (e) {}
    } else {
      state.bookmarks.add(formulaId);
      showToast("Бетбелгі қойылды!", "success");
      try {
        await window.CodeBoxData.save({ formulaId: formulaId }, { kind: "formula_bookmark", public: false });
      } catch (e) {}
    }
    renderFormulaGrid();
  }

  async function toggleCollection(formulaId) {
    if (!window.CodeBoxData) { showToast("Сақтау мүмкіндігі жоқ.", "warning"); return; }
    if (state.collection.has(formulaId)) {
      state.collection.delete(formulaId);
      showToast("Жинақтан алынды.", "info");
      try {
        var docs = await window.CodeBoxData.find({ kind: "formula_collection", scope: "mine" });
        var match = docs.find(function (d) { return d.value.formulaId === formulaId; });
        if (match) await window.CodeBoxData.delete(match.id);
      } catch (e) {}
    } else {
      state.collection.add(formulaId);
      showToast("Жинаққа қосылды!", "success");
      try {
        await window.CodeBoxData.save({ formulaId: formulaId }, { kind: "formula_collection", public: false });
      } catch (e) {}
    }
    renderFormulaGrid();
  }

  function showToast(msg, type) {
    if (window.showToast) window.showToast(msg, type);
  }

  // ── Filter formulas ───────────────────────────────────────────
  function getFiltered() {
    var base = FORMULA_DB;
    if (state.view === "bookmarks") {
      base = base.filter(function (f) { return state.bookmarks.has(f.id); });
    } else if (state.view === "collection") {
      base = base.filter(function (f) { return state.collection.has(f.id); });
    }
    if (state.filter !== "all") {
      base = base.filter(function (f) { return f.moduleId === state.filter; });
    }
    if (state.search) {
      var q = state.search.toLowerCase();
      base = base.filter(function (f) {
        return (f.name && f.name.toLowerCase().includes(q)) ||
          (f.meaning && f.meaning.toLowerCase().includes(q)) ||
          (f.latex && f.latex.toLowerCase().includes(q)) ||
          (f.moduleName && f.moduleName.toLowerCase().includes(q)) ||
          (f.law && f.law.toLowerCase().includes(q));
      });
    }
    return base;
  }

  // ── Render ────────────────────────────────────────────────────
  function renderFormulaGrid() {
    var grid = document.getElementById("formulas-grid");
    if (!grid) return;
    var filtered = getFiltered();

    if (!filtered.length) {
      var emptyMsg = state.view === "bookmarks"
        ? "Бетбелгіге қойылған формула жоқ. Формулаларды бетбелгіге қосыңыз!"
        : state.view === "collection"
          ? "Жеке жинақта формула жоқ. Формулаларды жинаққа қосыңыз!"
          : "Іздеу нәтижесі табылмады.";
      grid.innerHTML = "<div class='empty-state'><svg width='40' height='40' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' class='icon empty-icon' aria-hidden='true'><line x1='19' y1='5' x2='5' y2='19'/><circle cx='6.5' cy='6.5' r='2.5'/><circle cx='17.5' cy='17.5' r='2.5'/></svg><p>" + esc(emptyMsg) + "</p></div>";
      return;
    }

    grid.innerHTML = "";
    filtered.forEach(function (f) {
      var card = buildFormulaCard(f);
      grid.appendChild(card);
    });

    // Render KaTeX after all cards are in the DOM
    requestAnimationFrame(function () {
      renderKaTeX(grid);
      // Second pass for detail text fields after a short delay
      setTimeout(function () {
        var latexTexts = grid.querySelectorAll(".fdb-latex-text");
        latexTexts.forEach(function (el) {
          var rawText = el.textContent;
          if (!rawText) return;
          // Check for any LaTeX delimiters
          var hasLatex = rawText.indexOf("\\") !== -1;
          if (hasLatex) {
            el.textContent = rawText;
            if (window.renderMathInElement) {
              try {
                window.renderMathInElement(el, {
                  delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "\\(", right: "\\)", display: false },
                    { left: "\\[", right: "\\]", display: true }
                  ],
                  throwOnError: false,
                  trust: true,
                  strict: false,
                  output: "html",
                  macros: {
                    "\\vec": "\\boldsymbol{#1}",
                    "\\const": "\\mathrm{const}",
                    "\\text": "\\textrm{#1}"
                  }
                });
              } catch (e) {}
            }
          }
        });
      }, 150);
    });
  }

  function buildFormulaCard(f) {
    var isBookmarked = state.bookmarks.has(f.id);
    var inCollection = state.collection.has(f.id);
    var isExpanded = state.expanded === f.id;
    // Helper: create a detail text element with raw text stored for KaTeX rendering
    function makeLatexDiv(cls, rawText) {
      var d = document.createElement("div");
      d.className = cls + " fdb-latex-text";
      d.textContent = rawText || "";
      return d;
    }

    var diffLabels = ["", "Бастапқы", "Орташа", "Күрделі", "Олимпиадалық", "Университеттік"];
    var diffColors = ["", "success", "primary", "warning", "danger", "purple"];
    var diffLabel = diffLabels[f.difficulty] || "";
    var diffColor = diffColors[f.difficulty] || "primary";

    var moduleColors = {
      mechanics: "var(--primary)",
      thermo: "var(--danger)",
      electro: "var(--amber)",
      waves: "var(--teal)",
      optics: "var(--purple)",
      quantum: "var(--pink)",
      nuclear: "var(--warning)",
      modern: "var(--purple)"
    };
    var modColor = moduleColors[f.moduleId] || "var(--primary)";

    var card = document.createElement("div");
    card.className = "fdb-card" + (isExpanded ? " fdb-card-expanded" : "");
    card.setAttribute("data-formula-id", f.id);
    card.setAttribute("role", "article");
    card.setAttribute("aria-label", f.name);

    // Related formulas HTML
    var relatedHtml = "";
    if (f.related && f.related.length) {
      var relNames = f.related.map(function (rid) {
        var rel = FORMULA_DB.find(function (x) { return x.id === rid; });
        return rel ? "<button class='fdb-related-btn' data-rel-id='" + esc(rid) + "'>" + esc(rel.name) + "</button>" : "";
      }).filter(Boolean).join("");
      if (relNames) {
        relatedHtml = "<div class='fdb-detail-row'><span class='fdb-detail-label'>Қатысты формулалар:</span><div class='fdb-related-list'>" + relNames + "</div></div>";
      }
    }

    // Variables table
    var varsHtml = "";
    if (f.variables && f.variables.length) {
      varsHtml = "<table class='fdb-vars-table' aria-label='Айнымалылар'><thead><tr><th>Белгі</th><th>Мағынасы</th><th>Өлшем бірлігі</th></tr></thead><tbody>" +
        f.variables.map(function (v) {
          return "<tr><td class='fdb-var-sym'>\\(" + v.symbol + "\\)</td><td>" + esc(v.meaning) + "</td><td class='fdb-var-unit'>" + esc(v.unit) + "</td></tr>";
        }).join("") +
        "</tbody></table>";
    }

    card.innerHTML =
      // Header — built as HTML string for the non-expanded parts
      "<div class='fdb-card-header'>" +
        "<div class='fdb-card-header-left'>" +
          "<span class='fdb-module-tag' style='background:" + modColor + "20;color:" + modColor + "'>" + esc(f.moduleName) + "</span>" +
          (diffLabel ? "<span class='fdb-diff-tag fdb-diff-" + diffColor + "'>" + esc(diffLabel) + "</span>" : "") +
        "</div>" +
        "<div class='fdb-card-actions'>" +
          "<button class='fdb-action-btn fdb-bookmark-btn" + (isBookmarked ? " fdb-active" : "") + "' data-id='" + esc(f.id) + "' aria-label='" + (isBookmarked ? "Бетбелгіден алу" : "Бетбелгі қою") + "' aria-pressed='" + String(isBookmarked) + "' title='Бетбелгі'>" +
            "<svg width='16' height='16' viewBox='0 0 24 24' fill='" + (isBookmarked ? "currentColor" : "none") + "' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/></svg>" +
          "</button>" +
          "<button class='fdb-action-btn fdb-collect-btn" + (inCollection ? " fdb-active" : "") + "' data-id='" + esc(f.id) + "' aria-label='" + (inCollection ? "Жинақтан алу" : "Жинаққа қосу") + "' aria-pressed='" + String(inCollection) + "' title='Жинаққа қосу'>" +
            "<svg width='16' height='16' viewBox='0 0 24 24' fill='" + (inCollection ? "currentColor" : "none") + "' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/></svg>" +
          "</button>" +
        "</div>" +
      "</div>" +
      // Name
      "<h3 class='fdb-card-name'>" + esc(f.name) + "</h3>" +
      // Formula display — display math for textbook appearance
      "<div class='fdb-formula-display' aria-label='Формула' role='math'><div class='fdb-formula-inner'>\\[" + f.latex + "\\]</div></div>" +
      // Meaning
      "<p class='fdb-meaning'>" + esc(f.meaning) + "</p>" +
      // Expand button
      "<button class='fdb-expand-btn' data-id='" + esc(f.id) + "' aria-expanded='" + String(isExpanded) + "'>" +
        "<span>" + (isExpanded ? "Жабу" : "Толық ақпарат") + "</span>" +
        "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon fdb-chevron" + (isExpanded ? " fdb-chevron-up" : "") + "' aria-hidden='true'><polyline points='6 9 12 15 18 9'/></svg>" +
      "</button>" +
      // Expanded details built via DOM below
      "";

    // Build expanded details via DOM (avoids HTML-escaping LaTeX)
    if (isExpanded) {
      var details = document.createElement("div");
      details.className = "fdb-details";
      details.setAttribute("aria-live", "polite");

      // Law row
      var lawRow = document.createElement("div");
      lawRow.className = "fdb-detail-row";
      lawRow.innerHTML = "<span class='fdb-detail-label'>Заң / Негіз:</span><span class='fdb-detail-val'>" + esc(f.law) + "</span>";
      details.appendChild(lawRow);

      // Derivation
      var derivSec = document.createElement("div");
      derivSec.className = "fdb-detail-section";
      var derivTitle = document.createElement("div");
      derivTitle.className = "fdb-detail-section-title";
      derivTitle.textContent = "Шығарылуы:";
      derivSec.appendChild(derivTitle);
      derivSec.appendChild(makeLatexDiv("fdb-detail-text", f.derivation));
      details.appendChild(derivSec);

      // Variables
      if (f.variables && f.variables.length) {
        var varSec = document.createElement("div");
        varSec.className = "fdb-detail-section";
        var varTitle = document.createElement("div");
        varTitle.className = "fdb-detail-section-title";
        varTitle.textContent = "Айнымалылар:";
        varSec.appendChild(varTitle);
        var varTable = document.createElement("table");
        varTable.className = "fdb-vars-table";
        varTable.setAttribute("aria-label", "Айнымалылар");
        varTable.innerHTML = "<thead><tr><th>Белгі</th><th>Мағынасы</th><th>Өлшем бірлігі</th></tr></thead>";
        var varTbody = document.createElement("tbody");
        f.variables.forEach(function(v) {
          var tr = document.createElement("tr");
          var tdSym = document.createElement("td");
          tdSym.className = "fdb-var-sym";
          tdSym.textContent = "\\(" + v.symbol + "\\)";
          var tdMean = document.createElement("td");
          tdMean.textContent = v.meaning;
          var tdUnit = document.createElement("td");
          tdUnit.className = "fdb-var-unit";
          tdUnit.textContent = v.unit;
          tr.appendChild(tdSym);
          tr.appendChild(tdMean);
          tr.appendChild(tdUnit);
          varTbody.appendChild(tr);
        });
        varTable.appendChild(varTbody);
        varSec.appendChild(varTable);
        details.appendChild(varSec);
      }

      // Conditions
      var condSec = document.createElement("div");
      condSec.className = "fdb-detail-section";
      var condTitle = document.createElement("div");
      condTitle.className = "fdb-detail-section-title";
      condTitle.textContent = "Қолданылу шарттары:";
      condSec.appendChild(condTitle);
      condSec.appendChild(makeLatexDiv("fdb-detail-text", f.conditions));
      details.appendChild(condSec);

      // Example
      var exSec = document.createElement("div");
      exSec.className = "fdb-detail-section fdb-example-section";
      var exTitle = document.createElement("div");
      exTitle.className = "fdb-detail-section-title";
      exTitle.textContent = "Шешілген мысал:";
      exSec.appendChild(exTitle);
      exSec.appendChild(makeLatexDiv("fdb-example-text", f.example));
      details.appendChild(exSec);

      // Related
      if (f.related && f.related.length) {
        var relNames2 = f.related.map(function(rid) {
          var rel = FORMULA_DB.find(function(x) { return x.id === rid; });
          return rel ? "<button class='fdb-related-btn' data-rel-id='" + esc(rid) + "'>" + esc(rel.name) + "</button>" : "";
        }).filter(Boolean).join("");
        if (relNames2) {
          var relRow = document.createElement("div");
          relRow.className = "fdb-detail-row";
          relRow.innerHTML = "<span class='fdb-detail-label'>Қатысты формулалар:</span><div class='fdb-related-list'>" + relNames2 + "</div>";
          details.appendChild(relRow);
        }
      }

      card.appendChild(details);
    }

    return card;

    return card;
  }

  // ── Update stats bar ──────────────────────────────────────────
  function updateStats() {
    var total = FORMULA_DB.length;
    var bm = state.bookmarks.size;
    var col = state.collection.size;
    var statsEl = document.getElementById("fdb-stats-bar");
    if (statsEl) {
      statsEl.innerHTML =
        "<span>Барлығы: <strong>" + total + "</strong></span>" +
        "<span>Бетбелгі: <strong>" + bm + "</strong></span>" +
        "<span>Жинақ: <strong>" + col + "</strong></span>";
    }
  }

  // ── Main render ───────────────────────────────────────────────
  function render() {
    updateStats();
    renderFormulaGrid();
  }

  // ── Event delegation on grid ──────────────────────────────────
  function bindGridEvents() {
    var grid = document.getElementById("formulas-grid");
    if (!grid) return;

    grid.addEventListener("click", function (e) {
      // Bookmark
      var bmBtn = e.target.closest(".fdb-bookmark-btn");
      if (bmBtn) {
        e.stopPropagation();
        toggleBookmark(bmBtn.dataset.id).then(function () { updateStats(); });
        return;
      }
      // Collection
      var colBtn = e.target.closest(".fdb-collect-btn");
      if (colBtn) {
        e.stopPropagation();
        toggleCollection(colBtn.dataset.id).then(function () { updateStats(); });
        return;
      }
      // Expand
      var expBtn = e.target.closest(".fdb-expand-btn");
      if (expBtn) {
        var fid = expBtn.dataset.id;
        state.expanded = state.expanded === fid ? null : fid;
        renderFormulaGrid();
        return;
      }
      // Related formula
      var relBtn = e.target.closest(".fdb-related-btn");
      if (relBtn) {
        var rid = relBtn.dataset.relId;
        state.expanded = rid;
        // Scroll to it
        renderFormulaGrid();
        setTimeout(function () {
          var el = document.querySelector("[data-formula-id='" + rid + "']");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
        return;
      }
    });
  }

  // ── Bind toolbar controls ─────────────────────────────────────
  function bindToolbar() {
    // Search
    var searchInput = document.getElementById("formula-search");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.search = searchInput.value.trim();
        render();
      });
    }

    // Module filter chips
    var filterChips = document.getElementById("formula-filter-chips");
    if (filterChips) {
      filterChips.addEventListener("click", function (e) {
        var chip = e.target.closest(".chip");
        if (!chip) return;
        state.filter = chip.dataset.filter || "all";
        filterChips.querySelectorAll(".chip").forEach(function (c) {
          c.classList.toggle("chip-active", c === chip);
        });
        render();
      });
    }

    // View tabs (all / bookmarks / collection)
    var viewTabs = document.getElementById("fdb-view-tabs");
    if (viewTabs) {
      viewTabs.addEventListener("click", function (e) {
        var btn = e.target.closest(".fdb-view-tab");
        if (!btn) return;
        state.view = btn.dataset.view || "all";
        viewTabs.querySelectorAll(".fdb-view-tab").forEach(function (b) {
          b.classList.toggle("fdb-view-tab-active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        render();
      });
    }
  }

  // ── Inject enhanced toolbar HTML ─────────────────────────────
  function injectToolbarExtras() {
    var screen = document.getElementById("screen-formulas");
    if (!screen) return;

    // Stats bar
    if (!document.getElementById("fdb-stats-bar")) {
      var statsBar = document.createElement("div");
      statsBar.id = "fdb-stats-bar";
      statsBar.className = "fdb-stats-bar";
      statsBar.setAttribute("aria-live", "polite");
      var toolbar = screen.querySelector(".formulas-toolbar");
      if (toolbar) toolbar.parentNode.insertBefore(statsBar, toolbar);
    }

    // View tabs
    if (!document.getElementById("fdb-view-tabs")) {
      var tabs = document.createElement("div");
      tabs.id = "fdb-view-tabs";
      tabs.className = "fdb-view-tabs";
      tabs.setAttribute("role", "tablist");
      tabs.setAttribute("aria-label", "Формулалар көрінісі");
      tabs.innerHTML =
        "<button class='fdb-view-tab fdb-view-tab-active' data-view='all' role='tab' aria-selected='true' data-codebox-id='fdb-tab-all'>" +
          "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><line x1='19' y1='5' x2='5' y2='19'/><circle cx='6.5' cy='6.5' r='2.5'/><circle cx='17.5' cy='17.5' r='2.5'/></svg>" +
          "<span>Барлық формулалар</span>" +
        "</button>" +
        "<button class='fdb-view-tab' data-view='bookmarks' role='tab' aria-selected='false' data-codebox-id='fdb-tab-bookmarks'>" +
          "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/></svg>" +
          "<span>Бетбелгілер</span>" +
        "</button>" +
        "<button class='fdb-view-tab' data-view='collection' role='tab' aria-selected='false' data-codebox-id='fdb-tab-collection'>" +
          "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'/></svg>" +
          "<span>Менің жинағым</span>" +
        "</button>";

      var toolbar = screen.querySelector(".formulas-toolbar");
      if (toolbar) toolbar.parentNode.insertBefore(tabs, toolbar);
    }
  }

  // ── Public API ────────────────────────────────────────────────
  window.FormulasModule = {
    onEnter: async function () {
      injectToolbarExtras();
      bindToolbar();
      bindGridEvents();
      await loadSaved();
      render();
    }
  };

})();
