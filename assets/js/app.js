/* ==========================================================================
   JRE 備試室 — shared application shell, storage, navigation, search
   ========================================================================== */
(function () {
  "use strict";

  var JRE = (window.JRE = window.JRE || {});
  var KEY = "jre2026.state.v1";
  var memoryStore = {};

  /* ---------- storage ---------- */
  var store = {
    get: function (k) {
      try { return window.localStorage.getItem(k); } catch (e) { return memoryStore[k] || null; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, v); } catch (e) { memoryStore[k] = v; }
    },
    remove: function (k) {
      try { window.localStorage.removeItem(k); } catch (e) { delete memoryStore[k]; }
    }
  };

  var DEFAULT_STATE = {
    version: 1,
    theme: null,
    font: 1,
    examDate: null,
    checklist: {},
    bookmarks: [],
    completed: {},
    quiz: [],
    mocks: [],
    flash: {},
    drafts: {},
    notes: {},
    goals: { mocks: 2, drills: 8, minutes: 600 },
    activity: {},
    visited: {},
    settings: { sound: false }
  };

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function loadState() {
    var raw = store.get(KEY);
    if (!raw) return clone(DEFAULT_STATE);
    try {
      var parsed = JSON.parse(raw);
      var merged = clone(DEFAULT_STATE);
      Object.keys(parsed || {}).forEach(function (k) { merged[k] = parsed[k]; });
      merged.goals = Object.assign(clone(DEFAULT_STATE.goals), parsed.goals || {});
      merged.settings = Object.assign(clone(DEFAULT_STATE.settings), parsed.settings || {});
      ["checklist", "completed", "flash", "drafts", "notes", "activity", "visited"].forEach(function (k) {
        if (!merged[k] || typeof merged[k] !== "object" || Array.isArray(merged[k])) merged[k] = {};
      });
      ["bookmarks", "quiz", "mocks"].forEach(function (k) {
        if (!Array.isArray(merged[k])) merged[k] = [];
      });
      return merged;
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  JRE.state = loadState();
  JRE.save = function () { store.set(KEY, JSON.stringify(JRE.state)); };
  JRE.store = store;
  JRE.resetState = function () {
    JRE.state = clone(DEFAULT_STATE);
    JRE.save();
  };

  /* ---------- small helpers ---------- */
  JRE.escape = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  JRE.pct = function (n, d) { return d ? Math.round((n / d) * 100) : 0; };
  JRE.todayKey = function (d) {
    var x = d || new Date();
    return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  };
  JRE.addDays = function (d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; };
  JRE.formatDate = function (d, withTime) {
    if (!(d instanceof Date) || isNaN(d)) return "—";
    var s = d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
    if (withTime) s += " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    return s;
  };
  JRE.dateInputValue = function (d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  JRE.examDate = function () {
    var raw = JRE.state.examDate || (JRE.data && JRE.data.exam && JRE.data.exam.date) || "2026-12-05T09:00:00+08:00";
    var d = new Date(raw);
    return isNaN(d) ? new Date("2026-12-05T09:00:00+08:00") : d;
  };
  JRE.daysToExam = function () {
    var ms = JRE.examDate().getTime() - Date.now();
    return Math.max(0, Math.floor(ms / 86400000));
  };

  JRE.log = function (minutes, label) {
    var key = JRE.todayKey();
    var day = JRE.state.activity[key] || { minutes: 0, actions: 0, labels: [] };
    day.minutes = (day.minutes || 0) + (minutes || 0);
    day.actions = (day.actions || 0) + 1;
    if (label) {
      day.labels = day.labels || [];
      day.labels.push(label);
      if (day.labels.length > 20) day.labels = day.labels.slice(-20);
    }
    JRE.state.activity[key] = day;
    JRE.save();
  };

  JRE.streak = function () {
    var d = new Date();
    var key = JRE.todayKey(d);
    if (!JRE.state.activity[key]) d = JRE.addDays(d, -1);
    var n = 0;
    while (JRE.state.activity[JRE.todayKey(d)] && JRE.state.activity[JRE.todayKey(d)].actions > 0) {
      n++;
      d = JRE.addDays(d, -1);
      if (n > 3650) break;
    }
    return n;
  };

  JRE.stats = function () {
    var checklist = (JRE.data && JRE.data.checklist) || [];
    var done = checklist.filter(function (i) { return JRE.state.checklist[i.id]; }).length;
    var quizBest = 0;
    JRE.state.quiz.forEach(function (q) {
      if (q.total) quizBest = Math.max(quizBest, Math.round((q.score / q.total) * 100));
    });
    var totalFlash = (JRE.data && JRE.data.flashcards) ? JRE.data.flashcards.length : 0;
    var knownFlash = Object.keys(JRE.state.flash).filter(function (k) { return JRE.state.flash[k] === 1; }).length;
    var checkPct = JRE.pct(done, checklist.length || 1);
    var quizPct = quizBest;
    var mockPct = Math.min(100, Math.round((JRE.state.mocks.length / 3) * 100));
    var flashPct = JRE.pct(knownFlash, totalFlash || 1);
    var overall = Math.round(checkPct * 0.4 + quizPct * 0.2 + mockPct * 0.25 + flashPct * 0.15);
    return {
      checklistDone: done, checklistTotal: checklist.length, checklistPct: checkPct,
      quizBest: quizBest, quizCount: JRE.state.quiz.length,
      mockCount: JRE.state.mocks.length, mockPct: mockPct,
      flashKnown: knownFlash, flashTotal: totalFlash, flashPct: flashPct,
      bookmarks: JRE.state.bookmarks.length,
      overall: overall,
      streak: JRE.streak()
    };
  };

  JRE.toggleBookmark = function (id) {
    var i = JRE.state.bookmarks.indexOf(id);
    if (i >= 0) JRE.state.bookmarks.splice(i, 1);
    else JRE.state.bookmarks.push(id);
    JRE.save();
    document.querySelectorAll('[data-bookmark="' + id + '"]').forEach(function (b) {
      var on = JRE.isBookmarked(id);
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      var label = b.querySelector(".bookmark-label");
      if (label) label.textContent = on ? "已收藏" : "收藏";
    });
    return JRE.isBookmarked(id);
  };
  JRE.isBookmarked = function (id) { return JRE.state.bookmarks.indexOf(id) >= 0; };

  JRE.toggleComplete = function (id) {
    if (JRE.state.completed[id]) delete JRE.state.completed[id];
    else JRE.state.completed[id] = true;
    JRE.save();
    return !!JRE.state.completed[id];
  };

  JRE.getDraft = function (key) { return JRE.state.drafts[key] || ""; };
  JRE.saveDraft = function (key, text) {
    JRE.state.drafts[key] = text;
    JRE.save();
  };

  JRE.addQuizResult = function (type, score, total) {
    JRE.state.quiz.push({ type: type, score: score, total: total, date: new Date().toISOString() });
    if (JRE.state.quiz.length > 100) JRE.state.quiz = JRE.state.quiz.slice(-100);
    JRE.save();
  };

  JRE.addMockResult = function (rec) {
    JRE.state.mocks.push(rec);
    if (JRE.state.mocks.length > 50) JRE.state.mocks = JRE.state.mocks.slice(-50);
    JRE.save();
  };

  JRE.exportAll = function () {
    var blob = new Blob([JSON.stringify(JRE.state, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "jre-progress-" + JRE.todayKey() + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  JRE.importAll = function (file, done) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object") throw new Error("bad file");
        JRE.state = Object.assign(clone(DEFAULT_STATE), parsed);
        JRE.state.goals = Object.assign(clone(DEFAULT_STATE.goals), parsed.goals || {});
        JRE.state.settings = Object.assign(clone(DEFAULT_STATE.settings), parsed.settings || {});
        ["checklist", "completed", "flash", "drafts", "notes", "activity", "visited", "visitedPages"].forEach(function (k) {
          if (!JRE.state[k] || typeof JRE.state[k] !== "object" || Array.isArray(JRE.state[k])) JRE.state[k] = {};
        });
        ["bookmarks", "quiz", "mocks"].forEach(function (k) {
          if (!Array.isArray(JRE.state[k])) JRE.state[k] = [];
        });
        JRE.save();
        if (done) done(true);
      } catch (e) {
        if (done) done(false);
      }
    };
    reader.readAsText(file);
  };

  /* ---------- toast ---------- */
  JRE.toast = function (message, type) {
    var stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      document.body.appendChild(stack);
    }
    var t = document.createElement("div");
    t.className = "toast" + (type === "warn" ? " toast--warn" : "");
    t.innerHTML = '<svg class="ic"><use href="#i-' + (type === "warn" ? "alert" : "check") + '"></use></svg><span>' + JRE.escape(message) + "</span>";
    stack.appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; t.style.transform = "translateY(6px)"; }, 2300);
    setTimeout(function () { t.remove(); }, 2650);
  };

  JRE.copy = function (text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
      JRE.toast("已複製");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { JRE.toast("已複製"); }, fallback);
    } else fallback();
  };

  /* ---------- icons ---------- */
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"></path>',
    x: '<path d="M6 6l12 12M18 6 6 18"></path>',
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.6 6.6 0 0 0 21 12.8Z"></path>',
    type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"></path>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"></path>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"></path>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"></path>',
    clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 11h18"></path>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"></path>',
    pen: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"></path>',
    chart: '<path d="M3 3v18h18"></path><path d="M7 15v3M12 10v8M17 6v12"></path>',
    target: '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1"></circle>',
    check: '<path d="M20 6 9 17l-5-5"></path>',
    checkCircle: '<circle cx="12" cy="12" r="9"></circle><path d="m8.5 12.5 2.5 2.5 4.8-5.3"></path>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"></path>',
    printer: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"></path>',
    play: '<path d="m8 5 11 7-11 7Z"></path>',
    pause: '<path d="M9 5v14M15 5v14"></path>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path><path d="M3 3v5h5"></path>',
    chevronDown: '<path d="m6 9 6 6 6-6"></path>',
    chevronRight: '<path d="m9 6 6 6-6 6"></path>',
    spark: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"></path><path d="M19 17v3M21.5 18.5h-5"></path>',
    alert: '<path d="M12 3 2.5 20h19Z"></path><path d="M12 9v5M12 17.5v.5"></path>',
    info: '<circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 8v.5"></path>',
    flame: '<path d="M12 22c4 0 7-2.7 7-6.5 0-3-1.8-5.4-4.2-7.3.2 2.4-1 4-2.8 4.7.4-3.3-1.3-6.2-4-8.9.1 4.7-3 7.4-3 11.5C5 19.3 8 22 12 22Z"></path>',
    award: '<circle cx="12" cy="8" r="6"></circle><path d="M8.2 13.8 7 22l5-3 5 3-1.2-8.2"></path>',
    layers: '<path d="m12 2 9 5-9 5-9-5Z"></path><path d="m3 12 9 5 9-5M3 17l9 5 9-5"></path>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"></path><path d="M9 3v15M15 6v15"></path>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"></path>',
    timer: '<circle cx="12" cy="13" r="8"></circle><path d="M12 9v4l2 2M9 2h6M12 2v3"></path>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"></path>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>',
    compass: '<circle cx="12" cy="12" r="9"></circle><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"></path>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"></path>',
    scale: '<path d="M12 3v18M7 21h10M3 7h18M6 7l-3 6a3 3 0 0 0 6 0ZM18 7l-3 6a3 3 0 0 0 6 0Z"></path>',
    lightbulb: '<path d="M9 18h6M10 22h4M8.5 14.5A6 6 0 1 1 15.5 14.5C14.5 15.3 14 16 14 18h-4c0-2-.5-2.7-1.5-3.5Z"></path>',
    flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"></path>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z"></path>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"></path><path d="M17 21v-8H7v8M7 3v5h8"></path>',
    plus: '<path d="M12 5v14M5 12h14"></path>',
    minus: '<path d="M5 12h14"></path>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"></path><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1"></path>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"></path>',
    bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z"></path>'
  };

  function sprite() {
    var symbols = Object.keys(ICONS).map(function (name) {
      return '<symbol id="i-' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + "</symbol>";
    }).join("");
    return '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' + symbols + "</svg>";
  }
  JRE.icon = function (name) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"></use></svg>'; };

  /* ---------- navigation ---------- */
  var NAV = [
    { id: "index", href: "index.html", label: "首頁" },
    { id: "exam-guide", href: "exam-guide.html", label: "考試指南" },
    { id: "paper1", href: "paper1.html", label: "英文卷" },
    { id: "paper2", href: "paper2.html", label: "中文卷" },
    { id: "practice", href: "practice.html", label: "題庫操練" },
    { id: "mock", href: "mock.html", label: "模擬考試" },
    { id: "past-papers", href: "past-papers.html", label: "Past Paper" },
    { id: "resources", href: "resources.html", label: "資源庫" },
    { id: "progress", href: "progress.html", label: "我的進度" }
  ];

  function headerHTML() {
    var page = document.body.getAttribute("data-page") || "";
    var links = NAV.map(function (n) {
      return '<a class="nav-link' + (n.id === page ? " is-active" : "") + '" href="' + n.href + '">' + n.label + "</a>";
    }).join("");
    var mobile = NAV.map(function (n) {
      return '<a class="' + (n.id === page ? "is-active" : "") + '" href="' + n.href + '"><span>' + n.label + "</span>" + JRE.icon("chevronRight") + "</a>";
    }).join("") + '<a href="reference.html"><span>打印速查表</span>' + JRE.icon("printer") + "</a>";

    return '<div class="topline"><div class="wrap">' +
      '<div class="topline__left"><span><span class="topline__dot"></span>2026 JRE 暫定 12 月 5 日</span><span class="nowrap">距開考 <b data-countdown="inline" style="font-weight:700;color:#fff3de">—</b></span></div>' +
      '<div class="topline__right"><span>全卷 3 小時 · 中英各一題</span><span><a href="exam-guide.html#sources">官方資料</a></span></div>' +
      "</div></div>" +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">JRE</span><span class="brand-text"><b>JRE 備試室</b><small>2026 Joint Recruitment Exam</small></span></a>' +
      '<nav class="nav-links" aria-label="主導航">' + links + "</nav>" +
      '<div class="nav-tools">' +
      '<button class="icon-btn" data-open-search aria-label="搜尋" title="搜尋 (Ctrl/Cmd + K)">' + JRE.icon("search") + "</button>" +
      '<button class="icon-btn" data-theme-toggle aria-label="切換深色模式" title="切換深色模式">' + JRE.icon("moon") + "</button>" +
      '<button class="icon-btn" data-font-toggle aria-label="調整字體大小" title="調整字體大小"><span style="font-family:var(--serif);font-size:15px;font-weight:700">Aa</span></button>' +
      '<button class="icon-btn menu-btn" data-menu-toggle aria-label="打開選單" aria-expanded="false">' + JRE.icon("menu") + "</button>" +
      "</div></div>" +
      '<div class="mobile-nav" id="mobileNav">' + mobile + "</div></header>";
  }

  function footerHTML() {
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      '<div><div class="footer-brand"><span class="brand-mark">JRE</span><b>JRE 備試室</b></div>' +
      '<p>為 2026 聯合招聘考試而設的自主備試工作台。由考試結構、雙語寫作框架、原創模擬題，到三小時計時實戰與進度追蹤，集中在一個地方。</p>' +
      '<p class="small" style="color:#7f8d96">本網站為獨立備試資源，並非香港特別行政區政府或公務員事務局官方網站。所有考試安排以官方公布為準。</p></div>' +
      '<div><div class="footer-heading">備試模組</div><a href="exam-guide.html">考試指南</a><a href="paper1.html">英文個案卷</a><a href="paper2.html">中文政策卷</a><a href="reference.html">一頁速查表</a></div>' +
      '<div><div class="footer-heading">實戰</div><a href="practice.html">分類題庫</a><a href="mock.html">三小時模擬試</a><a href="past-papers.html">Past Paper 情報</a><a href="progress.html">進度與弱點</a></div>' +
      '<div><div class="footer-heading">資料</div><a href="resources.html">官方及政策資源</a><a href="https://www.csb.gov.hk/tc_chi/recruit/exammat/353.html" target="_blank" rel="noopener">公務員事務局 JRE 頁</a><a href="https://www.ao-recruitment.gov.hk/tc_chi/jre.html" target="_blank" rel="noopener">AO 招聘 JRE 頁</a><a href="https://www.csb.gov.hk/tc_chi/admin/grade/eo/2184.html" target="_blank" rel="noopener">2026-27 招聘時間表</a></div>' +
      "</div>" +
      '<div class="footer-bottom"><span>資料最後核實：2026 年 11 月 14 日 · 建議以官方最新公布為準</span><span>Made for focused practice · 非官方備試資源</span></div>' +
      "</div></footer>";
  }

  /* ---------- search ---------- */
  var SEARCH_INDEX = [
    { page: "index.html", title: "首頁 / 今日焦點", desc: "倒數、21 日路線圖、每日操練、整體進度", kw: "home dashboard 首頁 倒數 今日" },
    { page: "exam-guide.html", title: "考試指南：JRE 是什麼", desc: "用途、對象、資格、2026 時間表、考試日流程", kw: "jre 簡介 資格 時間表 考試日" },
    { page: "exam-guide.html#format", title: "考試格式與兩題結構", desc: "3 小時、英文個案題、中文政策題", kw: "format 格式 題型 三小時" },
    { page: "exam-guide.html#scoring", title: "評分與合格線（坊間資料）", desc: "官方不公布評分準則；業界常見 400 分制說法", kw: "分數 評分 合格 400 80" },
    { page: "exam-guide.html#time", title: "三小時時間分配", desc: "互動時間分配器與兩種實戰節奏", kw: "時間 分配 90 100" },
    { page: "exam-guide.html#faq", title: "JRE 常見問題", desc: "Past paper、CRE 關係、成績有效期等", kw: "faq 問題 常見" },
    { page: "paper1.html", title: "英文卷：個案分析寫作", desc: "Data file 五步法、六段結構、任務模板、範文", kw: "english paper case data file report" },
    { page: "paper1.html#method", title: "英文卷 Data File 五步法", desc: "掃描任務、分類資料、定義問題、選方案、落筆", kw: "data file 方法 五步" },
    { page: "paper1.html#structure", title: "英文卷六段結構", desc: "Introduction、兩問題、兩建議、Conclusion", kw: "structure 結構 六段" },
    { page: "paper1.html#formats", title: "英文卷六種文件格式範例", desc: "Discussion paper、Report、Proposal、Memo、Email、Briefing note 全文範例", kw: "format 格式 範例 memo report proposal email briefing discussion paper 模板" },
    { page: "paper1.html#fmt-memo", title: "Memo 範例（內部備忘）", desc: "To / From / Date / Subject 完整範例與格式拆解", kw: "memo 備忘 格式 範例" },
    { page: "paper1.html#fmt-report", title: "Report 範例（研究報告）", desc: "Executive summary、Findings、Evaluation、Recommendations", kw: "report 報告 格式 範例 executive summary" },
    { page: "paper1.html#fmt-proposal", title: "Proposal 範例（計劃建議書）", desc: "Problem、Objectives、Resources、Risks、KPIs", kw: "proposal 建議書 撥款 格式 範例" },
    { page: "paper1.html#fmt-email", title: "Email / Letter 範例（對外公函）", desc: "回覆持份者、拒絕請求但留餘地", kw: "email letter 電郵 公函 格式 範例" },
    { page: "paper1.html#fmt-briefing", title: "Briefing note 範例（單頁簡報）", desc: "Bottom line up front、選項、建議條件", kw: "briefing note 簡報 單頁 格式 範例" },
    { page: "paper1.html#fmt-discussion", title: "Discussion paper 範例（內部討論文件）", desc: "官方樣本題的完整示範", kw: "discussion paper 討論文件 格式 範例" },
    { page: "paper1.html#language", title: "英文卷句式與語域", desc: "正式書面語、hedging、建議句式、數據描述", kw: "language phrases 句式 英文" },
    { page: "paper1.html#model", title: "英文範文與逐段拆解", desc: "精神健康服務個案示範", kw: "model answer 範文 示例" },
    { page: "paper2.html", title: "中文卷：政策議題論述", desc: "立場框架、四段結構、論證公式、議題簡報", kw: "chinese paper 中文 政策 立場" },
    { page: "paper2.html#stance", title: "中文卷立場與審題", desc: "支持／反對／有條件支持；指令詞拆解", kw: "stance 立場 審題 指令" },
    { page: "paper2.html#structure", title: "中文卷文章結構", desc: "引言、現況、論證、建議、結論", kw: "structure 結構 四段" },
    { page: "paper2.html#topics", title: "八大政策議題簡報", desc: "房屋、安老、勞工、青年、創科、旅遊、環保、醫療", kw: "topics 議題 政策 brief" },
    { page: "paper2.html#model", title: "中文範文與批註", desc: "大牌檔文化建議題示範", kw: "model 範文 大牌檔" },
    { page: "practice.html", title: "題庫操練", desc: "中文題、英文個案、語文快測、政策詞卡", kw: "practice 題庫 練習 quiz" },
    { page: "practice.html#zh", title: "中文政策題庫", desc: "14 條原創立場題與答題大綱", kw: "中文 題目 立場" },
    { page: "practice.html#en", title: "英文個案題庫", desc: "8 個虛構城市個案與資料包", kw: "english case 英文 個案" },
    { page: "practice.html#quiz", title: "語文快測", desc: "中文語病、成語、公文用語；英文 grammar", kw: "quiz 語文 成語 grammar" },
    { page: "practice.html#cards", title: "政策詞卡", desc: "中英政策詞彙與概念閃卡", kw: "flashcard 詞卡 詞彙" },
    { page: "mock.html", title: "三小時模擬考試", desc: "全卷／單卷／衝刺模式、計時、自評、紀錄", kw: "mock 模擬 計時 三小時" },
    { page: "past-papers.html", title: "Past Paper 情報站", desc: "官方樣本題、真題趨勢、原創模擬卷、回憶記錄器", kw: "past paper 真題 歷年" },
    { page: "past-papers.html#truth", title: "JRE Past Paper 真相", desc: "政府不公開歷年試卷；如何辨別真假", kw: "truth 真相 官方" },
    { page: "past-papers.html#sample", title: "官方樣本題（中英）", desc: "政府公開的兩條參考題目與拆解", kw: "sample 官方 樣本" },
    { page: "past-papers.html#recall", title: "網上回憶題目整合", desc: "2013、2023、2024 公開討論中的題目主題", kw: "recall 回憶 2024 2023" },
    { page: "past-papers.html#mocks", title: "原創模擬卷 A–F", desc: "六套完整中英配對模擬卷", kw: "mock paper A B C D E F" },
    { page: "resources.html", title: "資源庫", desc: "官方連結、政策資料、新聞、數據、寫作工具", kw: "resources 資源 連結" },
    { page: "resources.html#weekly", title: "每週政策簡報工作台", desc: "自動儲存的議題筆記與匯出", kw: "weekly 政策 筆記" },
    { page: "progress.html", title: "我的進度", desc: "熱力圖、連續日數、測驗與模擬試紀錄", kw: "progress 進度 統計" },
    { page: "progress.html#checklist", title: "21 日備試清單", desc: "逐日任務、完成度、建議日期", kw: "checklist 清單 21 日" },
    { page: "progress.html#achievements", title: "成就與里程碑", desc: "解鎖備試里程碑", kw: "achievement 成就" },
    { page: "reference.html", title: "一頁速查表（可打印）", desc: "時間分配、雙語結構、句式、檢查清單", kw: "reference print 速查 打印" }
  ];

  function addDynamicSearch() {
    if (!JRE.data) return;
    (JRE.data.chinesePrompts || []).forEach(function (p) {
      SEARCH_INDEX.push({
        page: "practice.html?q=" + encodeURIComponent(p.title) + "#zh",
        title: "中文題：" + p.title,
        desc: p.theme + " · " + p.type + " · 80 分鐘",
        kw: (p.background + " " + p.prompt + " " + (p.keyTerms || []).join(" ")).toLowerCase()
      });
    });
    (JRE.data.englishTasks || []).forEach(function (p) {
      SEARCH_INDEX.push({
        page: "practice.html?q=" + encodeURIComponent(p.title) + "#en",
        title: "English case: " + p.title,
        desc: p.theme + " · " + p.role,
        kw: (p.background + " " + p.taskIntro + " " + (p.traps || []).join(" ")).toLowerCase()
      });
    });
    (JRE.data.policyBriefs || []).forEach(function (b) {
      SEARCH_INDEX.push({
        page: "paper2.html#brief-" + b.id,
        title: "議題簡報：" + b.title,
        desc: b.tag + " · 關鍵事實、張力、選項",
        kw: (b.summary + " " + (b.facts || []).join(" ") + " " + (b.terms || []).join(" ")).toLowerCase()
      });
    });
    (JRE.data.flashcards || []).forEach(function (f) {
      SEARCH_INDEX.push({
        page: "practice.html#cards",
        title: "詞卡：" + f.front + " / " + f.back,
        desc: f.tag + " · " + f.note,
        kw: (f.front + " " + f.back + " " + f.note + " " + f.tag).toLowerCase()
      });
    });
  }

  function searchHTML() {
    return '<div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-label="搜尋網站">' +
      '<div class="modal__backdrop" data-close-search></div>' +
      '<div class="modal__panel">' +
      '<div class="modal__head">' + JRE.icon("search") +
      '<input type="search" id="siteSearchInput" placeholder="搜尋題目、政策、句式、功能…" autocomplete="off" aria-label="搜尋字詞">' +
      '<kbd>ESC</kbd></div>' +
      '<div class="search-results" id="searchResults"></div>' +
      '<div class="search-foot"><span>↑↓ 選擇</span><span>Enter 前往</span><span>Ctrl / ⌘ + K 開啟</span></div>' +
      "</div></div>";
  }

  var searchFocus = -1;
  var searchItems = [];

  function openSearch() {
    var modal = document.getElementById("searchModal");
    if (!modal) return;
    modal.classList.add("is-open");
    document.body.classList.add("is-modal-open");
    var input = document.getElementById("siteSearchInput");
    input.value = "";
    renderSearch("");
    setTimeout(function () { input.focus(); }, 30);
  }
  function closeSearch() {
    var modal = document.getElementById("searchModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("is-modal-open");
  }
  function renderSearch(q) {
    var box = document.getElementById("searchResults");
    if (!box) return;
    var query = q.trim().toLowerCase();
    searchItems = SEARCH_INDEX.filter(function (item) {
      if (!query) return true;
      return (item.title + " " + item.desc + " " + item.kw).toLowerCase().indexOf(query) >= 0;
    }).slice(0, 10);
    searchFocus = -1;
    if (!searchItems.length) {
      box.innerHTML = '<div class="search-empty">搵唔到相關內容。試下「房屋」、「data file」或「時間分配」。</div>';
      return;
    }
    box.innerHTML = searchItems.map(function (item, i) {
      return '<a class="search-result" href="' + item.page + '" data-search-index="' + i + '">' +
        JRE.icon("arrowRight") + "<span><b>" + JRE.escape(item.title) + "</b><span>" + JRE.escape(item.desc) + "</span></span></a>";
    }).join("");
  }
  function moveSearchFocus(dir) {
    var results = document.querySelectorAll(".search-result");
    if (!results.length) return;
    searchFocus = (searchFocus + dir + results.length) % results.length;
    results.forEach(function (r, i) { r.classList.toggle("is-focus", i === searchFocus); });
  }
  function activateSearch() {
    var results = document.querySelectorAll(".search-result");
    if (results[searchFocus]) results[searchFocus].click();
    else if (results[0]) results[0].click();
  }

  /* ---------- theme / font ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.innerHTML = JRE.icon(theme === "dark" ? "sun" : "moon");
      btn.setAttribute("aria-label", theme === "dark" ? "切換淺色模式" : "切換深色模式");
    }
  }
  function initTheme() {
    var pref = JRE.state.theme;
    if (!pref) pref = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(pref);
  }
  function toggleTheme() {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    JRE.state.theme = next;
    JRE.save();
    applyTheme(next);
  }
  function applyFont() {
    document.documentElement.setAttribute("data-font", String(JRE.state.font));
  }
  function toggleFont() {
    JRE.state.font = (JRE.state.font + 1) % 3;
    JRE.save();
    applyFont();
    JRE.toast(["小字", "標準字體", "大字"][JRE.state.font]);
  }

  /* ---------- countdown ---------- */
  function renderCountdown() {
    var exam = JRE.examDate();
    var diff = exam.getTime() - Date.now();
    document.querySelectorAll('[data-countdown="inline"]').forEach(function (el) {
      if (diff <= 0) { el.textContent = "考試已舉行"; return; }
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      el.textContent = d + " 日 " + h + " 小時";
    });
    document.querySelectorAll(".countdown[data-countdown]").forEach(function (el) {
      if (diff <= 0) {
        el.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:16px;color:#c9d2d7;font-size:12px">2026 年度考試已舉行 · 可更新下一屆日期</div>';
        return;
      }
      if (!el.querySelector("[data-cd]")) {
        el.innerHTML = ["日", "時", "分", "秒"].map(function (label, i) {
          return '<div class="countdown-unit"><b data-cd="' + i + '">—</b><span>' + label + "</span></div>";
        }).join("");
      }
      var vals = [
        Math.floor(diff / 86400000),
        Math.floor((diff % 86400000) / 3600000),
        Math.floor((diff % 3600000) / 60000),
        Math.floor((diff % 60000) / 1000)
      ];
      el.querySelectorAll("[data-cd]").forEach(function (b, i) {
        b.textContent = String(vals[i]).padStart(2, "0");
      });
    });
  }

  /* ---------- generic bindings ---------- */
  function bindGlobal() {
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-open-search]");
      if (t) { e.preventDefault(); openSearch(); return; }
      if (e.target.closest("[data-close-search]")) { closeSearch(); return; }
      var th = e.target.closest("[data-theme-toggle]");
      if (th) { toggleTheme(); return; }
      var ft = e.target.closest("[data-font-toggle]");
      if (ft) { toggleFont(); return; }
      var mt = e.target.closest("[data-menu-toggle]");
      if (mt) {
        var nav = document.getElementById("mobileNav");
        var open = nav.classList.toggle("is-open");
        mt.setAttribute("aria-expanded", open ? "true" : "false");
        mt.innerHTML = JRE.icon(open ? "x" : "menu");
        return;
      }
      var cp = e.target.closest("[data-copy]");
      if (cp) {
        e.preventDefault();
        var text = cp.getAttribute("data-copy");
        if (text) JRE.copy(text);
        return;
      }
      var pr = e.target.closest("[data-print]");
      if (pr) { e.preventDefault(); window.print(); return; }
      var mc = e.target.closest("[data-module-complete]");
      if (mc) {
        e.preventDefault();
        var mid = mc.getAttribute("data-module-complete");
        JRE.state.completed[mid] = true;
        var moduleLabels = { paper1: "英文個案卷", paper2: "中文政策卷" };
        JRE.log(20, "完成模組：" + (moduleLabels[mid] || mid));
        JRE.save();
        mc.textContent = "已完成 ✓";
        mc.classList.remove("btn--ghost");
        mc.classList.add("btn--accent");
        JRE.toast("模組已完成，記得做一次實戰鞏固。");
        return;
      }
      var bm = e.target.closest("[data-bookmark]");
      if (bm) {
        e.preventDefault();
        var on = JRE.toggleBookmark(bm.getAttribute("data-bookmark"));
        JRE.toast(on ? "已加入收藏" : "已取消收藏");
        return;
      }
      var top = e.target.closest("[data-top]");
      if (top) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    });

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        var modal = document.getElementById("searchModal");
        if (modal && modal.classList.contains("is-open")) closeSearch(); else openSearch();
      }
      if (e.key === "Escape") closeSearch();
    });

    var searchInput = document.getElementById("siteSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function () { renderSearch(searchInput.value); });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); moveSearchFocus(1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); moveSearchFocus(-1); }
        else if (e.key === "Enter") { e.preventDefault(); activateSearch(); }
      });
    }

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
        if (!JRE.state.theme) applyTheme(e.matches ? "dark" : "light");
      });
    }
  }

  /* ---------- reveal + toc ---------- */
  function initObservers() {
    if ("IntersectionObserver" in window) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObs.unobserve(en.target); } });
      }, { threshold: 0.08 });
      document.querySelectorAll(".reveal").forEach(function (el) { revealObs.observe(el); });

      var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
      if (tocLinks.length) {
        var map = {};
        tocLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
        var tocObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting && map[en.target.id]) {
              tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
              map[en.target.id].classList.add("is-active");
            }
          });
        }, { rootMargin: "-15% 0px -70% 0px" });
        Object.keys(map).forEach(function (id) {
          var sec = document.getElementById(id);
          if (sec) tocObs.observe(sec);
        });
      }
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ---------- generic checklist rendering ---------- */
  JRE.renderChecklist = function (container, options) {
    if (!container) return;
    options = options || {};
    var exam = JRE.examDate();
    var items = (JRE.data && JRE.data.checklist) || [];
    var html = items.map(function (item) {
      var done = !!JRE.state.checklist[item.id];
      var suggested = JRE.addDays(exam, -(22 - item.day));
      return '<label class="check-item' + (done ? " is-done" : "") + '" data-check-row="' + item.id + '">' +
        '<input type="checkbox" data-check-id="' + item.id + '"' + (done ? " checked" : "") + ">" +
        '<span class="day">Day ' + item.day + "</span>" +
        '<span class="check-item__body"><b>' + JRE.escape(item.title) + "</b><span>" + JRE.escape(item.detail) + " · 約 " + item.minutes + " 分鐘</span></span>" +
        (options.showDate ? '<span class="day">' + (suggested.getMonth() + 1) + "/" + suggested.getDate() + "</span>" : "") +
        "</label>";
    }).join("");
    container.innerHTML = html;
    container.querySelectorAll("[data-check-id]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var id = cb.getAttribute("data-check-id");
        var item = items.filter(function (x) { return x.id === id; })[0];
        if (cb.checked) {
          JRE.state.checklist[id] = true;
          JRE.log(item ? item.minutes : 15, "完成清單：" + (item ? item.title : id));
        }
        else delete JRE.state.checklist[id];
        JRE.save();
        var row = container.querySelector('[data-check-row="' + id + '"]');
        if (row) row.classList.toggle("is-done", cb.checked);
        document.dispatchEvent(new CustomEvent("jre:progress"));
      });
    });
  };

  /* ---------- boot ---------- */
  function boot() {
    var page = document.body.getAttribute("data-page") || "";
    var shell = document.getElementById("site-shell");
    if (shell) shell.innerHTML = headerHTML();
    addDynamicSearch();
    if (!document.querySelector('link[rel="icon"]')) {
      var icon = document.createElement("link");
      icon.rel = "icon";
      icon.type = "image/svg+xml";
      icon.href = "assets/img/favicon.svg";
      document.head.appendChild(icon);
    }
    document.body.insertAdjacentHTML("afterbegin", sprite());
    document.body.insertAdjacentHTML("beforeend", footerHTML());
    document.body.insertAdjacentHTML("beforeend", searchHTML());
    applyFont();
    initTheme();
    bindGlobal();
    renderCountdown();
    setInterval(renderCountdown, 1000);
    initObservers();

    // mark daily visit once + remember pages visited
    var today = JRE.todayKey();
    if (!JRE.state.visited[today]) {
      JRE.state.visited[today] = true;
      JRE.save();
    }
    if (!JRE.state.visitedPages) JRE.state.visitedPages = {};
    if (page && !JRE.state.visitedPages[page]) {
      JRE.state.visitedPages[page] = true;
      JRE.save();
    }

    document.querySelectorAll("[data-module-complete]").forEach(function (b) {
      if (JRE.state.completed[b.getAttribute("data-module-complete")]) {
        b.textContent = "已完成 ✓";
        b.classList.remove("btn--ghost");
        b.classList.add("btn--accent");
      }
    });

    document.dispatchEvent(new CustomEvent("jre:ready"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
