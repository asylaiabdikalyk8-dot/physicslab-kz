(function () {
  "use strict";

  // ── Public API exposed to other modules ───────────────────────
  window.DataModule = {
    saveTopicRead: saveTopicRead,
    saveProblemSolved: saveProblemSolved,
    saveLabDone: saveLabDone,
    saveTestResult: saveTestResult,
    getProgress: getProgress,
    getTestHistory: getTestHistory
  };

  async function saveTopicRead(moduleId, moduleName, topicId, topicName) {
    if (!window.CodeBoxData) return;
    try {
      await window.CodeBoxData.save(
        { moduleId: moduleId, moduleName: moduleName, topicId: topicId, topicName: topicName, when: Date.now() },
        { kind: "topic_read", public: false }
      );
    } catch (e) {
      console.warn("saveTopicRead failed:", e);
    }
  }

  async function saveProblemSolved(problemId, moduleId, difficulty, correct) {
    if (!window.CodeBoxData) return;
    try {
      await window.CodeBoxData.save(
        { problemId: problemId, moduleId: moduleId, difficulty: difficulty, correct: correct, when: Date.now() },
        { kind: "problem_solved", public: false }
      );
    } catch (e) {
      console.warn("saveProblemSolved failed:", e);
    }
  }

  async function saveLabDone(labId, labName) {
    if (!window.CodeBoxData) return;
    try {
      await window.CodeBoxData.save(
        { labId: labId, labName: labName, when: Date.now() },
        { kind: "lab_done", public: false }
      );
    } catch (e) {
      console.warn("saveLabDone failed:", e);
    }
  }

  async function saveTestResult(moduleLabel, correct, total, pct) {
    if (!window.CodeBoxData) return;
    try {
      await window.CodeBoxData.save(
        { module: moduleLabel, correct: correct, total: total, pct: pct, when: Date.now() },
        { kind: "test_result", public: false }
      );
    } catch (e) {
      console.warn("saveTestResult failed:", e);
    }
  }

  async function getProgress() {
    if (!window.CodeBoxData) return { topics: [], problems: [], labs: [], tests: [] };
    try {
      const [topics, problems, labs, tests] = await Promise.all([
        window.CodeBoxData.find({ kind: "topic_read", scope: "mine" }),
        window.CodeBoxData.find({ kind: "problem_solved", scope: "mine" }),
        window.CodeBoxData.find({ kind: "lab_done", scope: "mine" }),
        window.CodeBoxData.find({ kind: "test_result", scope: "mine" })
      ]);
      return {
        topics: topics.map(function (d) { return d.value; }),
        problems: problems.map(function (d) { return d.value; }),
        labs: labs.map(function (d) { return d.value; }),
        tests: tests.map(function (d) { return d.value; })
      };
    } catch (e) {
      console.warn("getProgress failed:", e);
      return { topics: [], problems: [], labs: [], tests: [] };
    }
  }

  async function getTestHistory(limit) {
    if (!window.CodeBoxData) return [];
    try {
      const docs = await window.CodeBoxData.find({
        kind: "test_result",
        scope: "mine",
        sort: "created_when",
        order: "desc",
        limit: limit || 20
      });
      return docs.map(function (d) { return d.value; });
    } catch (e) {
      console.warn("getTestHistory failed:", e);
      return [];
    }
  }

})();
