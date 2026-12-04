/* Mock exam engine — setup, timer, answers, review, history */
(function () {
  "use strict";

  var MODES = {
    full: { label: "全卷實戰", minutes: 180, papers: ["en", "zh"], note: "English + 中文，兩題同場" },
    en: { label: "英文單卷", minutes: 100, papers: ["en"], note: "只做英文個案題" },
    zh: { label: "中文單卷", minutes: 80, papers: ["zh"], note: "只做中文政策題" },
    sprint: { label: "30 分鐘衝刺", minutes: 30, papers: ["en", "zh"], note: "只寫兩題大綱、主題句及每題一個建議" }
  };

  var CRITERIA = [
    { key: "task", label: "任務回應 Task fulfilment" },
    { key: "analysis", label: "分析深度 Analysis" },
    { key: "structure", label: "結構與銜接 Structure" },
    { key: "language", label: "語言準確度 Language" },
    { key: "feasibility", label: "可行性 Feasibility" }
  ];

  var setup = { mode: "full", set: "mock-a", custom: null };
  var session = null;
  var timer = null;
  var saveTimers = {};
  var reviewScores = {};
  var reviewSaved = false;

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return JRE.escape(s); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function formatTime(sec) {
    sec = Math.max(0, sec);
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return (h > 0 ? h + ":" : "") + pad(m) + ":" + pad(s);
  }
  function countWords(text, lang) {
    text = text || "";
    if (lang === "en") {
      var t = text.trim();
      return t ? t.split(/\s+/).filter(Boolean).length : 0;
    }
    var han = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    var latin = (text.match(/[A-Za-z]+/g) || []).length;
    return han + latin;
  }
  function shortDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "—";
    return (d.getMonth() + 1) + "/" + d.getDate() + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function currentSet() { return JRE.getMockSet(setup.set); }
  function getEn() {
    if (setup.custom && setup.custom.type === "en") return JRE.getEnglishTask(setup.custom.id);
    var s = currentSet();
    return s ? JRE.getEnglishTask(s.en) : null;
  }
  function getZh() {
    if (setup.custom && setup.custom.type === "zh") return JRE.getChinesePrompt(setup.custom.id);
    var s = currentSet();
    return s ? JRE.getChinesePrompt(s.zh) : null;
  }
  function draftBase() {
    if (setup.custom) return "custom-" + setup.custom.type + "-" + setup.custom.id;
    return setup.set;
  }
  function modeInfo() { return MODES[setup.mode]; }

  /* ==================== setup UI ==================== */
  function renderSets() {
    var box = qs("[data-set-list]");
    if (!box) return;
    var sets = (JRE.data && JRE.data.mockSets) || [];
    box.innerHTML = sets.map(function (s) {
      var active = !setup.custom && setup.set === s.id;
      return '<button class="card' + (active ? " is-selected" : "") + '" data-set="' + s.id + '" style="text-align:left;padding:16px;cursor:pointer">' +
        '<div class="row row--between" style="margin-bottom:7px"><span class="badge' + (active ? " badge--accent" : "") + '">' + esc(s.code) + '</span><span class="tag">' + esc(s.tag) + "</span></div>" +
        '<b style="font-family:var(--serif);font-size:1rem;display:block">' + esc(s.title) + "</b>" +
        '<span class="small muted" style="display:block;margin-top:2px">' + esc(s.subtitle) + "</span>" +
        (active ? '<span class="saved-indicator" style="display:block;margin-top:8px">已選擇</span>' : "") +
        "</button>";
    }).join("");
    qsa("[data-set]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        setup.set = b.getAttribute("data-set");
        setup.custom = null;
        renderSets();
        renderCustomBanner();
        renderSummary();
      });
    });
  }

  function renderCustomBanner() {
    var box = qs("[data-custom-banner]");
    if (!box) return;
    if (!setup.custom) { box.innerHTML = ""; return; }
    var task = setup.custom.type === "en" ? JRE.getEnglishTask(setup.custom.id) : JRE.getChinesePrompt(setup.custom.id);
    if (!task) { box.innerHTML = ""; return; }
    box.innerHTML = '<div class="card" style="margin-top:14px;border-color:var(--accent);background:var(--accent-soft)">' +
      '<div class="row row--between"><span class="tag" style="color:var(--accent-deep)">已從題庫載入</span><span class="chip chip--accent">' + (setup.custom.type === "en" ? "English case" : "中文題") + "</span></div>" +
      '<b style="display:block;font-family:var(--serif);font-size:1.05rem;margin-top:6px">' + esc(task.title) + "</b>" +
      '<p class="small" style="margin:4px 0 8px">' + esc(task.background ? task.background.slice(0, 90) + "…" : "") + "</p>" +
      '<button class="btn btn--ghost btn--sm" data-clear-custom>改用完整模擬卷</button></div>';
    var clear = qs("[data-clear-custom]", box);
    if (clear) clear.addEventListener("click", function () {
      setup.custom = null;
      setup.mode = "full";
      renderAllSetup();
    });
  }

  function renderMode() {
    qsa("[data-mode]").forEach(function (b) {
      var on = b.getAttribute("data-mode") === setup.mode;
      b.classList.toggle("is-active", on);
    });
  }

  function renderSummary() {
    var box = qs("[data-summary]");
    if (!box) return;
    var m = modeInfo();
    var set = currentSet();
    var en = getEn();
    var zh = getZh();
    var title = setup.custom ? (setup.custom.type === "en" ? en.title : zh.title) : (set ? set.title : "未選擇試卷");
    var sub = setup.custom ? "題庫自選 · " + (setup.custom.type === "en" ? "英文單卷" : "中文單卷") : (set ? set.subtitle : "");
    box.innerHTML = '<span class="tag">Your setup</span>' +
      '<h3 class="card-title" style="margin-top:6px">' + esc(title) + "</h3>" +
      '<p class="small muted">' + esc(sub) + "</p>" +
      '<div class="pill-row" style="margin-top:12px"><span class="chip chip--accent">' + m.label + '</span><span class="chip">' + m.minutes + ' 分鐘</span><span class="chip">' + m.papers.length + " 題</span></div>" +
      '<div class="table-wrap" style="margin-top:14px"><table class="table--compact"><tbody>' +
      '<tr><td>English</td><td>' + (en ? "✓ " + esc(en.title) : "—") + "</td></tr>" +
      '<tr><td>中文</td><td>' + (zh ? "✓ " + esc(zh.title) : "—") + "</td></tr>" +
      "</tbody></table></div>" +
      '<p class="small muted" style="margin:12px 0 0">' + esc(m.note) + "</p>";

    var note = qs("[data-start-note]");
    if (note) note.textContent = m.label + " · " + m.minutes + " 分鐘 · " + (setup.custom ? "題庫自選" : set ? "Set " + set.code : "未選擇");
  }

  function renderHistory() {
    var box = qs("[data-mock-history]");
    if (!box) return;
    var list = (JRE.state.mocks || []).slice(-5).reverse();
    if (!list.length) {
      box.innerHTML = '<p class="small muted">未有紀錄。完成第一次模擬試後，會顯示在這裡。</p>';
      return;
    }
    box.innerHTML = list.map(function (m) {
      var score = (m.total != null && m.max) ? Math.round(m.total / m.max * 100) + "%" : "—";
      return '<div class="history-row"><span class="date">' + shortDate(m.date) + '</span><span style="flex:1"><b>' + esc(m.title || m.setCode || "模擬試") + '</b><br><span class="muted">' + esc(m.modeLabel || m.mode || "") + "</span></span><span class=\"score\">" + score + "</span></div>";
    }).join("");
  }

  function renderAllSetup() {
    renderMode();
    renderSets();
    renderCustomBanner();
    renderSummary();
    renderHistory();
  }

  /* ==================== start ==================== */
  function startExam() {
    var m = modeInfo();
    var en = m.papers.indexOf("en") >= 0 ? getEn() : null;
    var zh = m.papers.indexOf("zh") >= 0 ? getZh() : null;
    if (m.papers.indexOf("en") >= 0 && !en) { JRE.toast("未找到英文個案，請重新選擇試卷。", "warn"); return; }
    if (m.papers.indexOf("zh") >= 0 && !zh) { JRE.toast("未找到中文題目，請重新選擇試卷。", "warn"); return; }

    session = {
      mode: setup.mode,
      modeLabel: m.label,
      set: setup.custom ? { code: "CUSTOM", title: setup.custom.type === "en" ? en.title : zh.title } : currentSet(),
      en: en,
      zh: zh,
      papers: m.papers,
      active: m.papers[0],
      total: m.minutes * 60,
      remaining: m.minutes * 60,
      answers: { en: "", zh: "" },
      warnings: {},
      draftBase: draftBase(),
      startedAt: Date.now(),
      submitted: false
    };

    m.papers.forEach(function (p) {
      session.answers[p] = JRE.getDraft("mock|" + session.draftBase + "|" + p) || "";
    });

    document.getElementById("examMode").classList.add("is-active");
    document.body.classList.add("is-modal-open");
    document.body.style.overflow = "hidden";
    renderExam();
    startTimer();
    var loaded = m.papers.some(function (p) { return !!session.answers[p]; });
    if (loaded) JRE.toast("已載入上次未完成的草稿");
  }

  function renderExam() {
    var qMount = qs("[data-exam-q]");
    var aMount = qs("[data-exam-a]");
    var title = qs("[data-exam-title]");
    var setChip = qs("[data-exam-set]");
    if (!qMount || !aMount || !session) return;

    if (title) title.textContent = session.modeLabel + " · " + (session.set ? session.set.title : "自選題目");
    if (setChip) setChip.textContent = session.set ? ("Set " + session.set.code) : "CUSTOM";

    var tabs = session.papers.length > 1 ? '<div class="exam-tabs">' + session.papers.map(function (p) {
      return '<button class="exam-tab' + (p === session.active ? " is-active" : "") + '" data-exam-paper="' + p + '">' + (p === "en" ? "English · Q1" : "中文 · Q2") + "</button>";
    }).join("") + "</div>" : "";

    var sprint = session.mode === "sprint" ? '<div class="callout callout--warn" style="margin-bottom:16px"><span class="callout__label">30 分鐘衝刺</span>不要寫全文。每題只寫：立場、三個分論點、兩個建議。目標是練審題和取捨，不是練修辭。</div>' : "";

    qMount.innerHTML = tabs + sprint + session.papers.map(function (p) {
      return '<div data-q-pane="' + p + '" class="' + (p === session.active ? "" : "hide") + '">' +
        (p === "en" ? englishQuestionHTML(session.en) : chineseQuestionHTML(session.zh)) + "</div>";
    }).join("");

    aMount.innerHTML = session.papers.map(function (p) {
      var unit = p === "en" ? "words" : "字";
      return '<div data-a-pane="' + p + '" class="' + (p === session.active ? "" : "hide") + '">' +
        '<div class="answer-label"><h3>' + (p === "en" ? "Your answer · English" : "你的答案 · 中文") + '</h3><span class="word-count" data-wc="' + p + '">0 ' + unit + "</span></div>" +
        '<textarea class="answer-area" data-answer="' + p + '" spellcheck="false" placeholder="' + (p === "en" ? "Start writing your response here…" : "在此開始作答…") + '"></textarea>' +
        '<div class="exam-hint"><span>自動儲存 <span class="saved-indicator" data-save-status="' + p + '"></span></span><span>' + (p === "en" ? "Suggested: 700–900 words" : "Suggested: 1,200–1,500 字") + "</span></div></div>";
    }).join("");

    qsa("[data-exam-paper]").forEach(function (b) {
      b.addEventListener("click", function () { switchPaper(b.getAttribute("data-exam-paper")); });
    });

    session.papers.forEach(function (p) {
      var ta = qs('[data-answer="' + p + '"]');
      if (!ta) return;
      ta.value = session.answers[p] || "";
      updateWC(p);
      ta.addEventListener("input", function () {
        session.answers[p] = ta.value;
        updateWC(p);
        scheduleDraftSave(p, ta.value);
      });
    });
    updateTimerText(session.remaining);
  }

  function switchPaper(p) {
    if (!session || session.papers.indexOf(p) < 0) return;
    session.active = p;
    qsa("[data-q-pane]").forEach(function (el) { el.classList.toggle("hide", el.getAttribute("data-q-pane") !== p); });
    qsa("[data-a-pane]").forEach(function (el) { el.classList.toggle("hide", el.getAttribute("data-a-pane") !== p); });
    qsa("[data-exam-paper]").forEach(function (el) { el.classList.toggle("is-active", el.getAttribute("data-exam-paper") === p); });
    var ta = qs('[data-answer="' + p + '"]');
    if (ta) ta.focus({ preventScroll: true });
  }

  function updateWC(p) {
    var ta = qs('[data-answer="' + p + '"]');
    var el = qs('[data-wc="' + p + '"]');
    if (!ta || !el) return;
    var n = countWords(ta.value, p);
    el.textContent = n + (p === "en" ? " words" : " 字");
  }

  function scheduleDraftSave(p, value) {
    clearTimeout(saveTimers[p]);
    var status = qs('[data-save-status="' + p + '"]');
    if (status) status.textContent = "…";
    saveTimers[p] = setTimeout(function () {
      JRE.saveDraft("mock|" + session.draftBase + "|" + p, value);
      if (status) {
        status.textContent = "已儲存 " + pad(new Date().getHours()) + ":" + pad(new Date().getMinutes());
      }
    }, 600);
  }

  /* ==================== question HTML ==================== */
  function dataHTML(d) {
    var body = "";
    if (d.type === "facts") {
      body = "<ul>" + d.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    } else if (d.type === "table") {
      body = '<div class="table-wrap" style="border:0"><table><thead><tr>' + d.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        d.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    } else if (d.type === "quotes") {
      body = d.items.map(function (q) {
        return '<div class="quote-card">“' + esc(q.text) + '”<b>— ' + esc(q.who) + "</b></div>";
      }).join("");
    }
    return '<div class="data-block"><h4>' + esc(d.title) + "</h4>" + body + "</div>";
  }

  function englishQuestionHTML(t) {
    if (!t) return "";
    return '<div class="exam-question"><span class="role">' + esc(t.role) + "</span>" +
      "<h2>" + esc(t.title) + "</h2>" +
      '<p class="exam-question__text"><strong>Task.</strong> ' + esc(t.taskIntro) + "</p>" +
      "<ol>" + t.tasks.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
      '<p class="exam-question__text"><strong>' + esc(t.instruction) + "</strong></p>" +
      '<div class="data-block"><h4>Background</h4><p>' + esc(t.background) + "</p></div>" +
      t.data.map(dataHTML).join("") + "</div>";
  }

  function chineseQuestionHTML(t) {
    if (!t) return "";
    return '<div class="exam-question"><span class="role">Question 2 · 中文</span>' +
      "<h2>" + esc(t.title) + "</h2>" +
      '<div class="data-block"><h4>背景</h4><p>' + esc(t.background) + "</p></div>" +
      '<p class="exam-question__text">' + esc(t.prompt) + "</p>" +
      '<div class="data-block"><h4>題目要求</h4><ul>' + t.asks.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></div>";
  }

  /* ==================== timer ==================== */
  function startTimer() {
    clearInterval(timer);
    session.endAt = Date.now() + session.total * 1000;
    updateTimerText(session.total);
    timer = setInterval(tick, 1000);
  }

  function tick() {
    if (!session || session.submitted) return;
    var remaining = Math.max(0, Math.round((session.endAt - Date.now()) / 1000));
    session.remaining = remaining;
    updateTimerText(remaining);
    if (remaining === 600 && !session.warnings.w10) {
      session.warnings.w10 = true;
      JRE.toast("剩下 10 分鐘。開始收筆，確保兩題都有結論。", "warn");
    }
    if (remaining === 300 && !session.warnings.w5) {
      session.warnings.w5 = true;
      JRE.toast("剩下 5 分鐘。停止寫新論點，檢查漏答。", "warn");
    }
    if (remaining === 60 && !session.warnings.w1) {
      session.warnings.w1 = true;
      JRE.toast("最後 1 分鐘。", "warn");
    }
    if (remaining <= 0) {
      clearInterval(timer);
      JRE.toast("時間到，已自動交卷。", "warn");
      submitExam(true);
    }
  }

  function updateTimerText(sec) {
    var text = qs("[data-timer-text]");
    if (text) text.textContent = formatTime(sec);
    var wrap = qs("[data-timer]");
    if (wrap) wrap.classList.toggle("is-low", sec <= 300);
    document.title = formatTime(sec) + " · JRE 模擬考試";
  }

  /* ==================== submit & review ==================== */
  function syncAnswers() {
    qsa("[data-answer]").forEach(function (ta) {
      session.answers[ta.getAttribute("data-answer")] = ta.value;
    });
  }

  function submitExam(auto) {
    if (!session || session.submitted) return;
    syncAnswers();
    var empty = session.papers.filter(function (p) { return !session.answers[p].trim(); });
    if (!auto) {
      var msg = empty.length ? "有一題未作答，仍然交卷？" : "確定交卷？交卷後會進入自評頁。";
      if (!window.confirm(msg)) return;
    }
    session.submitted = true;
    clearInterval(timer);
    session.remaining = Math.max(0, Math.round((session.endAt - Date.now()) / 1000));
    session.papers.forEach(function (p) {
      JRE.saveDraft("mock|" + session.draftBase + "|" + p, session.answers[p]);
    });
    document.getElementById("examMode").classList.remove("is-active");
    document.getElementById("reviewScreen").classList.add("is-active");
    document.body.classList.add("is-modal-open");
    document.body.style.overflow = "hidden";
    renderReview();
  }

  function reviewPaperHTML(p) {
    var t = p === "en" ? session.en : session.zh;
    if (!t) return "";
    var scores = reviewScores[p];
    return '<div class="card"><div class="row row--between"><div><span class="tag">' + (p === "en" ? "Paper 1 · English" : "Paper 2 · 中文") + "</span><h3 class=\"card-title\" style=\"margin-top:4px\">" + esc(t.title) + '</h3></div><span class="chip" data-paper-total="' + p + '">15 / 25</span></div>' +
      CRITERIA.map(function (c) {
        return '<div class="rubric-row"><label>' + esc(c.label) + '</label><input type="range" min="1" max="5" value="' + scores[c.key] + '" data-score-paper="' + p + '" data-score-key="' + c.key + '"><output>' + scores[c.key] + "</output></div>";
      }).join("") +
      '<p class="small muted" style="margin-top:10px">1 = 明顯不足 · 3 = 合格 · 5 = 高分。這是自評，不是官方評分。</p></div>';
  }

  function outlineHTML(p) {
    var t = p === "en" ? session.en : session.zh;
    if (!t) return "";
    if (p === "en") {
      var o = t.outline;
      return '<details class="accordion"><summary>Suggested structure — English</summary><div class="accordion-body"><ol class="outline-list">' +
        "<li><b>Intro:</b> " + esc(o.intro) + "</li>" +
        "<li><b>Problem 1:</b> " + esc(o.problem1) + "</li>" +
        "<li><b>Problem 2:</b> " + esc(o.problem2) + "</li>" +
        "<li><b>Recommendation 1:</b> " + esc(o.rec1) + "</li>" +
        "<li><b>Recommendation 2:</b> " + esc(o.rec2) + "</li>" +
        "<li><b>Conclusion:</b> " + esc(o.conclusion) + "</li>" +
        "</ol></div></details>";
    }
    var c = t.outline;
    return '<details class="accordion"><summary>建議大綱 — 中文</summary><div class="accordion-body"><ol class="outline-list">' +
      "<li><b>引言：</b>" + esc(c.intro) + "</li>" +
      c.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "<li><b>立場：</b>" + esc(c.stance) + "</li>" +
      c.recommendations.map(function (x) { return "<li><b>建議：</b>" + esc(x) + "</li>"; }).join("") +
      "<li><b>結論：</b>" + esc(c.conclusion) + "</li>" +
      "</ol></div></details>";
  }

  function renderReview() {
    var box = qs("[data-review]");
    if (!box || !session) return;
    reviewSaved = false;
    reviewScores = {};
    session.papers.forEach(function (p) {
      reviewScores[p] = { task: 3, analysis: 3, structure: 3, language: 3, feasibility: 3 };
    });
    var used = Math.max(0, session.total - session.remaining);
    var enWords = countWords(session.answers.en, "en");
    var zhWords = countWords(session.answers.zh, "zh");

    box.innerHTML = '<div class="row row--between" style="align-items:flex-start"><div><span class="eyebrow">Review · 自評</span><h1 style="font-size:clamp(2rem,4vw,3rem);margin-bottom:8px">考完，先唔好對答案。</h1>' +
      '<p class="lede" style="font-size:1rem">先自己評一次：任務有冇答齊？分析有冇取捨？建議可唔可行？評分只供追蹤，不是官方分數。</p></div><button class="btn btn--ghost" data-close-review>返回設定</button></div>' +
      '<div class="grid grid-3" style="margin:26px 0">' +
      '<div class="stat"><b>' + formatTime(used) + '</b><span>實際用時</span></div>' +
      '<div class="stat"><b>' + (enWords || "—") + '</b><span>English words</span></div>' +
      '<div class="stat"><b>' + (zhWords || "—") + '</b><span>中文字數</span></div>' +
      "</div>" +
      '<div class="grid grid-2" style="margin-bottom:20px">' + session.papers.map(reviewPaperHTML).join("") + "</div>" +
      '<div class="card card--lg" style="margin-bottom:20px"><div class="row row--between"><div><span class="tag">Self score</span><div class="review-score"><b data-review-score>30</b><span>/ <span data-review-max>' + (session.papers.length * 25) + "</span> · 自評總分</span></div></div>" +
      '<span class="chip chip--gold">非官方</span></div>' +
      '<div class="field"><label for="reviewNotes">檢討筆記（三個要改的習慣）</label><textarea id="reviewNotes" class="textarea" data-review-notes placeholder="例如：中文讓步段太長；英文建議沒有寫執行主體；最後 10 分鐘沒有檢查漏答…"></textarea></div>' +
      '<div class="row"><button class="btn btn--accent" data-save-review>儲存今次紀錄</button><button class="btn btn--ghost" data-export-review>匯出答案 .txt</button><button class="btn btn--ghost" data-retake>再考一次</button></div></div>' +
      '<div class="grid grid-2">' + session.papers.map(function (p) {
        return '<div><span class="tag">Model outline · ' + (p === "en" ? "English" : "中文") + "</span>" + outlineHTML(p) + "</div>";
      }).join("") + "</div>";

    qsa("[data-score-paper]", box).forEach(function (input) {
      input.addEventListener("input", function () {
        var p = input.getAttribute("data-score-paper");
        var key = input.getAttribute("data-score-key");
        reviewScores[p][key] = Number(input.value);
        var out = input.parentElement.querySelector("output");
        if (out) out.textContent = input.value;
        updateReviewScore();
      });
    });
    updateReviewScore();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateReviewScore() {
    var total = 0;
    session.papers.forEach(function (p) {
      var s = reviewScores[p];
      var sub = CRITERIA.reduce(function (a, c) { return a + (s[c.key] || 0); }, 0);
      total += sub;
      var el = qs('[data-paper-total="' + p + '"]');
      if (el) el.textContent = sub + " / 25";
    });
    var score = qs("[data-review-score]");
    if (score) score.textContent = total;
    var max = qs("[data-review-max]");
    if (max) max.textContent = session.papers.length * 25;
  }

  function saveReview() {
    if (!session || reviewSaved) return;
    var notes = qs("[data-review-notes]");
    var max = session.papers.length * 25;
    var total = 0;
    var papers = {};
    session.papers.forEach(function (p) {
      var s = reviewScores[p];
      var sub = CRITERIA.reduce(function (a, c) { return a + (s[c.key] || 0); }, 0);
      total += sub;
      papers[p] = { scores: s, total: sub, words: countWords(session.answers[p], p) };
    });
    var rec = {
      id: "mock-" + Date.now(),
      date: new Date().toISOString(),
      mode: session.mode,
      modeLabel: session.modeLabel,
      setCode: session.set ? session.set.code : "CUSTOM",
      title: session.set ? session.set.title : "自選題目",
      minutes: Math.round((session.total - session.remaining) / 60),
      total: total,
      max: max,
      papers: papers,
      notes: notes ? notes.value : ""
    };
    JRE.addMockResult(rec);
    JRE.log(60, "模擬試：" + rec.title);
    reviewSaved = true;
    var btn = qs("[data-save-review]");
    if (btn) { btn.textContent = "已儲存 ✓"; btn.classList.remove("btn--accent"); btn.classList.add("btn--ghost"); btn.disabled = true; }
    JRE.toast("已儲存今次模擬試紀錄");
    renderHistory();
  }

  function exportReview() {
    if (!session) return;
    var lines = [];
    lines.push("JRE MOCK EXAM — " + (session.set ? session.set.title : "CUSTOM"));
    lines.push("Mode: " + session.modeLabel);
    lines.push("Date: " + new Date().toLocaleString("zh-HK"));
    lines.push("Time used: " + formatTime(Math.max(0, session.total - session.remaining)));
    lines.push("");
    session.papers.forEach(function (p) {
      var t = p === "en" ? session.en : session.zh;
      lines.push("==================================================");
      lines.push((p === "en" ? "ENGLISH · QUESTION 1" : "中文 · 題目二") + " — " + t.title);
      lines.push("==================================================");
      lines.push(p === "en" ? t.instruction : t.prompt);
      lines.push("");
      lines.push("ANSWER (" + countWords(session.answers[p], p) + (p === "en" ? " words" : " 字") + ")");
      lines.push(session.answers[p] || "(blank)");
      lines.push("");
      var s = reviewScores[p];
      var sub = CRITERIA.reduce(function (a, c) { return a + (s[c.key] || 0); }, 0);
      lines.push("SELF SCORE: " + sub + " / 25");
      CRITERIA.forEach(function (c) { lines.push("  - " + c.label + ": " + s[c.key]); });
      lines.push("");
    });
    var notes = qs("[data-review-notes]");
    lines.push("REFLECTION");
    lines.push(notes ? notes.value : "");
    var blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "jre-mock-" + JRE.todayKey() + ".txt";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    JRE.toast("答案已匯出");
  }

  function closeReview() {
    document.getElementById("reviewScreen").classList.remove("is-active");
    document.body.classList.remove("is-modal-open");
    document.body.style.overflow = "";
    document.title = "模擬考試 · JRE 備試室";
    session = null;
    renderHistory();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function exitExam() {
    if (!session) return;
    if (!window.confirm("離開考試？已輸入的內容會儲存為草稿，但今次不會計分。")) return;
    syncAnswers();
    session.papers.forEach(function (p) {
      JRE.saveDraft("mock|" + session.draftBase + "|" + p, session.answers[p]);
    });
    clearInterval(timer);
    document.getElementById("examMode").classList.remove("is-active");
    document.body.classList.remove("is-modal-open");
    document.body.style.overflow = "";
    document.title = "模擬考試 · JRE 備試室";
    session = null;
    JRE.toast("已儲存草稿");
    renderHistory();
  }

  function clearDrafts() {
    if (!window.confirm("清除所有模擬試草稿？此動作不能復原。")) return;
    Object.keys(JRE.state.drafts).forEach(function (k) {
      if (k.indexOf("mock|") === 0) delete JRE.state.drafts[k];
    });
    JRE.save();
    JRE.toast("已清除模擬試草稿");
  }

  /* ==================== init ==================== */
  function init() {
    var params = new URLSearchParams(window.location.search);
    var type = params.get("type");
    var id = params.get("id");
    var setId = params.get("set");
    if ((type === "en" || type === "zh") && id) {
      var task = type === "en" ? JRE.getEnglishTask(id) : JRE.getChinesePrompt(id);
      if (task) {
        setup.custom = { type: type, id: id };
        setup.mode = type;
      }
    } else if (setId && JRE.getMockSet(setId)) {
      setup.set = setId;
      setup.mode = "full";
    }

    renderAllSetup();

    qsa("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        setup.mode = b.getAttribute("data-mode");
        if (setup.mode === "full" || setup.mode === "sprint") {
          if (setup.custom) setup.custom = null;
        } else if (setup.custom && setup.custom.type !== setup.mode) {
          setup.custom = null;
        }
        renderAllSetup();
      });
    });

    var start = qs("[data-start-exam]");
    if (start) start.addEventListener("click", startExam);

    var clear = qs("[data-clear-drafts]");
    if (clear) clear.addEventListener("click", clearDrafts);

    var exit = qs("[data-exit-exam]");
    if (exit) exit.addEventListener("click", exitExam);

    var submit = qs("[data-submit-exam]");
    if (submit) submit.addEventListener("click", function () { submitExam(false); });

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-save-review]")) { saveReview(); return; }
      if (e.target.closest("[data-export-review]")) { exportReview(); return; }
      if (e.target.closest("[data-close-review]")) { closeReview(); return; }
      if (e.target.closest("[data-retake]")) {
        closeReview();
        setTimeout(startExam, 120);
        return;
      }
    });
  }

  document.addEventListener("jre:ready", init);
})();
