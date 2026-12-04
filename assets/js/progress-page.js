/* Progress page */
(function () {
  "use strict";

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return JRE.escape(s); }
  function pct(n, d) { return d ? Math.min(100, Math.round(n / d * 100)) : 0; }

  function lastNDays(n) {
    var out = [];
    for (var i = n - 1; i >= 0; i--) out.push(JRE.addDays(new Date(), -i));
    return out;
  }

  function minutesOn(key) {
    var d = JRE.state.activity[key];
    return d ? (d.minutes || 0) : 0;
  }

  function weekStats() {
    var keys = lastNDays(7).map(function (d) { return JRE.todayKey(d); });
    var mocks = JRE.state.mocks.filter(function (m) {
      var d = new Date(m.date);
      return !isNaN(d) && keys.indexOf(JRE.todayKey(d)) >= 0;
    }).length;
    var quiz = JRE.state.quiz.filter(function (q) {
      var d = new Date(q.date);
      return !isNaN(d) && keys.indexOf(JRE.todayKey(d)) >= 0;
    }).length;
    var minutes = keys.reduce(function (a, k) { return a + minutesOn(k); }, 0);
    return { mocks: mocks, quiz: quiz, minutes: minutes };
  }

  function refreshStats() {
    var s = JRE.stats();
    qsa("[data-stat-streak]").forEach(function (el) { el.textContent = s.streak; });
    qsa("[data-stat-check]").forEach(function (el) { el.textContent = s.checklistDone; });
    qsa("[data-stat-mocks]").forEach(function (el) { el.textContent = s.mockCount; });
    qsa("[data-stat-quiz]").forEach(function (el) { el.textContent = s.quizBest ? s.quizBest + "%" : "—"; });
    qsa("[data-overall-pct]").forEach(function (el) { el.textContent = s.overall + "%"; });
    var ring = qs("[data-overall-ring]");
    if (ring) ring.style.setProperty("--p", s.overall);
    qsa("[data-checklist-chip]").forEach(function (el) { el.textContent = s.checklistDone + " / " + s.checklistTotal; });

    var days = JRE.daysToExam();
    var greeting = qs("[data-progress-greeting]");
    if (greeting) greeting.textContent = days > 0 ? "距考試 " + days + " 日，你已經完成 " + s.overall + "%" : "考試已舉行，辛苦了";
    var advice = qs("[data-progress-advice]");
    if (advice) {
      var text;
      if (s.checklistDone === 0) text = "由 Day 1 開始：做一次 60 分鐘診斷，唔需要寫全文，只寫大綱。";
      else if (s.mockCount === 0) text = "清單已開始。下一步是做一次單卷，讓自己感受真實時間壓力。";
      else if (s.quizBest && s.quizBest < 70) text = "模擬試有紀錄，但語文分數偏低。先處理最常錯的兩類題，再開新卷。";
      else if (s.overall >= 70) text = "進度不錯。現在的重點不是學新東西，而是穩定、收筆及檢討。";
      else text = "保持節奏。每次練習後寫低一個要改的習慣，比再做十題更有用。";
      advice.textContent = text;
    }
    updateGoals();
    renderHeatmap();
    renderAchievements();
  }

  function renderHeatmap() {
    var box = qs("[data-heatmap]");
    if (!box) return;
    var days = lastNDays(42);
    box.innerHTML = days.map(function (d) {
      var key = JRE.todayKey(d);
      var m = minutesOn(key);
      var level = m <= 0 ? 0 : m < 15 ? 1 : m < 30 ? 2 : m < 60 ? 3 : 4;
      var label = (d.getMonth() + 1) + "/" + d.getDate() + " · " + m + " 分鐘";
      return '<div class="heat-cell" data-level="' + level + '" data-label="' + esc(label) + '" title="' + esc(label) + '"></div>';
    }).join("");
  }

  function renderQuizHistory() {
    var box = qs("[data-quiz-history]");
    if (!box) return;
    var list = (JRE.state.quiz || []).slice(-8).reverse();
    var count = qs("[data-quiz-count]");
    if (count) count.textContent = JRE.state.quiz.length + " 次";
    if (!list.length) { box.innerHTML = '<p class="small muted">未有測驗紀錄。去題庫做一次 5 分鐘快測。</p>'; return; }
    box.innerHTML = list.map(function (q) {
      var p = Math.round(q.score / q.total * 100);
      var d = new Date(q.date);
      return '<div class="history-row"><span class="date">' + (d.getMonth() + 1) + "/" + d.getDate() + '</span><span style="flex:1"><b>' + (q.type === "zh" ? "中文語文" : "English usage") + '</b><br><span class="muted">' + q.score + " / " + q.total + '</span></span><span class="score">' + p + "%</span></div>";
    }).join("");
  }

  function renderMockHistory() {
    var box = qs("[data-mock-history]");
    if (!box) return;
    var list = (JRE.state.mocks || []).slice(-6).reverse();
    var count = qs("[data-mock-count]");
    if (count) count.textContent = JRE.state.mocks.length + " 次";
    if (!list.length) { box.innerHTML = '<p class="small muted">未有模擬試紀錄。去考一次單卷，建立基準。</p>'; return; }
    box.innerHTML = list.map(function (m) {
      var d = new Date(m.date);
      var score = (m.total != null && m.max) ? m.total + " / " + m.max : "—";
      var notes = m.notes ? '<details class="answer" style="margin-top:2px"><summary>檢討筆記</summary><div class="answer-body">' + esc(m.notes) + "</div></details>" : "";
      return '<div style="padding:9px 0;border-bottom:1px solid var(--line)"><div class="history-row" style="padding:0;border:0"><span class="date">' + (d.getMonth() + 1) + "/" + d.getDate() + '</span><span style="flex:1"><b>' + esc(m.title || m.setCode) + '</b><br><span class="muted">' + esc(m.modeLabel || m.mode) + " · " + m.minutes + " 分鐘</span></span><span class=\"score\">" + score + "</span></div>" + notes + "</div>";
    }).join("");
  }

  function allPrompts() {
    return (JRE.data.chinesePrompts || []).map(function (p) { return { id: p.id, title: p.title, type: "中文", link: "practice.html#zh" }; })
      .concat((JRE.data.englishTasks || []).map(function (p) { return { id: p.id, title: p.title, type: "English", link: "practice.html#en" }; }));
  }

  function renderBookmarks() {
    var box = qs("[data-bookmark-list]");
    if (!box) return;
    var all = allPrompts();
    var items = JRE.state.bookmarks.map(function (id) {
      return all.filter(function (p) { return p.id === id; })[0];
    }).filter(Boolean);
    var count = qs("[data-bookmark-count]");
    if (count) count.textContent = items.length;
    if (!items.length) { box.innerHTML = '<p class="small muted">未有收藏。在題庫點擊書籤圖示即可收藏。</p>'; return; }
    box.innerHTML = items.map(function (p) {
      return '<div class="row row--between" style="padding:8px 0;border-bottom:1px solid var(--line)"><span><span class="chip">' + esc(p.type) + '</span> <a href="' + p.link + '" style="text-decoration:none;font-size:12.5px">' + esc(p.title) + "</a></span><button class=\"bookmark-btn is-on\" data-bookmark=\"" + p.id + "\" aria-pressed=\"true\"><span class=\"bookmark-label\">已收藏</span></button></div>";
    }).join("");
  }

  function renderCompleted() {
    var box = qs("[data-completed-list]");
    if (!box) return;
    var all = allPrompts().concat([
      { id: "paper1", title: "英文個案卷模組", type: "模組", link: "paper1.html" },
      { id: "paper2", title: "中文政策卷模組", type: "模組", link: "paper2.html" }
    ]);
    var items = Object.keys(JRE.state.completed).map(function (id) {
      return all.filter(function (p) { return p.id === id; })[0] || { id: id, title: id, type: "其他", link: "practice.html" };
    });
    var count = qs("[data-completed-count]");
    if (count) count.textContent = items.length;
    if (!items.length) { box.innerHTML = '<p class="small muted">未標記任何題目為完成。</p>'; return; }
    box.innerHTML = items.map(function (p) {
      return '<div class="row row--between" style="padding:8px 0;border-bottom:1px solid var(--line)"><span><span class="chip chip--jade">' + esc(p.type) + '</span> <a href="' + p.link + '" style="text-decoration:none;font-size:12.5px">' + esc(p.title) + "</a></span><span class=\"saved-indicator\">✓</span></div>";
    }).join("");
  }

  function achievementsState() {
    var s = JRE.stats();
    var visited = Object.keys(JRE.state.visitedPages || {}).filter(function (k) {
      return ["index", "exam-guide", "paper1", "paper2", "practice", "mock", "past-papers", "resources", "progress", "reference"].indexOf(k) >= 0;
    }).length;
    var quizAce = JRE.state.quiz.some(function (q) { return q.total && q.score / q.total >= 0.8; });
    return {
      "first-step": s.checklistDone > 0,
      "quiz-ace": quizAce,
      "mock-one": s.mockCount >= 1,
      "mock-three": s.mockCount >= 3,
      "streak-7": s.streak >= 7,
      "bookmark-10": s.bookmarks >= 10,
      "flash-20": s.flashKnown >= 20,
      "all-modules": visited >= 8,
      _visited: visited
    };
  }

  function renderAchievements() {
    var box = qs("[data-achievements]");
    if (!box) return;
    var state = achievementsState();
    box.innerHTML = (JRE.data.achievements || []).map(function (a) {
      var on = !!state[a.id];
      return '<div class="achievement' + (on ? " is-unlocked" : "") + '"><div class="medal">' + (on ? "✓" : "·") + '</div><div><b>' + esc(a.title) + "</b><span>" + esc(a.desc) + "</span>" + (a.id === "all-modules" ? '<span style="display:block;margin-top:2px">已到訪 ' + state._visited + " / 10 個核心頁面</span>" : "") + "</div></div>";
    }).join("");
  }

  function updateGoals() {
    var w = weekStats();
    var goals = JRE.state.goals || { mocks: 2, drills: 8, minutes: 600 };
    var actual = { mocks: w.mocks, drills: w.quiz, minutes: w.minutes };
    qsa("[data-goal]").forEach(function (input) {
      var key = input.getAttribute("data-goal");
      input.value = goals[key] != null ? goals[key] : 0;
      var label = qs('[data-goal-label="' + key + '"]');
      if (label) label.textContent = input.value;
      var bar = qs('[data-goal-bar="' + key + '"]');
      if (bar) bar.style.width = pct(actual[key], Number(input.value) || 1) + "%";
    });
    qsa("[data-goal]").forEach(function (input) {
      if (input.getAttribute("data-bound") === "1") return;
      input.setAttribute("data-bound", "1");
      input.addEventListener("input", function () {
        var key = input.getAttribute("data-goal");
        JRE.state.goals[key] = Number(input.value);
        JRE.save();
        var label = qs('[data-goal-label="' + key + '"]');
        if (label) label.textContent = input.value;
        updateGoals();
      });
    });
  }

  function renderActivity() {
    var box = qs("[data-activity-list]");
    if (!box) return;
    var keys = Object.keys(JRE.state.activity).sort().reverse().slice(0, 7);
    if (!keys.length) { box.innerHTML = '<p class="small muted">未有活動紀錄。完成一項任務或測驗後會出現在這裡。</p>'; return; }
    var html = "";
    keys.forEach(function (k) {
      var d = JRE.state.activity[k];
      var labels = (d.labels || []).slice(-4).reverse();
      html += '<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row row--between"><span class="mono small muted">' + k + '</span><span class="chip">' + (d.minutes || 0) + ' 分鐘</span></div>';
      if (labels.length) html += '<div class="small" style="margin-top:3px">' + labels.map(esc).join(" · ") + "</div>";
      html += "</div>";
    });
    box.innerHTML = html;
  }

  function init() {
    var checklist = qs("[data-checklist]");
    if (checklist) JRE.renderChecklist(checklist, { showDate: true });
    refreshStats();
    renderQuizHistory();
    renderMockHistory();
    renderBookmarks();
    renderCompleted();
    renderActivity();

    document.addEventListener("jre:progress", function () {
      refreshStats();
      renderQuizHistory();
      renderMockHistory();
      renderBookmarks();
      renderCompleted();
      renderActivity();
    });

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-bookmark]")) setTimeout(function () { renderBookmarks(); refreshStats(); }, 80);
    });

    var exportBtn = qs("[data-export-progress]");
    if (exportBtn) exportBtn.addEventListener("click", function () { JRE.exportAll(); JRE.toast("已匯出進度"); });
    var importInput = qs("[data-import-progress]");
    if (importInput) importInput.addEventListener("change", function () {
      var file = importInput.files && importInput.files[0];
      if (!file) return;
      JRE.importAll(file, function (ok) {
        if (ok) { JRE.toast("已匯入，重新載入中…"); setTimeout(function () { location.reload(); }, 600); }
        else JRE.toast("匯入失敗：檔案格式不正確。", "warn");
      });
    });
    var reset = qs("[data-reset-progress]");
    if (reset) reset.addEventListener("click", function () {
      if (!window.confirm("確定清除所有進度？此動作不能復原。")) return;
      if (!window.confirm("最後確認：清單、測驗、模擬試、收藏及筆記都會刪除。")) return;
      JRE.resetState();
      location.reload();
    });
  }

  document.addEventListener("jre:ready", init);
})();
