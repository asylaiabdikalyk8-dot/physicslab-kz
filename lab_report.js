(function () {
  "use strict";

  // ─────────────────────────────────────────────────────────────
  // STATE
  // ─────────────────────────────────────────────────────────────
  var uploadChart = null;
  var parsedCsvData = null;
  var currentTab = "upload";
  var reportSaved = false;

  // ─────────────────────────────────────────────────────────────
  // ENTRY
  // ─────────────────────────────────────────────────────────────
  function onEnter() {
    switchTab("upload");
    loadSavedDraft();
  }

  // ─────────────────────────────────────────────────────────────
  // DRAFT SAVE / LOAD
  // ─────────────────────────────────────────────────────────────
  async function saveDraft() {
    if (!window.CodeBoxData) return;
    var draft = {
      title:     val("lab-report-title"),
      aim:       val("lab-report-aim"),
      theory:    val("lab-report-theory"),
      equipment: val("lab-report-equipment"),
      procedure: val("lab-report-procedure"),
      formulas:  val("lab-report-formulas"),
      results:   val("lab-report-results"),
      conclusion:val("lab-conclusion"),
      questions: val("lab-report-questions"),
      tableData: getTableDataForReport(),
      savedAt:   Date.now()
    };
    try {
      await window.CodeBoxData.upsert("lab_report_draft", draft, { kind: "lab_report_draft", public: false });
    } catch (e) { /* silent */ }
  }

  async function loadSavedDraft() {
    if (!window.CodeBoxData) return;
    try {
      var doc = await window.CodeBoxData.get("lab_report_draft");
      if (!doc || !doc.value) return;
      var d = doc.value;
      if (d.title)     setVal("lab-report-title",     d.title);
      if (d.aim)       setVal("lab-report-aim",       d.aim);
      if (d.theory)    setVal("lab-report-theory",    d.theory);
      if (d.equipment) setVal("lab-report-equipment", d.equipment);
      if (d.procedure) setVal("lab-report-procedure", d.procedure);
      if (d.formulas)  setVal("lab-report-formulas",  d.formulas);
      if (d.results)   setVal("lab-report-results",   d.results);
      if (d.conclusion)setVal("lab-conclusion",        d.conclusion);
      if (d.questions) setVal("lab-report-questions", d.questions);
      if (d.tableData && d.tableData.headers && d.tableData.rows && d.tableData.rows.length > 0) {
        importCsvToTable(d.tableData);
      }
      if (d.savedAt) {
        var ago = Math.round((Date.now() - d.savedAt) / 60000);
        showToastSafe("Сақталған жоба жүктелді (" + ago + " мин бұрын)", "info");
      }
    } catch (e) { /* silent */ }
  }

  function setVal(id, value) {
    var el = document.getElementById(id);
    if (el && value) el.value = value;
  }

  // Auto-save on field change
  function bindAutoSave() {
    var fieldIds = [
      "lab-report-title", "lab-report-aim", "lab-report-theory",
      "lab-report-equipment", "lab-report-procedure", "lab-report-formulas",
      "lab-report-results", "lab-conclusion", "lab-report-questions"
    ];
    var saveTimer = null;
    fieldIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", function () {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveDraft, 2000);
      });
    });
  }

  // ─────────────────────────────────────────────────────────────
  // TAB NAVIGATION
  // ─────────────────────────────────────────────────────────────
  var TABS = ["upload", "data", "calc", "report"];

  function switchTab(tabId) {
    currentTab = tabId;
    TABS.forEach(function (t) {
      var btn = document.querySelector(".lru-tab[data-tab='" + t + "']");
      var panel = document.getElementById("lru-panel-" + t);
      if (btn) {
        btn.classList.toggle("lru-tab-active", t === tabId);
        btn.setAttribute("aria-selected", String(t === tabId));
      }
      if (panel) panel.hidden = (t !== tabId);
    });
    // Scroll to top of panel
    var mainContent = document.getElementById("main-content");
    if (mainContent) mainContent.scrollTop = 0;
  }

  function bindTabButtons() {
    var tabsEl = document.getElementById("lru-tabs");
    if (!tabsEl) return;
    tabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".lru-tab");
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });
  }

  function bindNavButtons() {
    var pairs = [
      ["lru-btn-next-data",   function () { switchTab("data"); }],
      ["lru-btn-prev-upload", function () { switchTab("upload"); }],
      ["lru-btn-next-calc",   function () { switchTab("calc"); }],
      ["lru-btn-prev-data",   function () { switchTab("data"); }],
      ["lru-btn-next-report", function () { switchTab("report"); }],
      ["lru-btn-prev-calc",   function () { switchTab("calc"); }]
    ];
    pairs.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener("click", pair[1]);
    });
  }

  // ─────────────────────────────────────────────────────────────
  // FILE UPLOAD & DRAG-DROP
  // ─────────────────────────────────────────────────────────────
  function bindFileUpload() {
    var dropzone = document.getElementById("lru-dropzone");
    var fileInput = document.getElementById("lru-file-input");
    if (!dropzone || !fileInput) return;

    dropzone.addEventListener("click", function () { fileInput.click(); });
    dropzone.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); }
    });
    dropzone.addEventListener("dragover", function (e) {
      e.preventDefault();
      dropzone.classList.add("lru-dropzone-over");
    });
    dropzone.addEventListener("dragleave", function (e) {
      if (!dropzone.contains(e.relatedTarget)) {
        dropzone.classList.remove("lru-dropzone-over");
      }
    });
    dropzone.addEventListener("drop", function (e) {
      e.preventDefault();
      dropzone.classList.remove("lru-dropzone-over");
      var files = e.dataTransfer.files;
      if (files && files.length > 0) handleFile(files[0]);
    });
    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files.length > 0) handleFile(fileInput.files[0]);
    });
  }

  function handleFile(file) {
    var infoEl  = document.getElementById("lru-file-info");
    var imgWrap = document.getElementById("lru-image-preview-wrap");
    var csvWrap = document.getElementById("lru-csv-preview");

    if (infoEl) {
      infoEl.hidden = false;
      infoEl.innerHTML =
        "<div class='lru-file-badge'>" +
        "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='icon' aria-hidden='true'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/></svg>" +
        "<span>" + escHtml(file.name) + "</span>" +
        "<span class='lru-file-size'>" + formatFileSize(file.size) + "</span>" +
        "</div>";
    }

    var ext = file.name.split(".").pop().toLowerCase();

    // ── Image preview ──────────────────────────────────────────
    if (ext === "jpg" || ext === "jpeg" || ext === "png") {
      if (imgWrap) imgWrap.hidden = false;
      if (csvWrap) csvWrap.hidden = true;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = document.getElementById("lru-image-preview");
        if (img) img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      preFillAiContext(file.name, "Жүктелген сурет файлы. Тәжірибенің атауын, мақсатын және негізгі деректерін осында жазыңыз.");
      showFileGuidance("image", file.name);
      return;
    }

    if (imgWrap) imgWrap.hidden = true;

    // ── CSV ────────────────────────────────────────────────────
    if (ext === "csv") {
      var csvReader = new FileReader();
      csvReader.onload = function (ev) {
        var text = ev.target.result;
        var parsed = parseCSV(text);
        if (parsed.rows.length > 0) {
          parsedCsvData = parsed;
          renderCsvPreview(parsed);
          if (csvWrap) csvWrap.hidden = false;
          showToastSafe("CSV файлы оқылды — " + parsed.rows.length + " жол табылды. Деректерді импорттаңыз.", "success");
        } else {
          showToastSafe("CSV файлында деректер табылмады.", "info");
        }
      };
      csvReader.readAsText(file, "UTF-8");
      return;
    }

    if (csvWrap) csvWrap.hidden = true;

    // ── Excel ──────────────────────────────────────────────────
    if (ext === "xlsx" || ext === "xls") {
      showFileGuidance("excel", file.name);
      preFillAiContext(file.name, "Excel файлы: " + file.name + ". Кестедегі деректерді CSV форматында экспорттап, қайта жүктеңіз немесе деректерді қолмен 'Деректер' қадамына енгізіңіз.");
      return;
    }

    // ── PDF / DOCX ─────────────────────────────────────────────
    if (ext === "pdf" || ext === "doc" || ext === "docx") {
      showFileGuidance("document", file.name);
      preFillAiContext(file.name, "Файл: " + file.name + ". Тәжірибенің атауы, мақсаты, теориялық негізі, жабдықтар тізімі, орындалу реті және негізгі формулаларды осында жазыңыз.");
      return;
    }

    showToastSafe("Файл форматы қолдалмайды. CSV, JPG немесе PNG жүктеңіз.", "info");
  }

  function preFillAiContext(filename, hint) {
    var aiCtx = document.getElementById("lru-ai-context");
    if (aiCtx && !aiCtx.value.trim()) aiCtx.value = hint;
  }

  function showFileGuidance(type, filename) {
    var infoEl = document.getElementById("lru-file-info");
    if (!infoEl) return;
    var messages = {
      image:    "Сурет жүктелді. Тәжірибе мазмұнын 'AI талдауы' өрісіне жазыңыз немесе деректерді қолмен енгізіңіз.",
      excel:    "Excel файлы анықталды. Деректерді CSV форматында экспорттап, қайта жүктеңіз немесе 'Деректер' қадамына қолмен енгізіңіз.",
      document: ext_toUpperCase_safe(filename) + " файлы анықталды. Браузерде тікелей оқу мүмкін емес — тәжірибе мазмұнын 'AI талдауы' өрісіне қолмен жазыңыз."
    };
    var msg = messages[type] || "Файл жүктелді.";
    var existing = infoEl.innerHTML;
    infoEl.innerHTML = existing +
      "<div style='margin-top:8px;padding:10px 12px;background:var(--info-dim);border:1px solid var(--primary);border-radius:var(--radius-md);font-size:13px;color:var(--primary);line-height:1.6'>" +
      "<strong>Нұсқаулық:</strong> " + escHtml(msg) + "</div>";
  }

  function ext_toUpperCase_safe(filename) {
    var parts = filename.split(".");
    return parts.length > 1 ? parts[parts.length - 1].toUpperCase() : "Файл";
  }

  // ─────────────────────────────────────────────────────────────
  // CSV PARSING
  // ─────────────────────────────────────────────────────────────
  function parseCSV(text) {
    var lines = text.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    if (!lines.length) return { headers: [], rows: [] };

    // Detect delimiter
    var firstLine = lines[0];
    var delim = ",";
    var semicolonCount = (firstLine.match(/;/g) || []).length;
    var commaCount     = (firstLine.match(/,/g) || []).length;
    var tabCount       = (firstLine.match(/\t/g) || []).length;
    if (semicolonCount > commaCount && semicolonCount >= tabCount) delim = ";";
    else if (tabCount > commaCount) delim = "\t";

    function splitLine(line) {
      var result = [];
      var inQuote = false;
      var cur = "";
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (ch === '"') {
          if (inQuote && line[i + 1] === '"') { cur += '"'; i++; }
          else { inQuote = !inQuote; }
        } else if (ch === delim && !inQuote) {
          result.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      result.push(cur.trim());
      return result;
    }

    var headers = splitLine(lines[0]);
    var rows = [];
    for (var i = 1; i < lines.length; i++) {
      var cells = splitLine(lines[i]);
      if (cells.some(function (c) { return c.length > 0; })) rows.push(cells);
    }
    return { headers: headers, rows: rows };
  }

  function renderCsvPreview(data) {
    var table = document.getElementById("lru-csv-table");
    if (!table) return;
    var html = "<thead><tr>" +
      data.headers.map(function (h) { return "<th>" + escHtml(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>";
    var previewRows = data.rows.slice(0, 10);
    previewRows.forEach(function (row) {
      html += "<tr>" + row.map(function (c) { return "<td>" + escHtml(c) + "</td>"; }).join("") + "</tr>";
    });
    if (data.rows.length > 10) {
      html += "<tr><td colspan='" + data.headers.length + "' style='color:var(--text-subtle);font-style:italic;text-align:center'>... тағы " + (data.rows.length - 10) + " жол</td></tr>";
    }
    html += "</tbody>";
    table.innerHTML = html;
  }

  function bindImportCsv() {
    var btn = document.getElementById("lru-btn-import-csv");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!parsedCsvData || !parsedCsvData.rows.length) {
        showToastSafe("Импорттауға деректер жоқ.", "info");
        return;
      }
      importCsvToTable(parsedCsvData);
      switchTab("data");
      showToastSafe("" + parsedCsvData.rows.length + " жол деректер кестеге импортталды!", "success");
    });
  }

  function importCsvToTable(data) {
    var thead = document.getElementById("data-table-head");
    var tbody = document.getElementById("data-table-body");
    if (!thead || !tbody) return;

    var headerRow = thead.querySelector("tr");
    if (!headerRow) { headerRow = document.createElement("tr"); thead.appendChild(headerRow); }
    headerRow.innerHTML = "<th scope='col'>№</th>";
    data.headers.forEach(function (h, i) {
      var th = document.createElement("th");
      th.scope = "col";
      th.contentEditable = "true";
      th.setAttribute("aria-label", "Баған " + (i + 1) + " атауы");
      th.textContent = h;
      headerRow.appendChild(th);
    });

    tbody.innerHTML = "";
    data.rows.forEach(function (row, ri) {
      var tr = document.createElement("tr");
      var numTd = document.createElement("td");
      numTd.textContent = String(ri + 1);
      tr.appendChild(numTd);
      data.headers.forEach(function (_, ci) {
        var td = document.createElement("td");
        td.contentEditable = "true";
        td.setAttribute("aria-label", (ri + 1) + "-жол, " + (ci + 1) + "-баған");
        td.textContent = row[ci] !== undefined ? row[ci] : "";
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  // ─────────────────────────────────────────────────────────────
  // AI ANALYSIS
  // ─────────────────────────────────────────────────────────────
  function bindAiAnalyze() {
    var btn = document.getElementById("lru-btn-ai-analyze");
    if (!btn) return;
    btn.addEventListener("click", async function () {
      var ctx = (document.getElementById("lru-ai-context") || {}).value || "";
      if (!ctx.trim()) {
        showToastSafe("Тәжірибе туралы ақпарат енгізіңіз.", "info");
        return;
      }
      if (!window.CodeBoxAI) {
        showToastSafe("AI мүмкіндігі қол жетімді емес. Деректерді қолмен енгізіңіз.", "info");
        return;
      }

      var statusEl = document.getElementById("lru-ai-status");
      if (statusEl) {
        statusEl.innerHTML =
          "<div style='display:flex;align-items:center;gap:8px'>" +
          "<div class='spinner' style='width:16px;height:16px;border-width:2px' aria-hidden='true'></div>" +
          "<span>AI талдауды жүргізуде...</span></div>";
      }
      btn.disabled = true;

      try {
        var result = await window.CodeBoxAI.complete({
          name: "lab_report_extraction_v2",
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["title", "aim", "theory", "equipment", "procedure", "formulas", "conclusion", "questions", "unknownFields"],
            properties: {
              title:         { type: "string", description: "Зертханалық жұмыстың толық атауы" },
              aim:           { type: "string", description: "Жұмыстың мақсаты — не зерттеледі, не анықталады" },
              theory:        { type: "string", description: "Теориялық негіз: физикалық заңдар, формулалар, олардың мағынасы" },
              equipment:     { type: "string", description: "Қажетті құрал-жабдықтар тізімі (нүктелі тізім)" },
              procedure:     { type: "string", description: "Жұмыстың орындалу реті — қадамдар бойынша" },
              formulas:      { type: "string", description: "Есептеуде қолданылатын формулалар және шамалардың түсіндірмесі" },
              conclusion:    { type: "string", description: "Болжамды қорытынды немесе тексерілетін гипотеза" },
              questions:     { type: "string", description: "Бақылау сұрақтары (5 сұрақ)" },
              unknownFields: { type: "array", items: { type: "string" }, description: "Берілген ақпараттан анықтау мүмкін болмаған бөлімдер" }
            }
          },
          messages: [
            {
              role: "system",
              content: "Сен физика зертханалық жұмыстарын талдайтын AI-сың. Пайдаланушы тәжірибе туралы ақпарат береді. Сен зертханалық есептің барлық бөлімдерін қазақ тілінде анықтап, толтырасың. МАҢЫЗДЫ: Нақты емес деректерді ойдан шығарма. Берілген ақпараттан анықтау мүмкін болмаған бөлімдерді unknownFields тізіміне қос және сол бөлімдерде '[Белгісіз — пайдаланушы толтырсын]' деп жаз. Физикалық тұрғыдан дұрыс жауап бер. Формулаларды LaTeX форматында жаз. Ешқашан кешірім сұрама немесе бас тартпа."
            },
            {
              role: "user",
              content: "Мына тәжірибе туралы ақпаратты талдап, зертханалық есептің барлық бөлімдерін толтыр:\n\n" + ctx
            }
          ]
        });

        if (!result || !result.title) {
          if (statusEl) statusEl.textContent = "AI жауап бермеді. Деректерді қолмен енгізіңіз.";
          return;
        }

        fillIfEmpty("lab-report-title",     result.title);
        fillIfEmpty("lab-report-aim",       result.aim);
        fillIfEmpty("lab-report-theory",    result.theory);
        fillIfEmpty("lab-report-equipment", result.equipment);
        fillIfEmpty("lab-report-procedure", result.procedure);
        fillIfEmpty("lab-report-formulas",  result.formulas);
        fillIfEmpty("lab-conclusion",       result.conclusion);
        fillIfEmpty("lab-report-questions", result.questions);

        var unknownCount = result.unknownFields ? result.unknownFields.length : 0;
        var statusMsg = "AI талдауы аяқталды.";
        if (unknownCount > 0) {
          statusMsg += " Белгісіз бөлімдер: " + result.unknownFields.join(", ") + ". Оларды қолмен толтырыңыз.";
        }
        if (statusEl) statusEl.textContent = statusMsg;
        showToastSafe("AI есеп бөлімдерін толтырды!", "success");
        saveDraft();

      } catch (err) {
        console.warn("AI analyze error:", err);
        if (statusEl) statusEl.textContent = "AI қатесі. Деректерді қолмен енгізіңіз.";
        showToastSafe("AI талдауы сәтсіз аяқталды.", "info");
      } finally {
        btn.disabled = false;
      }
    });
  }

  function fillIfEmpty(id, value) {
    if (!value) return;
    var el = document.getElementById(id);
    if (!el) return;
    if (!el.value || el.value.trim() === "") el.value = value;
  }

  // ─────────────────────────────────────────────────────────────
  // TABLE CONTROLS
  // ─────────────────────────────────────────────────────────────
  function bindTableControls() {
    var btnAddCol = document.getElementById("btn-add-col");
    if (btnAddCol) {
      btnAddCol.addEventListener("click", function () {
        var thead = document.getElementById("data-table-head");
        var tbody = document.getElementById("data-table-body");
        if (!thead || !tbody) return;
        var headerRow = thead.querySelector("tr");
        var colCount = headerRow ? headerRow.querySelectorAll("th").length : 1;
        var newTh = document.createElement("th");
        newTh.scope = "col";
        newTh.contentEditable = "true";
        newTh.setAttribute("aria-label", "Баған " + colCount + " атауы");
        newTh.textContent = "Шама " + colCount;
        if (headerRow) headerRow.appendChild(newTh);
        var rows = tbody.querySelectorAll("tr");
        rows.forEach(function (row, ri) {
          var td = document.createElement("td");
          td.contentEditable = "true";
          td.setAttribute("aria-label", (ri + 1) + "-жол, " + colCount + "-баған");
          row.appendChild(td);
        });
        showToastSafe("Жаңа баған қосылды.", "info");
      });
    }

    var btnAddRow = document.getElementById("btn-add-row");
    if (btnAddRow) {
      btnAddRow.addEventListener("click", function () {
        var thead = document.getElementById("data-table-head");
        var tbody = document.getElementById("data-table-body");
        if (!thead || !tbody) return;
        var headerRow = thead.querySelector("tr");
        var colCount = headerRow ? headerRow.querySelectorAll("th").length : 3;
        var rowCount = tbody.querySelectorAll("tr").length + 1;
        var tr = document.createElement("tr");
        var numTd = document.createElement("td");
        numTd.textContent = String(rowCount);
        tr.appendChild(numTd);
        for (var c = 1; c < colCount; c++) {
          var td = document.createElement("td");
          td.contentEditable = "true";
          td.setAttribute("aria-label", rowCount + "-жол, " + c + "-баған");
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
        // Focus the first editable cell of the new row
        var firstTd = tr.querySelector("td[contenteditable]");
        if (firstTd) firstTd.focus();
      });
    }

    var btnDelRow = document.getElementById("btn-del-row");
    if (btnDelRow) {
      btnDelRow.addEventListener("click", function () {
        var tbody = document.getElementById("data-table-body");
        if (!tbody) return;
        var rows = tbody.querySelectorAll("tr");
        if (rows.length > 1) {
          tbody.removeChild(rows[rows.length - 1]);
        } else {
          showToastSafe("Кемінде бір жол болуы керек.", "info");
        }
      });
    }

    var btnClearTable = document.getElementById("btn-clear-table");
    if (btnClearTable) {
      btnClearTable.addEventListener("click", function () {
        var tbody = document.getElementById("data-table-body");
        if (!tbody) return;
        tbody.querySelectorAll("tr").forEach(function (row) {
          row.querySelectorAll("td[contenteditable]").forEach(function (td) {
            td.textContent = "";
          });
        });
        showToastSafe("Кесте тазаланды.", "info");
      });
    }

    // Renumber rows after any deletion
    var tableBody = document.getElementById("data-table-body");
    if (tableBody) {
      tableBody.addEventListener("input", function () {
        renumberRows();
      });
    }
  }

  function renumberRows() {
    var tbody = document.getElementById("data-table-body");
    if (!tbody) return;
    tbody.querySelectorAll("tr").forEach(function (row, i) {
      var firstTd = row.querySelector("td:first-child");
      if (firstTd && !firstTd.contentEditable || firstTd.contentEditable === "false" || firstTd.contentEditable === "inherit") {
        firstTd.textContent = String(i + 1);
      }
    });
  }

  // ─────────────────────────────────────────────────────────────
  // ERROR CALCULATION
  // ─────────────────────────────────────────────────────────────
  function bindErrorCalc() {
    var btn = document.getElementById("btn-calc-error");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var measuredInput    = document.getElementById("lab-measured-val");
      var theoreticalInput = document.getElementById("lab-theoretical-val");
      var unitInput        = document.getElementById("lru-unit-label");
      var resultDiv        = document.getElementById("error-result");
      if (!measuredInput || !theoreticalInput || !resultDiv) return;

      var measured    = parseFloat(measuredInput.value);
      var theoretical = parseFloat(theoreticalInput.value);
      var unit        = unitInput ? unitInput.value.trim() : "";

      if (isNaN(measured) || isNaN(theoretical)) {
        resultDiv.innerHTML = "<p style='color:var(--danger);font-size:13px'>Екі мәнді де енгізіңіз.</p>";
        resultDiv.hidden = false;
        return;
      }
      if (theoretical === 0) {
        resultDiv.innerHTML = "<p style='color:var(--danger);font-size:13px'>Теориялық мән нөл болмауы керек.</p>";
        resultDiv.hidden = false;
        return;
      }

      var absError = Math.abs(measured - theoretical);
      var relError = (absError / Math.abs(theoretical)) * 100;
      var unitStr  = unit ? " " + unit : "";

      var quality = relError < 1 ? "Өте жақсы" : relError < 5 ? "Жақсы" : relError < 10 ? "Қанағаттанарлық" : "Нашар";
      var qualityColor = relError < 1 ? "var(--success)" : relError < 5 ? "var(--primary)" : relError < 10 ? "var(--warning)" : "var(--danger)";

      resultDiv.innerHTML =
        "<div style='display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px'>" +
        errRow("Өлшенген мән (x<sub>өлш</sub>)",  measured.toFixed(6) + unitStr) +
        errRow("Теориялық мән (x<sub>теор</sub>)", theoretical.toFixed(6) + unitStr) +
        errRow("Абсолюттік қате δ",  absError.toFixed(6) + unitStr) +
        errRow("Салыстырмалы қате ε", relError.toFixed(3) + "%") +
        "</div>" +
        "<div style='margin-top:10px;padding:8px 12px;background:var(--surface-2);border-radius:var(--radius-md);border-left:3px solid " + qualityColor + "'>" +
        "<span style='font-size:12px;font-weight:700;color:" + qualityColor + "'>Нәтиже сапасы: " + quality + "</span>" +
        "</div>" +
        "<div style='margin-top:8px;font-size:12px;color:var(--text-muted);line-height:1.7'>" +
        "<strong>Формулалар:</strong><br>" +
        "δ = |x<sub>өлш</sub> − x<sub>теор</sub>| = |" + measured.toFixed(4) + " − " + theoretical.toFixed(4) + "| = " + absError.toFixed(6) + unitStr + "<br>" +
        "ε = (δ / |x<sub>теор</sub>|) × 100% = (" + absError.toFixed(6) + " / " + Math.abs(theoretical).toFixed(6) + ") × 100% = " + relError.toFixed(3) + "%" +
        "</div>";
      resultDiv.hidden = false;
    });
  }

  function errRow(label, value) {
    return "<div style='background:var(--surface-2);border-radius:6px;padding:8px 10px'>" +
      "<div style='font-size:11px;color:var(--text-muted);font-weight:600'>" + label + "</div>" +
      "<div style='font-size:14px;font-weight:700;color:var(--primary);font-family:var(--font-mono)'>" + escHtml(String(value)) + "</div>" +
      "</div>";
  }

  // ─────────────────────────────────────────────────────────────
  // STATISTICS
  // ─────────────────────────────────────────────────────────────
  function bindStats() {
    var btn = document.getElementById("lru-btn-stats");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var colInput = document.getElementById("lru-stat-col");
      var colIdx = colInput ? (parseInt(colInput.value, 10) || 1) : 1;
      var data = getTableColumnData(colIdx);
      var resultEl = document.getElementById("lru-stats-result");
      if (!resultEl) return;

      if (!data.length) {
        resultEl.innerHTML = "<p style='color:var(--text-muted);font-size:13px'>" + colIdx + "-бағанда сандық деректер жоқ.</p>";
        return;
      }

      var n    = data.length;
      var sum  = data.reduce(function (a, b) { return a + b; }, 0);
      var mean = sum / n;
      var variance = data.reduce(function (acc, x) { return acc + (x - mean) * (x - mean); }, 0) / (n > 1 ? n - 1 : 1);
      var stddev = Math.sqrt(variance);
      var stderr = n > 1 ? stddev / Math.sqrt(n) : 0;
      var min = Math.min.apply(null, data);
      var max = Math.max.apply(null, data);
      var range = max - min;

      // Confidence interval (95%, t-factor approximation)
      var tFactor = n >= 30 ? 1.96 : n >= 10 ? 2.228 : n >= 5 ? 2.776 : 4.303;
      var confInterval = tFactor * stderr;

      resultEl.innerHTML =
        "<div style='display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px'>" +
        errRow("n (өлшеу саны)", n) +
        errRow("Орташа мән x&#772;", mean.toFixed(6)) +
        errRow("Стандартты ауытқу σ", stddev.toFixed(6)) +
        errRow("Орташа қате Δx", stderr.toFixed(6)) +
        errRow("Минимум", min.toFixed(4)) +
        errRow("Максимум", max.toFixed(4)) +
        errRow("Диапазон", range.toFixed(4)) +
        errRow("95% сенімділік аралығы", "±" + confInterval.toFixed(6)) +
        "</div>" +
        "<div style='margin-top:8px;padding:8px 12px;background:var(--surface-2);border-radius:var(--radius-md);font-size:12px;color:var(--text-muted);line-height:1.7'>" +
        "<strong style='color:var(--text)'>Нәтиже:</strong> x&#772; = " + mean.toFixed(4) + " ± " + confInterval.toFixed(4) +
        " (95% сенімділік деңгейінде)" +
        "</div>";
    });
  }

  function getTableColumnData(colIdx) {
    var tbody = document.getElementById("data-table-body");
    if (!tbody) return [];
    var data = [];
    tbody.querySelectorAll("tr").forEach(function (row) {
      var cells = row.querySelectorAll("td");
      var cell = cells[colIdx]; // colIdx=1 → cells[1] (first data col after row number)
      if (cell) {
        var val = parseFloat(cell.textContent.trim().replace(",", "."));
        if (!isNaN(val)) data.push(val);
      }
    });
    return data;
  }

  // ─────────────────────────────────────────────────────────────
  // CHART GENERATION
  // ─────────────────────────────────────────────────────────────
  function bindPlotChart() {
    var btn = document.getElementById("lru-btn-plot");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var xColInput  = document.getElementById("lru-chart-xcol");
      var yColInput  = document.getElementById("lru-chart-ycol");
      var typeSelect = document.getElementById("lru-chart-type");
      var xCol = xColInput ? (parseInt(xColInput.value, 10) || 1) : 1;
      var yCol = yColInput ? (parseInt(yColInput.value, 10) || 2) : 2;
      var chartType = typeSelect ? typeSelect.value : "scatter";

      var xData = getTableColumnData(xCol);
      var yData = getTableColumnData(yCol);

      if (xData.length < 2 || yData.length < 2) {
        showToastSafe("График үшін кемінде 2 жол сандық деректер қажет.", "info");
        return;
      }

      var n = Math.min(xData.length, yData.length);
      var xVals = xData.slice(0, n);
      var yVals = yData.slice(0, n);

      var thead = document.getElementById("data-table-head");
      var headerRow = thead ? thead.querySelector("tr") : null;
      var headers = [];
      if (headerRow) headerRow.querySelectorAll("th").forEach(function (th) { headers.push(th.textContent.trim()); });
      var xLabel = headers[xCol] || ("Баған " + xCol);
      var yLabel = headers[yCol] || ("Баған " + yCol);

      generateUploadChart(xVals, yVals, xLabel, yLabel, chartType);

      var analysis = linearRegression(xVals, yVals);
      var analysisEl = document.getElementById("lru-chart-analysis");
      if (analysisEl && analysis) {
        var slopeStr     = analysis.slope.toFixed(4);
        var interceptStr = analysis.intercept >= 0 ? "+ " + analysis.intercept.toFixed(4) : "− " + Math.abs(analysis.intercept).toFixed(4);
        var r2Color = analysis.r2 > 0.95 ? "var(--success)" : analysis.r2 > 0.8 ? "var(--warning)" : "var(--danger)";
        analysisEl.innerHTML =
          "<div style='padding:8px 12px;background:var(--surface-2);border-radius:var(--radius-md);font-size:12px;line-height:1.7'>" +
          "<strong style='color:var(--primary)'>Сызықтық регрессия:</strong> y = " + slopeStr + "x " + interceptStr + "<br>" +
          "<strong>R² = <span style='color:" + r2Color + "'>" + analysis.r2.toFixed(4) + "</span></strong>" +
          (analysis.r2 > 0.95 ? " — Жақсы сызықтық байланыс" : analysis.r2 > 0.8 ? " — Орташа байланыс" : " — Сызықтық байланыс әлсіз") +
          "</div>";
      }
    });
  }

  function generateUploadChart(xVals, yVals, xLabel, yLabel, chartType) {
    var chartCanvas = document.getElementById("lab-upload-chart");
    if (!chartCanvas || !window.Chart) {
      showToastSafe("Chart.js жүктелмеген. Графикті тұрғызу мүмкін емес.", "info");
      return;
    }

    chartCanvas.hidden = false;

    var container = chartCanvas.parentElement;
    var w = (container ? container.clientWidth : 0) || 500;
    var h = 300;
    var dpr = window.devicePixelRatio || 1;
    chartCanvas.style.width = "100%";
    chartCanvas.style.height = h + "px";
    chartCanvas.width  = w * dpr;
    chartCanvas.height = h * dpr;

    if (uploadChart) {
      try { uploadChart.destroy(); } catch (e) {}
      uploadChart = null;
    }

    var isScatter = chartType === "scatter";
    var datasets = [{
      label: yLabel + " / " + xLabel,
      data: isScatter
        ? xVals.map(function (x, i) { return { x: x, y: yVals[i] }; })
        : yVals,
      borderColor: "#60a5fa",
      backgroundColor: isScatter ? "rgba(96,165,250,0.6)" : "rgba(96,165,250,0.25)",
      pointRadius: isScatter ? 6 : 4,
      pointHoverRadius: 8,
      borderWidth: 2,
      fill: chartType === "line",
      tension: 0.3
    }];

    if (isScatter && xVals.length >= 2) {
      var reg = linearRegression(xVals, yVals);
      if (reg) {
        var xMin = Math.min.apply(null, xVals);
        var xMax = Math.max.apply(null, xVals);
        datasets.push({
          label: "Регрессия (R²=" + reg.r2.toFixed(3) + ")",
          data: [
            { x: xMin, y: reg.slope * xMin + reg.intercept },
            { x: xMax, y: reg.slope * xMax + reg.intercept }
          ],
          borderColor: "#34d399",
          backgroundColor: "transparent",
          pointRadius: 0,
          borderWidth: 2,
          borderDash: [6, 3],
          fill: false,
          tension: 0,
          type: "line"
        });
      }
    }

    var isDark = !document.body.classList.contains("light-mode");
    var gridColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    var tickColor = isDark ? "#6b7fa3" : "#64748b";
    var labelColor = isDark ? "#a8b8d8" : "#374151";

    uploadChart = new Chart(chartCanvas, {
      type: isScatter ? "scatter" : chartType,
      data: {
        labels: isScatter ? undefined : xVals.map(function (x) { return String(x); }),
        datasets: datasets
      },
      options: {
        responsive: false,
        animation: { duration: 400 },
        plugins: {
          legend: { labels: { color: labelColor, font: { size: 11, family: "Inter" } } },
          tooltip: {
            callbacks: {
              label: function (item) {
                if (isScatter) return xLabel + ": " + item.parsed.x + ", " + yLabel + ": " + item.parsed.y;
                return yLabel + ": " + item.parsed.y;
              }
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: xLabel, color: labelColor, font: { size: 11 } },
            ticks: { color: tickColor, font: { size: 10 } },
            grid:  { color: gridColor }
          },
          y: {
            title: { display: true, text: yLabel, color: labelColor, font: { size: 11 } },
            ticks: { color: tickColor, font: { size: 10 } },
            grid:  { color: gridColor }
          }
        }
      }
    });
  }

  function linearRegression(xVals, yVals) {
    var n = Math.min(xVals.length, yVals.length);
    if (n < 2) return null;
    var sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (var i = 0; i < n; i++) {
      sumX  += xVals[i];
      sumY  += yVals[i];
      sumXY += xVals[i] * yVals[i];
      sumX2 += xVals[i] * xVals[i];
    }
    var denom = n * sumX2 - sumX * sumX;
    if (Math.abs(denom) < 1e-12) return null;
    var slope     = (n * sumXY - sumX * sumY) / denom;
    var intercept = (sumY - slope * sumX) / n;
    var meanY = sumY / n;
    var ssTot = 0, ssRes = 0;
    for (var j = 0; j < n; j++) {
      ssTot += (yVals[j] - meanY) * (yVals[j] - meanY);
      var pred = slope * xVals[j] + intercept;
      ssRes += (yVals[j] - pred) * (yVals[j] - pred);
    }
    var r2 = ssTot > 1e-12 ? 1 - ssRes / ssTot : 1;
    return { slope: slope, intercept: intercept, r2: Math.max(0, Math.min(1, r2)) };
  }

  // ─────────────────────────────────────────────────────────────
  // REPORT GENERATION (13 sections)
  // ─────────────────────────────────────────────────────────────
  function bindGenerateReport() {
    var btn = document.getElementById("btn-generate-report");
    if (!btn) return;
    btn.addEventListener("click", function () { generateReport(); });
  }

  function getTableDataForReport() {
    var thead = document.getElementById("data-table-head");
    var tbody = document.getElementById("data-table-body");
    if (!thead || !tbody) return { headers: [], rows: [] };
    var headerRow = thead.querySelector("tr");
    var headers = [];
    if (headerRow) headerRow.querySelectorAll("th").forEach(function (th) { headers.push(th.textContent.trim()); });
    var rows = [];
    tbody.querySelectorAll("tr").forEach(function (tr) {
      var cells = [];
      tr.querySelectorAll("td").forEach(function (td) { cells.push(td.textContent.trim()); });
      if (cells.some(function (c) { return c.length > 0; })) rows.push(cells);
    });
    return { headers: headers, rows: rows };
  }

  function generateReport() {
    var title      = val("lab-report-title")     || "[Атауы жоқ — толтырыңыз]";
    var aim        = val("lab-report-aim")       || "[Мақсаты жазылмаған — толтырыңыз]";
    var theory     = val("lab-report-theory")    || "[Теориялық негіз жазылмаған — толтырыңыз]";
    var equipment  = val("lab-report-equipment") || "[Жабдықтар жазылмаған — толтырыңыз]";
    var procedure  = val("lab-report-procedure") || "[Орындалу реті жазылмаған — толтырыңыз]";
    var formulas   = val("lab-report-formulas")  || "[Формулалар жазылмаған — толтырыңыз]";
    var results    = val("lab-report-results")   || "[Нәтижелер жазылмаған — толтырыңыз]";
    var conclusion = val("lab-conclusion")        || "[Қорытынды жазылмаған — толтырыңыз]";
    var questions  = val("lab-report-questions") || "[Бақылау сұрақтары жазылмаған — толтырыңыз]";
    var tableData  = getTableDataForReport();
    var errorEl    = document.getElementById("error-result");
    var hasError   = errorEl && !errorEl.hidden;
    var statsEl    = document.getElementById("lru-stats-result");
    var hasStats   = statsEl && statsEl.innerHTML.trim().length > 0;
    var chartAnalEl = document.getElementById("lru-chart-analysis");
    var hasChartAnal = chartAnalEl && chartAnalEl.innerHTML.trim().length > 0;

    var now = new Date();
    var dateStr = now.toLocaleDateString("kk-KZ") + " " + now.toLocaleTimeString("kk-KZ", { hour: "2-digit", minute: "2-digit" });

    var html = "<div class='lru-report-doc'>";

    // Header
    html += "<div class='lru-report-header'>" +
      "<h2 class='lru-report-main-title'>" + escHtml(title) + "</h2>" +
      "<p class='lru-report-date'>Дайындалған: " + escHtml(dateStr) + "</p>" +
      "</div>";

    function sec(num, heading, content) {
      return "<div class='lru-report-section'>" +
        "<h3 class='lru-report-sec-title'><span class='lru-sec-num'>" + num + "</span>" + escHtml(heading) + "</h3>" +
        "<div class='lru-report-sec-body'>" + content + "</div>" +
        "</div>";
    }

    function textBlock(text) {
      return "<p>" + escHtml(text).replace(/\n/g, "<br>") + "</p>";
    }

    function unknownBlock(label) {
      return "<p style='color:var(--warning);font-style:italic;background:var(--warning-dim);padding:6px 10px;border-radius:var(--radius-sm);border-left:3px solid var(--warning)'>" +
        "&#9888; " + escHtml(label) + " — пайдаланушы толтырсын</p>";
    }

    function isUnknown(text) {
      return !text || text.indexOf("[Белгісіз") !== -1 || text.indexOf("[Атауы жоқ") !== -1 || text.indexOf("[Мақсаты жазылмаған") !== -1 || text.indexOf("[Теориялық") !== -1 || text.indexOf("[Жабдықтар") !== -1 || text.indexOf("[Орындалу") !== -1 || text.indexOf("[Формулалар") !== -1 || text.indexOf("[Нәтижелер") !== -1 || text.indexOf("[Қорытынды") !== -1 || text.indexOf("[Бақылау") !== -1;
    }

    // 1. Title
    html += sec("1", "Тақырып",
      isUnknown(title) ? unknownBlock("Тақырып") : textBlock(title));

    // 2. Aim
    html += sec("2", "Жұмыстың мақсаты",
      isUnknown(aim) ? unknownBlock("Мақсат") : textBlock(aim));

    // 3. Theory
    html += sec("3", "Теориялық мәлімет",
      isUnknown(theory) ? unknownBlock("Теориялық мәлімет") : textBlock(theory));

    // 4. Equipment
    html += sec("4", "Құрал-жабдықтар",
      isUnknown(equipment) ? unknownBlock("Құрал-жабдықтар") : textBlock(equipment));

    // 5. Procedure
    html += sec("5", "Жұмыстың орындалуы",
      isUnknown(procedure) ? unknownBlock("Орындалу реті") : textBlock(procedure));

    // 6. Experimental data table
    var tableHtml = "";
    if (tableData.headers.length > 0 && tableData.rows.length > 0) {
      tableHtml = "<div class='data-table-wrapper'><table class='data-table'><thead><tr>";
      tableData.headers.forEach(function (h) { tableHtml += "<th>" + escHtml(h) + "</th>"; });
      tableHtml += "</tr></thead><tbody>";
      tableData.rows.forEach(function (row) {
        tableHtml += "<tr>" + row.map(function (c) { return "<td>" + escHtml(c) + "</td>"; }).join("") + "</tr>";
      });
      tableHtml += "</tbody></table></div>";
    } else {
      tableHtml = unknownBlock("Эксперименттік деректер кестесі бос — 'Деректер' қадамына деректер енгізіңіз");
    }
    html += sec("6", "Эксперименттік деректер", tableHtml);

    // 7. Formulas
    html += sec("7", "Есептеу формулалары",
      isUnknown(formulas) ? unknownBlock("Формулалар") : textBlock(formulas));

    // 8. Results table
    html += sec("8", "Нәтижелер кестесі", tableHtml);

    // 9. Graph
    var graphHtml;
    if (hasChartAnal) {
      graphHtml = "<p style='color:var(--success);font-size:13px'>&#10003; График 'Есептеу' қадамында тұрғызылды.</p>" +
        "<div style='margin-top:8px'>" + (chartAnalEl ? chartAnalEl.innerHTML : "") + "</div>";
    } else {
      graphHtml = unknownBlock("График тұрғызылмаған — 'Есептеу' қадамынан графикті тұрғызыңыз");
    }
    html += sec("9", "Графиктер", graphHtml);

    // 10. Error analysis
    var errorHtml;
    if (hasError) {
      errorHtml = "<p style='color:var(--success);font-size:13px;margin-bottom:8px'>&#10003; Қате есептелді:</p>" +
        errorEl.innerHTML;
    } else {
      errorHtml = unknownBlock("Қате есептелмеген — 'Есептеу' қадамынан орындаңыз");
    }
    if (hasStats) {
      errorHtml += "<div style='margin-top:12px'><strong style='font-size:13px;color:var(--text)'>Статистикалық талдау:</strong>" +
        statsEl.innerHTML + "</div>";
    }
    html += sec("10", "Қателіктерді талдау", errorHtml);

    // 11. Results
    html += sec("11", "Нәтижелер",
      isUnknown(results) ? unknownBlock("Нәтижелер") : textBlock(results));

    // 12. Conclusion
    html += sec("12", "Қорытынды",
      isUnknown(conclusion) ? unknownBlock("Қорытынды") : textBlock(conclusion));

    // 13. Control questions
    html += sec("13", "Бақылау сұрақтарының жауаптары",
      isUnknown(questions) ? unknownBlock("Бақылау сұрақтары") : textBlock(questions));

    html += "</div>";

    var preview = document.getElementById("report-preview-content");
    if (preview) preview.innerHTML = html;

    showToastSafe("Есеп жасалды!", "success");
    saveDraft();

    // Save completed report to CodeBoxData
    if (window.CodeBoxData && !isUnknown(title)) {
      window.CodeBoxData.save(
        { title: title, createdAt: Date.now(), sections: 13 },
        { kind: "lab_report_completed", public: false }
      ).catch(function () {});
    }
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  // ─────────────────────────────────────────────────────────────
  // PRINT
  // ─────────────────────────────────────────────────────────────
  function bindPrint() {
    var btn = document.getElementById("lru-btn-print");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var preview = document.getElementById("report-preview-content");
      if (!preview || preview.querySelector(".empty-state")) {
        showToastSafe("Алдымен есеп жасаңыз.", "info");
        return;
      }
      var title = val("lab-report-title") || "Зертханалық есеп";
      var content = "<!DOCTYPE html><html lang='kk'><head><meta charset='UTF-8'><title>" + escHtml(title) + "</title>" +
        "<style>" +
        "*{box-sizing:border-box;margin:0;padding:0}" +
        "body{font-family:'Times New Roman',serif;padding:20mm 25mm;color:#000;font-size:12pt;line-height:1.6}" +
        "h2{font-size:16pt;font-weight:bold;margin-bottom:6pt}" +
        "h3{font-size:13pt;font-weight:bold;margin-top:14pt;margin-bottom:4pt}" +
        ".lru-report-header{text-align:center;margin-bottom:20pt;border-bottom:2pt solid #000;padding-bottom:12pt}" +
        ".lru-report-main-title{font-size:18pt;font-weight:bold}" +
        ".lru-report-date{font-size:10pt;color:#555;margin-top:4pt}" +
        ".lru-report-section{margin-bottom:14pt;page-break-inside:avoid}" +
        ".lru-report-sec-title{font-size:13pt;font-weight:bold;margin-bottom:6pt;display:flex;align-items:center;gap:6pt}" +
        ".lru-sec-num{background:#000;color:#fff;border-radius:50%;width:20pt;height:20pt;display:inline-flex;align-items:center;justify-content:center;font-size:9pt;font-weight:bold;flex-shrink:0}" +
        ".lru-report-sec-body{font-size:11pt;line-height:1.7;color:#111}" +
        "table{border-collapse:collapse;width:100%;margin:6pt 0}" +
        "th,td{border:1pt solid #000;padding:4pt 8pt;font-size:10pt;text-align:left}" +
        "th{background:#f0f0f0;font-weight:bold}" +
        "@media print{body{padding:15mm 20mm}}" +
        "</style></head><body>" +
        preview.innerHTML +
        "</body></html>";
      var w = window.open("", "_blank");
      if (w) {
        w.document.write(content);
        w.document.close();
        setTimeout(function () { w.print(); }, 500);
      } else {
        showToastSafe("Браузер қалқымалы терезені бұғаттады. Рұқсат беріңіз.", "info");
      }
    });
  }

  // ─────────────────────────────────────────────────────────────
  // CSV EXPORT
  // ─────────────────────────────────────────────────────────────
  function bindExportCsv() {
    var btn = document.getElementById("lru-btn-export-csv");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var tableData = getTableDataForReport();
      if (!tableData.rows.length) {
        showToastSafe("Кестеде деректер жоқ.", "info");
        return;
      }
      var lines = [tableData.headers.map(function (h) { return '"' + h.replace(/"/g, '""') + '"'; }).join(",")];
      tableData.rows.forEach(function (row) {
        lines.push(row.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","));
      });
      var csv = lines.join("\n");
      var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      var titleSlug = (val("lab-report-title") || "lab_data").replace(/[^a-zA-Z0-9а-яА-ЯәіңғүұқөһӘІҢҒҮҰҚӨҺ]/g, "_").slice(0, 40);
      a.download = titleSlug + ".csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToastSafe("CSV жүктелді!", "success");
    });
  }

  // ─────────────────────────────────────────────────────────────
  // UTILITIES
  // ─────────────────────────────────────────────────────────────
  function escHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + " Б";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " КБ";
    return (bytes / (1024 * 1024)).toFixed(1) + " МБ";
  }

  function showToastSafe(msg, type) {
    if (window.showToast) window.showToast(msg, type || "info");
  }

  // ─────────────────────────────────────────────────────────────
  // INIT
  // ─────────────────────────────────────────────────────────────
  function init() {
    bindTabButtons();
    bindNavButtons();
    bindFileUpload();
    bindImportCsv();
    bindAiAnalyze();
    bindTableControls();
    bindErrorCalc();
    bindStats();
    bindPlotChart();
    bindGenerateReport();
    bindPrint();
    bindExportCsv();
    bindAutoSave();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.LabReportModule = { onEnter: onEnter };

})();
