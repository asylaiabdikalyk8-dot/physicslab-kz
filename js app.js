(function () {
  "use strict";

  // ── Screen registry ──────────────────────────────────────────
  const SCREENS = ["auth", "dashboard", "theory", "topic", "formulas", "problems", "lab", "lab_upload", "test", "progress"];
  const SCREEN_LABELS = {
    dashboard: "Басты бет",
    theory: "Физика теориясы",
    topic: "Тақырып",
    formulas: "Формулалар жинағы",
    problems: "Есептер шығару",
    lab: "Виртуалды зертхана",
    lab_upload: "Зертханалық жұмыс",
    test: "Тест",
    progress: "Менің жетістіктерім"
  };

  let currentScreen = "auth";
  let currentUser = null;
  let readTopicIds = new Set();

  // ── Study time tracking ───────────────────────────────────────
  let screenEnterTime = null;
  let activityChart = null;
  let activityPeriod = "week";

  function recordScreenTime(screenId) {
    if (!window.CodeBoxData) return;
    if (!screenId || screenId === "auth") return;
    const now = Date.now();
    const minutes = screenEnterTime ? Math.round((now - screenEnterTime) / 60000) : 0;
    if (minutes > 0 && minutes < 480) {
      // Save study session
      window.CodeBoxData.save(
        { screen: screenId, minutes: minutes, date: new Date().toISOString().slice(0, 10), when: now },
        { kind: "study_session", public: false }
      ).catch(function () {});
    }
    screenEnterTime = now;
  }

  // ── Show / hide screens ───────────────────────────────────────
  function showScreen(id) {
    // Record time spent on previous screen
    if (currentScreen && currentScreen !== "auth" && currentScreen !== id) {
      recordScreenTime(currentScreen);
    }

    SCREENS.forEach(function (s) {
      const el = document.getElementById("screen-" + s);
      if (el) el.hidden = (s !== id);
    });
    currentScreen = id;
    screenEnterTime = Date.now();

    const appShell = document.getElementById("app-shell");
    const authScreen = document.getElementById("screen-auth");
    if (id === "auth") {
      appShell.hidden = true;
      authScreen.hidden = false;
    } else {
      appShell.hidden = false;
      authScreen.hidden = true;
      updateNavActive(id);
      const label = document.getElementById("topbar-screen-label");
      if (label) label.textContent = SCREEN_LABELS[id] || "";
      onScreenEnter(id);
    }

    const sidebar = document.getElementById("sidebar");
    if (sidebar && window.innerWidth < 768) {
      sidebar.classList.remove("sidebar-open");
      const toggleBtn = document.getElementById("sidebar-toggle-btn");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    }
  }

  function updateNavActive(id) {
    document.querySelectorAll(".nav-item").forEach(function (btn) {
      const active = btn.dataset.screen === id;
      btn.classList.toggle("active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
  }

  function onScreenEnter(id) {
    if (id === "dashboard") renderDashboard();
    if (id === "theory") renderTheory();
    if (id === "formulas") {
      if (window.FormulasModule) {
        window.FormulasModule.onEnter();
      } else {
        renderFormulas();
      }
    }
    if (id === "progress") renderProgress();
    if (id === "test") renderTestHistory();
    if (id === "lab") {
      if (window.LabModule) window.LabModule.onEnter();
    }
    if (id === "problems") {
      if (window.ProblemsModule) window.ProblemsModule.onEnter();
    }
    if (id === "lab_upload") {
      if (window.LabReportModule) window.LabReportModule.onEnter();
    }
  }

  // ── Auth ──────────────────────────────────────────────────────
  function initAuth() {
    const tabSignin = document.getElementById("auth-tab-signin");
    const tabSignup = document.getElementById("auth-tab-signup");
    const formSignin = document.getElementById("auth-form-signin");
    const formSignup = document.getElementById("auth-form-signup");

    function switchTab(which) {
      const isSignin = which === "signin";
      formSignin.hidden = !isSignin;
      formSignup.hidden = isSignin;
      tabSignin.classList.toggle("active", isSignin);
      tabSignup.classList.toggle("active", !isSignin);
      tabSignin.setAttribute("aria-selected", String(isSignin));
      tabSignup.setAttribute("aria-selected", String(!isSignin));
    }

    tabSignin.addEventListener("click", function () { switchTab("signin"); });
    tabSignup.addEventListener("click", function () { switchTab("signup"); });

    function showAuthError(id, msg) {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = msg;
      el.hidden = !msg;
    }

    formSignin.addEventListener("submit", async function (e) {
      e.preventDefault();
      showAuthError("auth-signin-error", "");
      const btn = document.getElementById("auth-signin-submit");
      btn.disabled = true;
      btn.textContent = "Жүктелуде...";
      try {
        const res = await window.CodeBoxAuth.login({
          username: document.getElementById("auth-signin-username").value.trim(),
          password: document.getElementById("auth-signin-password").value
        });
        if (!res.ok) {
          showAuthError("auth-signin-error", res.reason || "Кіру мүмкін болмады.");
        } else {
          currentUser = window.CodeBoxAuth.currentUser();
          onLogin();
        }
      } catch (err) {
        showAuthError("auth-signin-error", "Желі қатесі. Қайталап көріңіз.");
      } finally {
        btn.disabled = false;
        btn.textContent = "Кіру";
      }
    });

    formSignup.addEventListener("submit", async function (e) {
      e.preventDefault();
      showAuthError("auth-signup-error", "");
      const btn = document.getElementById("auth-signup-submit");
      const displayName = document.getElementById("auth-signup-displayname").value.trim();
      const username = document.getElementById("auth-signup-username").value.trim();
      const password = document.getElementById("auth-signup-password").value;
      if (!displayName) {
        showAuthError("auth-signup-error", "Толық аты-жөніңізді енгізіңіз.");
        return;
      }
      btn.disabled = true;
      btn.textContent = "Тіркелуде...";
      try {
        const res = await window.CodeBoxAuth.register({
          username: username,
          password: password,
          profile: { displayName: displayName }
        });
        if (!res.ok) {
          showAuthError("auth-signup-error", res.reason || "Тіркелу мүмкін болмады.");
        } else {
          currentUser = window.CodeBoxAuth.currentUser();
          onLogin();
        }
      } catch (err) {
        showAuthError("auth-signup-error", "Желі қатесі. Қайталап көріңіз.");
      } finally {
        btn.disabled = false;
        btn.textContent = "Тіркелу";
      }
    });

    if (window.CodeBoxAuth) {
      window.CodeBoxAuth.onChange(function (user) {
        if (user) { currentUser = user; onLogin(); }
      });
    }
  }

  function onLogin() {
    currentUser = window.CodeBoxAuth ? window.CodeBoxAuth.currentUser() : null;
    const displayName = (currentUser && currentUser.profile && currentUser.profile.displayName)
      ? currentUser.profile.displayName
      : (currentUser && currentUser.username ? currentUser.username : "Оқушы");

    const sidebarUsername = document.getElementById("sidebar-username");
    if (sidebarUsername) sidebarUsername.textContent = displayName;
    const avatar = document.getElementById("sidebar-avatar");
    if (avatar) avatar.textContent = displayName.charAt(0).toUpperCase();

    loadReadTopics().then(function () { showScreen("dashboard"); });
  }

  async function loadReadTopics() {
    if (!window.CodeBoxData) return;
    try {
      const docs = await window.CodeBoxData.find({ kind: "topic_read", scope: "mine" });
      readTopicIds = new Set(docs.map(function (d) { return d.value.topicId; }));
    } catch (e) { readTopicIds = new Set(); }
  }

  // ── Logout ────────────────────────────────────────────────────
  document.getElementById("btn-logout").addEventListener("click", async function () {
    recordScreenTime(currentScreen);
    if (window.CodeBoxAuth) {
      try { await window.CodeBoxAuth.logout(); } catch (e) {}
    }
    currentUser = null;
    readTopicIds = new Set();
    showScreen("auth");
    showToast("Жүйеден шықтыңыз.", "info");
  });

  // ── Sidebar toggle ────────────────────────────────────────────
  const sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
  const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
  const sidebar = document.getElementById("sidebar");

  sidebarToggleBtn.addEventListener("click", function () {
    const open = sidebar.classList.toggle("sidebar-open");
    sidebarToggleBtn.setAttribute("aria-expanded", String(open));
  });
  sidebarCloseBtn.addEventListener("click", function () {
    sidebar.classList.remove("sidebar-open");
    sidebarToggleBtn.setAttribute("aria-expanded", "false");
  });

  // ── Nav items ─────────────────────────────────────────────────
  document.querySelectorAll(".nav-item[data-screen]").forEach(function (btn) {
    btn.addEventListener("click", function () { showScreen(btn.dataset.screen); });
  });

  // ── Quick nav cards ───────────────────────────────────────────
  document.querySelectorAll(".quick-card[data-screen]").forEach(function (btn) {
    btn.addEventListener("click", function () { showScreen(btn.dataset.screen); });
  });

  // ── Theme toggle ──────────────────────────────────────────────
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const moonIcon = document.getElementById("theme-icon-moon");
  const sunIcon = document.getElementById("theme-icon-sun");
  let isDark = true;

  themeToggleBtn.addEventListener("click", function () {
    isDark = !isDark;
    document.body.classList.toggle("light-mode", !isDark);
    moonIcon.hidden = !isDark;
    sunIcon.hidden = isDark;
  });

  // ── Toast ─────────────────────────────────────────────────────
  window.showToast = function (message, type) {
    type = type || "info";
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast toast-" + type;
    toast.setAttribute("role", "status");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 3500);
  };

  // ── Dashboard ─────────────────────────────────────────────────
  async function renderDashboard() {
    updateDashGreeting();
    loadDashStats();
    loadRecentTopics();
    loadDailyChallenge();
  }

  function updateDashGreeting() {
    const el = document.getElementById("dash-greeting");
    if (!el) return;
    const hour = new Date().getHours();
    let greeting = "Қайырлы күн";
    if (hour < 12) greeting = "Қайырлы таң";
    else if (hour >= 18) greeting = "Қайырлы кеш";
    const displayName = currentUser && currentUser.profile && currentUser.profile.displayName
      ? currentUser.profile.displayName
      : (currentUser && currentUser.username ? currentUser.username : "Оқушы");
    el.textContent = greeting + ", " + displayName + "!";
  }

  async function loadDashStats() {
    if (!window.CodeBoxData) return;
    try {
      const [topicDocs, problemDocs, labDocs, testDocs] = await Promise.all([
        window.CodeBoxData.find({ kind: "topic_read", scope: "mine" }),
        window.CodeBoxData.find({ kind: "problem_solved", scope: "mine" }),
        window.CodeBoxData.find({ kind: "lab_done", scope: "mine" }),
        window.CodeBoxData.find({ kind: "test_result", scope: "mine" })
      ]);
      const statTopics = document.getElementById("stat-topics");
      const statProblems = document.getElementById("stat-problems");
      const statLabs = document.getElementById("stat-labs");
      const statTests = document.getElementById("stat-tests");
      if (statTopics) statTopics.textContent = String(topicDocs.length);
      if (statProblems) statProblems.textContent = String(problemDocs.length);
      if (statLabs) statLabs.textContent = String(labDocs.length);
      if (statTests) statTests.textContent = String(testDocs.length);
    } catch (err) { console.warn("Dashboard stats error:", err); }
  }

  async function loadRecentTopics() {
    const container = document.getElementById("recent-topics-list");
    if (!container || !window.CodeBoxData) return;
    try {
      const docs = await window.CodeBoxData.find({ kind: "topic_read", scope: "mine", sort: "created_when", order: "desc", limit: 5 });
      if (!docs.length) return;
      container.innerHTML = "";
      docs.forEach(function (doc) {
        const v = doc.value;
        const btn = document.createElement("button");
        btn.className = "recent-topic-item";
        btn.innerHTML = "<span class='recent-topic-module'>" + escHtml(v.moduleName || "") + "</span>" +
          "<span class='recent-topic-name'>" + escHtml(v.topicName || "") + "</span>";
        btn.addEventListener("click", function () { openTopic(v.moduleId, v.topicId); });
        container.appendChild(btn);
      });
    } catch (err) { console.warn("Recent topics error:", err); }
  }

  async function loadDailyChallenge() {
    const el = document.getElementById("daily-challenge-text");
    if (!el) return;
    if (!window.PHYSICS_CONTENT) { el.textContent = "Контент жүктелмеді."; return; }
    const allProblems = [];
    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      (mod.problems || []).forEach(function (p) { allProblems.push(p); });
    });
    if (!allProblems.length) { el.textContent = "Есеп жоқ."; return; }
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const idx = seed % allProblems.length;
    el.textContent = allProblems[idx].question || "Бүгінгі сұрақ жоқ.";
  }

  // ── Theory ────────────────────────────────────────────────────
  let theorySearch = "";

  function renderTheory() {
    renderTheorySearch();
    renderModulesGrid();
  }

  function renderTheorySearch() {
    const header = document.querySelector("#screen-theory .screen-header");
    if (!header || document.getElementById("theory-search-box")) return;

    const searchWrap = document.createElement("div");
    searchWrap.className = "theory-search-wrap";
    searchWrap.id = "theory-search-box";
    searchWrap.innerHTML =
      "<div class='search-box' style='max-width:480px;margin-top:var(--space-4)'>"
      + "<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='search-icon' aria-hidden='true'><circle cx='11' cy='11' r='8'/><line x1='21' y1='21' x2='16.65' y2='16.65'/></svg>"
      + "<label for='theory-search-input' class='sr-only'>Тақырып іздеу</label>"
      + "<input id='theory-search-input' type='search' placeholder='Тақырып немесе модуль іздеу...' class='search-input' aria-label='Тақырып іздеу'>"
      + "</div>";
    header.appendChild(searchWrap);

    const inp = document.getElementById("theory-search-input");
    if (inp) {
      inp.addEventListener("input", function () {
        theorySearch = inp.value.trim().toLowerCase();
        renderModulesGrid();
      });
    }
  }

  function renderModulesGrid() {
    const grid = document.getElementById("modules-grid");
    if (!grid || !window.PHYSICS_CONTENT) return;
    grid.innerHTML = "";

    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      const filteredTopics = (mod.topics || []).filter(function (t) {
        if (!theorySearch) return true;
        return t.name.toLowerCase().includes(theorySearch) ||
          mod.name.toLowerCase().includes(theorySearch);
      });

      if (theorySearch && filteredTopics.length === 0) return;

      const doneCount = (mod.topics || []).filter(function (t) { return readTopicIds.has(t.id); }).length;
      const totalCount = (mod.topics || []).length;
      const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

      const card = document.createElement("div");
      card.className = "module-card";
      card.setAttribute("role", "listitem");

      const colorMap = { blue: "var(--primary)", red: "var(--danger)", yellow: "var(--amber)", teal: "var(--teal)", purple: "var(--purple)", pink: "var(--pink)", orange: "var(--warning)", indigo: "var(--purple)" };
      const accentColor = colorMap[mod.color] || "var(--primary)";

      card.innerHTML =
        "<div class='module-card-header'>"
        + "<div class='module-number' style='background:" + accentColor + "20;color:" + accentColor + "'>" + escHtml(mod.icon || "?") + "</div>"
        + "<div class='module-meta'>"
        + "<h2 class='module-title'>" + escHtml(mod.name) + "</h2>"
        + "<span class='module-topic-count'>" + doneCount + " / " + totalCount + " тақырып</span>"
        + "</div>"
        + "</div>"
        + "<div class='module-progress-mini'>"
        + "<div class='module-progress-mini-bar' style='width:" + pct + "%;background:" + accentColor + "'></div>"
        + "</div>"
        + "<p class='module-desc'>" + escHtml(mod.description) + "</p>"
        + "<div class='module-topics-list'></div>";

      const topicsList = card.querySelector(".module-topics-list");
      const topicsToShow = theorySearch ? filteredTopics : (mod.topics || []);
      topicsToShow.forEach(function (topic) {
        const isDone = readTopicIds.has(topic.id);
        const btn = document.createElement("button");
        btn.className = "module-topic-btn" + (isDone ? " completed" : "");
        btn.setAttribute("aria-label", topic.name + (isDone ? " — оқылды" : ""));
        btn.innerHTML =
          "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'>"
          + (isDone
            ? "<polyline points='20 6 9 17 4 12'/>"
            : "<circle cx='12' cy='12' r='10'/><line x1='12' y1='8' x2='12' y2='12'/><line x1='12' y1='16' x2='12.01' y2='16'/>"
          )
          + "</svg>"
          + "<span>" + escHtml(topic.name) + "</span>";
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          openTopic(mod.id, topic.id);
        });
        topicsList.appendChild(btn);
      });

      grid.appendChild(card);
    });

    if (theorySearch && grid.children.length === 0) {
      grid.innerHTML = "<div class='empty-state'><p>\"" + escHtml(theorySearch) + "\" бойынша тақырып табылмады.</p></div>";
    }
  }

  function openTopic(moduleId, topicId) {
    if (!window.PHYSICS_CONTENT) return;
    const mod = window.PHYSICS_CONTENT.modules.find(function (m) { return m.id === moduleId; });
    if (!mod) return;
    const topic = (mod.topics || []).find(function (t) { return t.id === topicId; });
    if (!topic) return;

    const content = document.getElementById("topic-content");
    if (!content) return;

    const allTopics = [];
    window.PHYSICS_CONTENT.modules.forEach(function (m) {
      (m.topics || []).forEach(function (t) { allTopics.push({ moduleId: m.id, moduleName: m.name, topicId: t.id, topicName: t.name }); });
    });
    const curIdx = allTopics.findIndex(function (x) { return x.moduleId === moduleId && x.topicId === topicId; });
    const prevItem = curIdx > 0 ? allTopics[curIdx - 1] : null;
    const nextItem = curIdx < allTopics.length - 1 ? allTopics[curIdx + 1] : null;

    const isDone = readTopicIds.has(topicId);

    let html = "<div class='topic-header'>"
      + "<div class='topic-module-tag'>" + escHtml(mod.name) + "</div>"
      + "<h1 class='topic-title'>" + escHtml(topic.name) + "</h1>"
      + "<p class='topic-intro'>" + escHtml(topic.intro || "") + "</p>"
      + "<div class='topic-header-actions'>"
      + "<button class='btn btn-" + (isDone ? "secondary" : "primary") + "' id='topic-mark-done-btn' data-module-id='" + escHtml(moduleId) + "' data-topic-id='" + escHtml(topicId) + "'>"
      + (isDone
        ? "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polyline points='20 6 9 17 4 12'/></svg><span>Оқылды</span>"
        : "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><circle cx='12' cy='12' r='10'/><line x1='12' y1='8' x2='12' y2='12'/><line x1='12' y1='16' x2='12.01' y2='16'/></svg><span>Оқылды деп белгілеу</span>"
      )
      + "</button>"
      + "</div>"
      + "</div>";

    if (topic.theory) {
      html += topic.theory;
    }

    if (topic.formulas && topic.formulas.length) {
      html += "<div class='topic-section'><h2>Негізгі формулалар</h2><div class='topic-formulas-list'>";
      topic.formulas.forEach(function (f) {
        html += "<div class='topic-formula-item'>"
          + "<div class='formula-latex'>\\[" + f.latex + "\\]</div>"
          + "<div class='formula-desc'>" + escHtml(f.description) + "</div>"
          + "</div>";
      });
      html += "</div></div>";
    }

    html += "<div class='topic-nav-row'>";
    if (prevItem) {
      html += "<button class='btn btn-secondary topic-nav-btn' data-module-id='" + escHtml(prevItem.moduleId) + "' data-topic-id='" + escHtml(prevItem.topicId) + "'>"
        + "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><line x1='19' y1='12' x2='5' y2='12'/><polyline points='12 19 5 12 12 5'/></svg>"
        + "<span>" + escHtml(prevItem.topicName) + "</span></button>";
    } else {
      html += "<span></span>";
    }
    if (nextItem) {
      html += "<button class='btn btn-primary topic-nav-btn' data-module-id='" + escHtml(nextItem.moduleId) + "' data-topic-id='" + escHtml(nextItem.topicId) + "'>"
        + "<span>" + escHtml(nextItem.topicName) + "</span>"
        + "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><line x1='5' y1='12' x2='19' y2='12'/><polyline points='12 5 19 12 12 19'/></svg>"
        + "</button>";
    }
    html += "</div>";

    content.innerHTML = html;

    const markBtn = document.getElementById("topic-mark-done-btn");
    if (markBtn) {
      markBtn.addEventListener("click", function () {
        markTopicDone(moduleId, mod.name, topicId, topic.name);
      });
    }

    content.querySelectorAll(".topic-nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openTopic(btn.dataset.moduleId, btn.dataset.topicId);
      });
    });

    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(content, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }

    showScreen("topic");
    recordTopicRead(mod, topic);
  }

  async function markTopicDone(moduleId, moduleName, topicId, topicName) {
    readTopicIds.add(topicId);
    showToast("\"" + topicName + "\" оқылды деп белгіленді!", "success");
    const markBtn = document.getElementById("topic-mark-done-btn");
    if (markBtn) {
      markBtn.className = "btn btn-secondary";
      markBtn.innerHTML = "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polyline points='20 6 9 17 4 12'/></svg><span>Оқылды</span>";
    }
    if (!window.CodeBoxData) return;
    try {
      await window.CodeBoxData.save(
        { moduleId: moduleId, moduleName: moduleName, topicId: topicId, topicName: topicName, when: Date.now() },
        { kind: "topic_read", public: false }
      );
    } catch (e) { console.warn("markTopicDone save failed:", e); }
  }

  window.AppRouter = { openTopic: openTopic };

  async function recordTopicRead(mod, topic) {
    if (!window.CodeBoxData) return;
    try {
      await window.CodeBoxData.save(
        { moduleId: mod.id, moduleName: mod.name, topicId: topic.id, topicName: topic.name, when: Date.now() },
        { kind: "topic_read", public: false }
      );
    } catch (e) {}
  }

  document.getElementById("topic-back-btn").addEventListener("click", function () {
    showScreen("theory");
  });

  // ── Formulas ──────────────────────────────────────────────────
  let formulaFilter = "all";
  let formulaSearch = "";
  let bookmarkedFormulas = new Set();

  async function loadBookmarks() {
    if (!window.CodeBoxData) return;
    try {
      const docs = await window.CodeBoxData.find({ kind: "formula_bookmark", scope: "mine" });
      bookmarkedFormulas = new Set(docs.map(function (d) { return d.value.formulaId; }));
    } catch (e) {}
  }

  async function renderFormulas() {
    await loadBookmarks();
    applyFormulaFilter();
  }

  function applyFormulaFilter() {
    const grid = document.getElementById("formulas-grid");
    if (!grid || !window.PHYSICS_CONTENT) return;
    const allFormulas = [];
    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      (mod.formulas || []).forEach(function (f) {
        allFormulas.push(Object.assign({}, f, { moduleId: mod.id, moduleName: mod.name }));
      });
    });
    const filtered = allFormulas.filter(function (f) {
      const matchFilter = formulaFilter === "all" || f.moduleId === formulaFilter;
      const q = formulaSearch.toLowerCase();
      const matchSearch = !q ||
        (f.name && f.name.toLowerCase().includes(q)) ||
        (f.description && f.description.toLowerCase().includes(q)) ||
        (f.latex && f.latex.toLowerCase().includes(q));
      return matchFilter && matchSearch;
    });

    grid.innerHTML = "";
    if (!filtered.length) {
      grid.innerHTML = "<div class='empty-state'><p>Формула табылмады.</p></div>";
      return;
    }
    filtered.forEach(function (f) {
      const card = document.createElement("div");
      card.className = "formula-card";
      card.setAttribute("role", "listitem");
      const isBookmarked = bookmarkedFormulas.has(f.id);
      card.innerHTML =
        "<div class='formula-card-header'>"
        + "<span class='formula-module-tag'>" + escHtml(f.moduleName) + "</span>"
        + "<button class='formula-bookmark-btn" + (isBookmarked ? " bookmarked" : "") + "' data-formula-id='" + escHtml(f.id) + "' aria-label='" + (isBookmarked ? "Бетбелгіден алу" : "Бетбелгі қою") + "' aria-pressed='" + String(isBookmarked) + "'>"
        + "<svg width='16' height='16' viewBox='0 0 24 24' fill='" + (isBookmarked ? "currentColor" : "none") + "' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'/></svg>"
        + "</button>"
        + "</div>"
        + "<div class='formula-name'>" + escHtml(f.name) + "</div>"
        + "<div class='formula-latex-display'>\\[" + f.latex + "\\]</div>"
        + "<div class='formula-description'>" + escHtml(f.description) + "</div>";

      const bookmarkBtn = card.querySelector(".formula-bookmark-btn");
      bookmarkBtn.addEventListener("click", function () { toggleBookmark(f.id, bookmarkBtn); });
      grid.appendChild(card);
    });

    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(grid, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }
  }

  async function toggleBookmark(formulaId, btn) {
    if (!window.CodeBoxData) return;
    const isNowBookmarked = bookmarkedFormulas.has(formulaId);
    if (isNowBookmarked) {
      bookmarkedFormulas.delete(formulaId);
      btn.classList.remove("bookmarked");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "Бетбелгі қою");
      btn.querySelector("svg").setAttribute("fill", "none");
      showToast("Бетбелгіден алынды.", "info");
      try {
        const docs = await window.CodeBoxData.find({ kind: "formula_bookmark", scope: "mine" });
        const match = docs.find(function (d) { return d.value.formulaId === formulaId; });
        if (match) await window.CodeBoxData.delete(match.id);
      } catch (e) {}
    } else {
      bookmarkedFormulas.add(formulaId);
      btn.classList.add("bookmarked");
      btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("aria-label", "Бетбелгіден алу");
      btn.querySelector("svg").setAttribute("fill", "currentColor");
      showToast("Бетбелгі қойылды!", "success");
      try {
        await window.CodeBoxData.save({ formulaId: formulaId }, { kind: "formula_bookmark", public: false });
      } catch (e) {}
    }
  }

  const formulaSearchInput = document.getElementById("formula-search");
  if (formulaSearchInput) {
    formulaSearchInput.addEventListener("input", function () {
      formulaSearch = formulaSearchInput.value;
      applyFormulaFilter();
    });
  }

  const filterChips = document.getElementById("formula-filter-chips");
  if (filterChips) {
    filterChips.addEventListener("click", function (e) {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      formulaFilter = chip.dataset.filter || "all";
      filterChips.querySelectorAll(".chip").forEach(function (c) {
        c.classList.toggle("chip-active", c === chip);
      });
      applyFormulaFilter();
    });
  }

  // ── Progress ──────────────────────────────────────────────────
  async function renderProgress() {
    if (!window.CodeBoxData || !window.PHYSICS_CONTENT) return;

    // Show loading, hide content
    const loadingEl = document.getElementById("progress-loading");
    const contentEl = document.getElementById("progress-content");
    if (loadingEl) loadingEl.hidden = false;
    if (contentEl) contentEl.hidden = true;

    try {
      const [topicDocs, problemDocs, labDocs, testDocs, formulaDocs, reportDocs, sessionDocs] = await Promise.all([
        window.CodeBoxData.find({ kind: "topic_read", scope: "mine" }),
        window.CodeBoxData.find({ kind: "problem_solved", scope: "mine" }),
        window.CodeBoxData.find({ kind: "lab_done", scope: "mine" }),
        window.CodeBoxData.find({ kind: "test_result", scope: "mine", sort: "created_when", order: "desc", limit: 100 }),
        window.CodeBoxData.find({ kind: "formula_bookmark", scope: "mine" }),
        window.CodeBoxData.find({ kind: "lab_report_completed", scope: "mine" }),
        window.CodeBoxData.find({ kind: "study_session", scope: "mine", sort: "created_when", order: "desc", limit: 200 })
      ]);

      // Deduplicate topic reads by topicId (keep unique)
      const readIds = new Set(topicDocs.map(function (d) { return d.value.topicId; }));

      const totalTopics = window.PHYSICS_CONTENT.modules.reduce(function (acc, m) { return acc + (m.topics ? m.topics.length : 0); }, 0);
      const pct = totalTopics > 0 ? Math.round((readIds.size / totalTopics) * 100) : 0;

      // Total study time
      const totalMinutes = sessionDocs.reduce(function (acc, d) { return acc + (d.value.minutes || 0); }, 0);
      const timeStr = totalMinutes >= 60
        ? Math.floor(totalMinutes / 60) + " сағ " + (totalMinutes % 60) + " мин"
        : totalMinutes + " мин";

      // Completed modules (all topics read)
      let modulesDone = 0;
      window.PHYSICS_CONTENT.modules.forEach(function (mod) {
        const allDone = (mod.topics || []).every(function (t) { return readIds.has(t.id); });
        if (allDone && mod.topics && mod.topics.length > 0) modulesDone++;
      });

      // Average test score
      let avgScore = "—";
      if (testDocs.length) {
        const sum = testDocs.reduce(function (acc, d) { return acc + (d.value.pct || 0); }, 0);
        avgScore = Math.round(sum / testDocs.length) + "%";
      }

      // ── Update overview stats ──────────────────────────────────
      setEl("prog-topics-val", String(readIds.size));
      setEl("prog-problems-val", String(problemDocs.length));
      setEl("prog-labs-val", String(labDocs.length));
      setEl("prog-tests-val", String(testDocs.length));
      setEl("prog-formulas-val", String(formulaDocs.length));
      setEl("prog-time-val", timeStr);

      // Ring
      setEl("progress-pct", pct + "%");
      const ring = document.getElementById("progress-ring-circle");
      if (ring) {
        const circumference = 364;
        ring.style.strokeDashoffset = String(circumference - (pct / 100) * circumference);
      }

      setEl("progress-topics-count", readIds.size + " / " + totalTopics);
      setEl("progress-problems-count", String(problemDocs.length));
      setEl("progress-tests-count", String(testDocs.length));
      setEl("progress-avg-score", avgScore);
      setEl("progress-reports-count", String(reportDocs.length));
      setEl("progress-modules-done", modulesDone + " / " + window.PHYSICS_CONTENT.modules.length);

      // ── Module progress bars ───────────────────────────────────
      renderModuleProgress(readIds);

      // ── Activity chart ─────────────────────────────────────────
      renderActivityChart(sessionDocs, topicDocs, testDocs, activityPeriod);

      // ── Weak topics ────────────────────────────────────────────
      renderWeakTopics(readIds, testDocs);

      // ── Review suggestions ─────────────────────────────────────
      renderReviewSuggestions(readIds, testDocs);

      // ── Personal study plan ────────────────────────────────────
      renderStudyPlan(readIds, testDocs);

      // ── Badges ────────────────────────────────────────────────
      renderBadges(readIds.size, problemDocs.length, testDocs, labDocs.length, formulaDocs.length, reportDocs.length, modulesDone);

      // ── Test history ───────────────────────────────────────────
      renderProgressTestHistory(testDocs);

    } catch (err) {
      console.warn("Progress render error:", err);
    } finally {
      if (loadingEl) loadingEl.hidden = true;
      if (contentEl) contentEl.hidden = false;
    }
  }

  function setEl(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderModuleProgress(readIds) {
    const list = document.getElementById("module-progress-list");
    if (!list || !window.PHYSICS_CONTENT) return;
    list.innerHTML = "";
    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      const total = mod.topics ? mod.topics.length : 0;
      const done = mod.topics ? mod.topics.filter(function (t) { return readIds.has(t.id); }).length : 0;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const isComplete = done === total && total > 0;
      const item = document.createElement("div");
      item.className = "module-progress-item";
      item.setAttribute("role", "listitem");
      item.innerHTML =
        "<div class='module-progress-header'>"
        + "<span class='module-progress-name'>" + escHtml(mod.name) + "</span>"
        + "<span class='module-progress-count'>" + done + " / " + total
        + (isComplete ? " <span style='color:var(--success);font-size:12px'>&#10003; Аяқталды</span>" : "")
        + "</span>"
        + "</div>"
        + "<div class='progress-bar-track' role='progressbar' aria-valuenow='" + pct + "' aria-valuemin='0' aria-valuemax='100' aria-label='" + escHtml(mod.name) + " прогресі'>"
        + "<div class='progress-bar-fill' style='width:" + pct + "%;background:" + (isComplete ? "var(--success)" : "var(--primary)") + "'></div>"
        + "</div>";
      list.appendChild(item);
    });
  }

  function renderActivityChart(sessionDocs, topicDocs, testDocs, period) {
    const canvas = document.getElementById("prog-activity-chart");
    if (!canvas || !window.Chart) return;

    if (activityChart) {
      try { activityChart.destroy(); } catch (e) {}
      activityChart = null;
    }

    const now = new Date();
    let labels = [];
    let studyData = [];
    let topicData = [];

    if (period === "week") {
      // Last 7 days
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().slice(0, 10);
        const dayName = d.toLocaleDateString("kk-KZ", { weekday: "short" });
        labels.push(dayName);
        const mins = sessionDocs.filter(function (s) { return s.value.date === dateStr; })
          .reduce(function (acc, s) { return acc + (s.value.minutes || 0); }, 0);
        studyData.push(mins);
        const topics = topicDocs.filter(function (t) {
          const td = new Date(t.value.when || 0);
          return td.toISOString().slice(0, 10) === dateStr;
        }).length;
        topicData.push(topics);
      }
    } else if (period === "month") {
      // Last 30 days grouped by week
      for (let w = 3; w >= 0; w--) {
        const weekStart = new Date(now);
        weekStart.setDate(weekStart.getDate() - w * 7 - 6);
        const weekEnd = new Date(now);
        weekEnd.setDate(weekEnd.getDate() - w * 7);
        const label = weekStart.toLocaleDateString("kk-KZ", { month: "short", day: "numeric" });
        labels.push(label);
        let mins = 0, topics = 0;
        sessionDocs.forEach(function (s) {
          const sd = new Date(s.value.when || 0);
          if (sd >= weekStart && sd <= weekEnd) mins += (s.value.minutes || 0);
        });
        topicDocs.forEach(function (t) {
          const td = new Date(t.value.when || 0);
          if (td >= weekStart && td <= weekEnd) topics++;
        });
        studyData.push(mins);
        topicData.push(topics);
      }
    } else {
      // All time — by module
      if (window.PHYSICS_CONTENT) {
        window.PHYSICS_CONTENT.modules.forEach(function (mod) {
          labels.push(mod.icon + " " + mod.name.slice(0, 12));
          const done = (mod.topics || []).filter(function (t) {
            return topicDocs.some(function (d) { return d.value.topicId === t.id; });
          }).length;
          topicData.push(done);
          studyData.push(0);
        });
      }
    }

    const isDark = !document.body.classList.contains("light-mode");
    const gridColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    const tickColor = isDark ? "#6b7fa3" : "#64748b";
    const labelColor = isDark ? "#a8b8d8" : "#374151";

    activityChart = new window.Chart(canvas, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: period === "all" ? "Оқылған тақырыптар" : "Оқу уақыты (мин)",
            data: period === "all" ? topicData : studyData,
            backgroundColor: "rgba(96,165,250,0.6)",
            borderColor: "#60a5fa",
            borderWidth: 1,
            borderRadius: 4
          },
          {
            label: "Оқылған тақырыптар",
            data: topicData,
            backgroundColor: "rgba(167,139,250,0.5)",
            borderColor: "#a78bfa",
            borderWidth: 1,
            borderRadius: 4,
            hidden: period === "all"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 300 },
        plugins: {
          legend: { labels: { color: labelColor, font: { size: 11, family: "Inter" } } }
        },
        scales: {
          x: { ticks: { color: tickColor, font: { size: 10 } }, grid: { color: gridColor } },
          y: { ticks: { color: tickColor, font: { size: 10 } }, grid: { color: gridColor }, beginAtZero: true }
        }
      }
    });
  }

  function renderWeakTopics(readIds, testDocs) {
    const container = document.getElementById("progress-weak-topics");
    if (!container || !window.PHYSICS_CONTENT) return;

    // Weak = topics not read + modules with low test scores
    const weakItems = [];

    // Modules with low average test score
    const moduleScores = {};
    testDocs.forEach(function (d) {
      const mod = d.value.module || "";
      if (!moduleScores[mod]) moduleScores[mod] = { sum: 0, count: 0 };
      moduleScores[mod].sum += (d.value.pct || 0);
      moduleScores[mod].count++;
    });

    // Unread topics in modules with low scores or simply unread
    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      const unread = (mod.topics || []).filter(function (t) { return !readIds.has(t.id); });
      const score = moduleScores[mod.name] ? Math.round(moduleScores[mod.name].sum / moduleScores[mod.name].count) : null;
      const isLowScore = score !== null && score < 60;

      if (isLowScore) {
        weakItems.push({
          type: "module",
          label: mod.name,
          detail: "Тест нәтижесі: " + score + "% — жақсарту қажет",
          moduleId: mod.id,
          topicId: mod.topics && mod.topics[0] ? mod.topics[0].id : null,
          severity: "danger"
        });
      }

      if (unread.length > 0 && unread.length === (mod.topics || []).length) {
        weakItems.push({
          type: "module_unread",
          label: mod.name,
          detail: "Барлық " + unread.length + " тақырып оқылмаған",
          moduleId: mod.id,
          topicId: mod.topics && mod.topics[0] ? mod.topics[0].id : null,
          severity: "danger"
        });
      } else if (unread.length > 0) {
        unread.slice(0, 2).forEach(function (t) {
          weakItems.push({
            type: "topic",
            label: t.name,
            detail: mod.name + " — оқылмаған",
            moduleId: mod.id,
            topicId: t.id,
            severity: "warning"
          });
        });
      }
    });

    if (!weakItems.length) {
      container.innerHTML = "<div class='empty-state'><svg width='36' height='36' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' class='icon empty-icon' aria-hidden='true'><polyline points='20 6 9 17 4 12'/></svg><p>Тамаша! Барлық тақырыптар оқылған немесе тест нәтижелері жақсы.</p></div>";
      return;
    }

    const list = document.createElement("div");
    list.className = "prog-topic-list";
    weakItems.slice(0, 8).forEach(function (item) {
      const btn = document.createElement("button");
      btn.className = "prog-topic-item weak";
      btn.setAttribute("aria-label", item.label);
      btn.innerHTML =
        "<span class='prog-topic-badge prog-badge-" + (item.severity === "danger" ? "danger" : "warning") + "'>" +
        (item.severity === "danger" ? "Әлсіз" : "Оқылмаған") + "</span>" +
        "<div style='flex:1;min-width:0'><div style='font-weight:700;font-size:14px'>" + escHtml(item.label) + "</div>" +
        "<div style='font-size:12px;color:var(--text-muted)'>" + escHtml(item.detail) + "</div></div>" +
        "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polyline points='9 18 15 12 9 6'/></svg>";
      if (item.moduleId && item.topicId) {
        btn.addEventListener("click", function () { openTopic(item.moduleId, item.topicId); });
      }
      list.appendChild(btn);
    });
    container.innerHTML = "";
    container.appendChild(list);
  }

  function renderReviewSuggestions(readIds, testDocs) {
    const container = document.getElementById("progress-review-suggestions");
    if (!container || !window.PHYSICS_CONTENT) return;

    const suggestions = [];

    // Topics read more than 7 days ago — suggest review
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    // We don't have per-topic timestamps easily, so suggest based on modules with low test scores
    const moduleScores = {};
    testDocs.forEach(function (d) {
      const mod = d.value.module || "";
      if (!moduleScores[mod]) moduleScores[mod] = { sum: 0, count: 0, lastWhen: 0 };
      moduleScores[mod].sum += (d.value.pct || 0);
      moduleScores[mod].count++;
      if ((d.value.when || 0) > moduleScores[mod].lastWhen) moduleScores[mod].lastWhen = d.value.when || 0;
    });

    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      const score = moduleScores[mod.name];
      const readCount = (mod.topics || []).filter(function (t) { return readIds.has(t.id); }).length;
      const total = (mod.topics || []).length;

      if (readCount > 0 && score) {
        const avg = Math.round(score.sum / score.count);
        const daysSince = Math.floor((Date.now() - score.lastWhen) / (24 * 60 * 60 * 1000));
        if (avg < 70 || daysSince > 14) {
          suggestions.push({
            label: mod.name,
            detail: avg < 70
              ? "Тест нәтижесі " + avg + "% — қайталау ұсынылады"
              : daysSince + " күн бұрын тапсырылды — жаңарту уақыты",
            moduleId: mod.id,
            topicId: mod.topics && mod.topics[0] ? mod.topics[0].id : null
          });
        }
      } else if (readCount > 0 && readCount < total) {
        suggestions.push({
          label: mod.name,
          detail: (total - readCount) + " тақырып қалды — жалғастырыңыз",
          moduleId: mod.id,
          topicId: (mod.topics || []).find(function (t) { return !readIds.has(t.id); }) ?
            (mod.topics || []).find(function (t) { return !readIds.has(t.id); }).id : null
        });
      }
    });

    if (!suggestions.length) {
      container.innerHTML = "<div class='empty-state'><p>Қайталау ұсыныстары жоқ. Жаңа тақырыптарды оқыңыз!</p></div>";
      return;
    }

    const list = document.createElement("div");
    list.className = "prog-topic-list";
    suggestions.slice(0, 6).forEach(function (item) {
      const btn = document.createElement("button");
      btn.className = "prog-topic-item review";
      btn.setAttribute("aria-label", item.label);
      btn.innerHTML =
        "<span class='prog-topic-badge prog-badge-warning'>Қайталау</span>" +
        "<div style='flex:1;min-width:0'><div style='font-weight:700;font-size:14px'>" + escHtml(item.label) + "</div>" +
        "<div style='font-size:12px;color:var(--text-muted)'>" + escHtml(item.detail) + "</div></div>" +
        "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polyline points='9 18 15 12 9 6'/></svg>";
      if (item.moduleId && item.topicId) {
        btn.addEventListener("click", function () { openTopic(item.moduleId, item.topicId); });
      }
      list.appendChild(btn);
    });
    container.innerHTML = "";
    container.appendChild(list);
  }

  function renderStudyPlan(readIds, testDocs) {
    const container = document.getElementById("progress-study-plan");
    if (!container || !window.PHYSICS_CONTENT) return;

    // Build a simple 3-week plan based on unread topics
    const unreadByModule = [];
    window.PHYSICS_CONTENT.modules.forEach(function (mod) {
      const unread = (mod.topics || []).filter(function (t) { return !readIds.has(t.id); });
      if (unread.length > 0) {
        unreadByModule.push({ mod: mod, topics: unread });
      }
    });

    if (!unreadByModule.length) {
      container.innerHTML =
        "<div class='prog-plan-card'>" +
        "<div style='display:flex;align-items:center;gap:var(--space-3);padding:var(--space-4);background:var(--success-dim);border-radius:var(--radius-md);border:1px solid var(--success)'>" +
        "<svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='var(--success)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polyline points='20 6 9 17 4 12'/></svg>" +
        "<div><strong style='color:var(--success)'>Барлық тақырыптар оқылды!</strong><br><span style='font-size:13px;color:var(--text-muted)'>Тесттерді тапсырып, нәтижелеріңізді жақсартыңыз.</span></div>" +
        "</div></div>";
      return;
    }

    // Distribute unread topics across 3 weeks
    const allUnread = [];
    unreadByModule.forEach(function (item) {
      item.topics.forEach(function (t) {
        allUnread.push({ topicName: t.name, topicId: t.id, moduleId: item.mod.id, moduleName: item.mod.name });
      });
    });

    const perWeek = Math.ceil(allUnread.length / 3);
    const weeks = [
      allUnread.slice(0, perWeek),
      allUnread.slice(perWeek, perWeek * 2),
      allUnread.slice(perWeek * 2)
    ];

    const weekLabels = ["1-апта (бүгіннен бастап)", "2-апта", "3-апта"];

    let html = "<div class='prog-plan-card'>";
    weeks.forEach(function (weekTopics, wi) {
      if (!weekTopics.length) return;
      html += "<div class='prog-plan-week'>";
      html += "<div class='prog-plan-week-title'>" + escHtml(weekLabels[wi]) + " — " + weekTopics.length + " тақырып</div>";
      weekTopics.forEach(function (item) {
        html += "<div class='prog-topic-item plan' style='cursor:pointer' data-module-id='" + escHtml(item.moduleId) + "' data-topic-id='" + escHtml(item.topicId) + "'>" +
          "<span class='prog-topic-badge prog-badge-primary'>Жоспар</span>" +
          "<div style='flex:1;min-width:0'><div style='font-weight:600;font-size:13px'>" + escHtml(item.topicName) + "</div>" +
          "<div style='font-size:11px;color:var(--text-muted)'>" + escHtml(item.moduleName) + "</div></div>" +
          "<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><polyline points='9 18 15 12 9 6'/></svg>" +
          "</div>";
      });
      html += "</div>";
    });
    html += "</div>";

    container.innerHTML = html;

    // Bind click events
    container.querySelectorAll(".prog-topic-item[data-module-id]").forEach(function (el) {
      el.addEventListener("click", function () {
        openTopic(el.dataset.moduleId, el.dataset.topicId);
      });
    });
  }

  function renderBadges(topicsRead, problemsSolved, testDocs, labsDone, formulasBookmarked, reportsDone, modulesDone) {
    const badgeItems = document.querySelectorAll(".badge-item");
    const conditions = [
      topicsRead >= 1,                                                    // Алғашқы тақырып
      testDocs.length >= 1,                                               // Тест чемпионы
      labsDone >= 1,                                                      // Зертханашы
      testDocs.some(function (d) { return (d.value.pct || 0) >= 100; }), // Тамаша нәтиже
      problemsSolved >= 10,                                               // Есеп шебері
      formulasBookmarked >= 20,                                           // Формула маманы
      modulesDone >= 1,                                                   // Модуль шебері
      reportsDone >= 1                                                    // Есеп авторы
    ];
    badgeItems.forEach(function (item, i) {
      const iconDiv = item.querySelector(".badge-icon-large");
      if (!iconDiv) return;
      if (conditions[i]) {
        iconDiv.classList.remove("badge-locked");
        iconDiv.classList.add("badge-unlocked");
      } else {
        iconDiv.classList.add("badge-locked");
        iconDiv.classList.remove("badge-unlocked");
      }
    });
  }

  function renderProgressTestHistory(testDocs) {
    const container = document.getElementById("progress-test-history");
    if (!container) return;
    if (!testDocs.length) {
      container.innerHTML = "<div class='empty-state'><p>Тест тарихы жоқ.</p></div>";
      return;
    }
    container.innerHTML = "";
    testDocs.slice(0, 10).forEach(function (doc) {
      const v = doc.value;
      const item = document.createElement("div");
      item.className = "test-history-item";
      const date = new Date(v.when || doc.created_when || Date.now());
      const dateStr = date.toLocaleDateString("kk-KZ");
      const pct = v.pct || 0;
      item.innerHTML =
        "<span class='test-history-date'>" + escHtml(dateStr) + "</span>"
        + "<span class='test-history-module'>" + escHtml(v.module || "Аралас") + "</span>"
        + "<span class='test-history-score test-score-" + scoreClass(pct) + "'>" + pct + "%</span>"
        + "<span class='test-history-detail'>" + (v.correct || 0) + " / " + (v.total || 0) + "</span>";
      container.appendChild(item);
    });
  }

  function scoreClass(pct) {
    if (pct >= 80) return "good";
    if (pct >= 50) return "mid";
    return "low";
  }

  // ── Progress refresh button ───────────────────────────────────
  const progressRefreshBtn = document.getElementById("progress-refresh-btn");
  if (progressRefreshBtn) {
    progressRefreshBtn.addEventListener("click", function () {
      renderProgress();
    });
  }

  // ── Activity period buttons ───────────────────────────────────
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".prog-period-btn");
    if (!btn) return;
    activityPeriod = btn.dataset.period || "week";
    document.querySelectorAll(".prog-period-btn").forEach(function (b) {
      b.classList.toggle("prog-period-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    // Re-render chart only
    if (window.CodeBoxData) {
      Promise.all([
        window.CodeBoxData.find({ kind: "study_session", scope: "mine", sort: "created_when", order: "desc", limit: 200 }),
        window.CodeBoxData.find({ kind: "topic_read", scope: "mine" }),
        window.CodeBoxData.find({ kind: "test_result", scope: "mine", sort: "created_when", order: "desc", limit: 100 })
      ]).then(function (results) {
        renderActivityChart(results[0], results[1], results[2], activityPeriod);
      }).catch(function () {});
    }
  });

  // ── Test history on test screen ───────────────────────────────
  async function renderTestHistory() {
    const list = document.getElementById("test-history-list");
    if (!list || !window.CodeBoxData) return;
    try {
      const docs = await window.CodeBoxData.find({ kind: "test_result", scope: "mine", sort: "created_when", order: "desc", limit: 5 });
      if (!docs.length) {
        list.innerHTML = "<div class='empty-state'><p>Тест тарихы жоқ. Алғашқы тестіңізді тапсырыңыз!</p></div>";
        return;
      }
      list.innerHTML = "";
      docs.forEach(function (doc) {
        const v = doc.value;
        const item = document.createElement("div");
        item.className = "test-history-item";
        const date = new Date(v.when || Date.now());
        item.innerHTML =
          "<span class='test-history-date'>" + date.toLocaleDateString("kk-KZ") + "</span>"
          + "<span class='test-history-module'>" + escHtml(v.module || "Аралас") + "</span>"
          + "<span class='test-history-score test-score-" + scoreClass(v.pct || 0) + "'>" + (v.pct || 0) + "%</span>";
        list.appendChild(item);
      });
    } catch (e) { console.warn("Test history error:", e); }
  }

  // ── Utility ───────────────────────────────────────────────────
  function escHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  window.escHtml = escHtml;
  window.showScreen = showScreen;

  // ── Boot ──────────────────────────────────────────────────────
  function boot() {
    showScreen("auth");
    initAuth();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

})();
