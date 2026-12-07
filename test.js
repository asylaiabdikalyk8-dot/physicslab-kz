(function () {
  "use strict";

  var testQuestions = [];
  var currentQuestionIdx = 0;
  var userAnswers = [];
  var timerInterval = null;
  var timeLeft = 0;
  var testActive = false;

  function onEnter() {
    // history loaded by app.js
  }

  function getQuestionBank(moduleFilter) {
    if (!window.TEST_QUESTIONS) return [];
    if (moduleFilter === "all") return window.TEST_QUESTIONS.slice();
    return window.TEST_QUESTIONS.filter(function (q) { return q.moduleId === moduleFilter; });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function startTest() {
    var moduleVal = document.getElementById("test-module-select") ? document.getElementById("test-module-select").value : "all";
    var countVal = document.getElementById("test-count-select") ? parseInt(document.getElementById("test-count-select").value) : 10;
    var timeVal = document.getElementById("test-time-select") ? parseInt(document.getElementById("test-time-select").value) : 20;

    var bank = getQuestionBank(moduleVal);
    if (!bank.length) {
      if (window.showToast) window.showToast("Бұл модуль бойынша сұрақтар жоқ.", "warn");
      return;
    }
    testQuestions = shuffle(bank).slice(0, Math.min(countVal, bank.length));
    currentQuestionIdx = 0;
    userAnswers = testQuestions.map(function () { return null; });
    testActive = true;

    document.getElementById("test-setup-panel").hidden = true;
    document.getElementById("test-active-panel").hidden = false;
    document.getElementById("test-results-panel").hidden = true;

    if (timeVal > 0) {
      timeLeft = timeVal * 60;
      startTimer();
    } else {
      timeLeft = 0;
      var timerEl = document.getElementById("test-timer");
      if (timerEl) timerEl.hidden = true;
    }

    renderQuestion();
  }

  function startTimer() {
    var timerEl = document.getElementById("test-timer");
    if (timerEl) timerEl.hidden = false;
    clearInterval(timerInterval);
    timerInterval = setInterval(function () {
      timeLeft--;
      updateTimerDisplay();
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        finishTest();
      }
    }, 1000);
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    var el = document.getElementById("test-timer-display");
    if (!el) return;
    var m = Math.floor(Math.max(timeLeft, 0) / 60);
    var s = Math.max(timeLeft, 0) % 60;
    el.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    var timerEl = document.getElementById("test-timer");
    if (timerEl) timerEl.classList.toggle("timer-urgent", timeLeft <= 60 && timeLeft > 0);
  }

  function renderQuestion() {
    if (!testQuestions.length) return;
    var q = testQuestions[currentQuestionIdx];
    var total = testQuestions.length;
    var idx = currentQuestionIdx;

    var counter = document.getElementById("test-question-counter");
    if (counter) counter.textContent = (idx + 1) + " / " + total;

    var fill = document.getElementById("test-progress-fill");
    if (fill) fill.style.width = ((idx + 1) / total * 100) + "%";

    var progressBar = document.querySelector(".test-progress-bar");
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", String(idx + 1));
      progressBar.setAttribute("aria-valuemax", String(total));
    }

    var modTag = document.getElementById("test-q-module");
    if (modTag) modTag.textContent = q.moduleName || q.moduleId;

    var qText = document.getElementById("test-q-text");
    if (qText) qText.textContent = q.question;

    var qFormula = document.getElementById("test-q-formula");
    if (qFormula) qFormula.hidden = true;

    var feedback = document.getElementById("answer-feedback");
    if (feedback) { feedback.hidden = true; feedback.textContent = ""; }

    if (q.type === "mc") {
      renderMCOptions(q);
    } else {
      renderNumericalInput(q);
    }
  }

  function renderMCOptions(q) {
    var optionsDiv = document.getElementById("test-answer-options");
    var numDiv = document.getElementById("test-numerical-answer");
    if (optionsDiv) optionsDiv.hidden = false;
    if (numDiv) numDiv.hidden = true;
    if (!optionsDiv) return;
    optionsDiv.innerHTML = "";
    (q.options || []).forEach(function (opt, i) {
      var btn = document.createElement("button");
      btn.className = "answer-option";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.textContent = opt;
      btn.addEventListener("click", function () {
        optionsDiv.querySelectorAll(".answer-option").forEach(function (b) {
          b.classList.remove("selected");
          b.setAttribute("aria-checked", "false");
        });
        btn.classList.add("selected");
        btn.setAttribute("aria-checked", "true");
        userAnswers[currentQuestionIdx] = i;
      });
      optionsDiv.appendChild(btn);
    });
    // restore selection
    if (userAnswers[currentQuestionIdx] !== null) {
      var btns = optionsDiv.querySelectorAll(".answer-option");
      if (btns[userAnswers[currentQuestionIdx]]) {
        btns[userAnswers[currentQuestionIdx]].classList.add("selected");
        btns[userAnswers[currentQuestionIdx]].setAttribute("aria-checked", "true");
      }
    }
  }

  function renderNumericalInput(q) {
    var optionsDiv = document.getElementById("test-answer-options");
    var numDiv = document.getElementById("test-numerical-answer");
    if (optionsDiv) optionsDiv.hidden = true;
    if (numDiv) numDiv.hidden = false;
    var numInput = document.getElementById("test-num-input");
    var unitEl = document.getElementById("test-num-unit");
    if (numInput) numInput.value = userAnswers[currentQuestionIdx] !== null ? String(userAnswers[currentQuestionIdx]) : "";
    if (unitEl) unitEl.textContent = q.unit || "";
  }

  function submitAnswer() {
    var q = testQuestions[currentQuestionIdx];
    var feedback = document.getElementById("answer-feedback");
    var isCorrect = false;

    if (q.type === "mc") {
      var sel = userAnswers[currentQuestionIdx];
      if (sel === null) {
        if (window.showToast) window.showToast("Жауап таңдаңыз.", "warn");
        return;
      }
      isCorrect = sel === q.correctIndex;
      if (feedback) {
        feedback.hidden = false;
        if (isCorrect) {
          feedback.className = "answer-feedback feedback-correct";
          feedback.textContent = "✓ Дұрыс! " + (q.explanation || "");
        } else {
          feedback.className = "answer-feedback feedback-wrong";
          feedback.textContent = "✗ Қате. Дұрыс жауап: " + q.options[q.correctIndex] + ". " + (q.explanation || "");
        }
      }
    } else {
      var numInput = document.getElementById("test-num-input");
      if (!numInput) return;
      var val = parseFloat(numInput.value);
      if (isNaN(val)) {
        if (window.showToast) window.showToast("Сандық мән енгізіңіз.", "warn");
        return;
      }
      userAnswers[currentQuestionIdx] = val;
      var correct = q.answer;
      var tol = Math.abs(correct) * 0.05 + 0.001;
      isCorrect = Math.abs(val - correct) <= tol;
      if (feedback) {
        feedback.hidden = false;
        if (isCorrect) {
          feedback.className = "answer-feedback feedback-correct";
          feedback.textContent = "✓ Дұрыс! Жауап: " + correct + " " + (q.unit || "");
        } else {
          feedback.className = "answer-feedback feedback-wrong";
          feedback.textContent = "✗ Қате. Дұрыс жауап: " + correct + " " + (q.unit || "");
        }
      }
    }

    // auto-advance after short delay
    setTimeout(function () {
      if (currentQuestionIdx < testQuestions.length - 1) {
        currentQuestionIdx++;
        renderQuestion();
      } else {
        finishTest();
      }
    }, 1200);
  }

  function skipQuestion() {
    if (currentQuestionIdx < testQuestions.length - 1) {
      currentQuestionIdx++;
      renderQuestion();
    } else {
      finishTest();
    }
  }

  function finishTest() {
    clearInterval(timerInterval);
    testActive = false;
    var correct = 0;
    testQuestions.forEach(function (q, i) {
      var ans = userAnswers[i];
      if (ans === null) return;
      if (q.type === "mc") {
        if (ans === q.correctIndex) correct++;
      } else {
        var tol = Math.abs(q.answer) * 0.05 + 0.001;
        if (Math.abs(ans - q.answer) <= tol) correct++;
      }
    });
    var total = testQuestions.length;
    var pct = total > 0 ? Math.round(correct / total * 100) : 0;

    document.getElementById("test-active-panel").hidden = true;
    document.getElementById("test-results-panel").hidden = false;

    var ringText = document.getElementById("score-ring-text");
    if (ringText) ringText.textContent = pct + "%";

    var ringCircle = document.getElementById("score-ring-circle");
    if (ringCircle) {
      var circumference = 314;
      var offset = circumference - (pct / 100) * circumference;
      ringCircle.style.strokeDashoffset = String(offset);
      ringCircle.style.stroke = pct >= 80 ? "#34d399" : pct >= 50 ? "#f59e0b" : "#f87171";
    }

    var summary = document.getElementById("test-results-summary");
    if (summary) {
      summary.textContent = "Дұрыс жауап: " + correct + " / " + total + " (" + pct + "%)";
    }

    renderResultsBreakdown(correct, total, pct);

    // determine module label
    var moduleSelect = document.getElementById("test-module-select");
    var moduleLabel = moduleSelect ? (moduleSelect.options[moduleSelect.selectedIndex] ? moduleSelect.options[moduleSelect.selectedIndex].text : "Аралас") : "Аралас";

    if (window.DataModule) {
      window.DataModule.saveTestResult(moduleLabel, correct, total, pct);
    }
  }

  function renderResultsBreakdown(correct, total, pct) {
    var breakdown = document.getElementById("results-breakdown");
    if (!breakdown) return;
    var html = "<div class='breakdown-grid'>";
    testQuestions.forEach(function (q, i) {
      var ans = userAnswers[i];
      var isCorrect = false;
      if (ans !== null) {
        if (q.type === "mc") isCorrect = ans === q.correctIndex;
        else isCorrect = Math.abs(ans - q.answer) <= Math.abs(q.answer) * 0.05 + 0.001;
      }
      html += "<div class='breakdown-item breakdown-" + (ans === null ? "skip" : isCorrect ? "correct" : "wrong") + "'>" +
        "<span class='breakdown-num'>" + (i + 1) + "</span>" +
        "<span class='breakdown-status'>" + (ans === null ? "—" : isCorrect ? "✓" : "✗") + "</span>" +
        "</div>";
    });
    html += "</div>";
    html += "<p class='breakdown-summary'>Нәтиже: <strong>" + correct + " / " + total + "</strong> — " + pct + "%</p>";
    breakdown.innerHTML = html;
  }

  // ── Button wiring ─────────────────────────────────────────────
  var btnStartTest = document.getElementById("btn-start-test");
  if (btnStartTest) btnStartTest.addEventListener("click", startTest);

  var btnSubmit = document.getElementById("btn-test-submit");
  if (btnSubmit) btnSubmit.addEventListener("click", submitAnswer);

  var btnSkip = document.getElementById("btn-test-skip");
  if (btnSkip) btnSkip.addEventListener("click", skipQuestion);

  var btnFinish = document.getElementById("btn-test-finish");
  if (btnFinish) btnFinish.addEventListener("click", finishTest);

  var btnRetry = document.getElementById("btn-test-retry");
  if (btnRetry) {
    btnRetry.addEventListener("click", function () {
      document.getElementById("test-results-panel").hidden = true;
      document.getElementById("test-setup-panel").hidden = false;
    });
  }

  var btnReview = document.getElementById("btn-test-review");
  if (btnReview) {
    btnReview.addEventListener("click", function () {
      if (window.showToast) window.showToast("Жауаптарды қарау режимі жоғарыдағы кестеде.", "info");
    });
  }

  window.TestModule = { onEnter: onEnter };

})();
