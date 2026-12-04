/* Practice library — prompts, quizzes, flashcards */
(function () {
  "use strict";

  var zhState = { theme: "all", query: "", bookmarks: false };
  var enState = { theme: "all", query: "", bookmarks: false };

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return JRE.escape(s); }
  function dots(n) {
    var out = "";
    for (var i = 1; i <= 3; i++) out += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return '<span class="difficulty" title="難度 ' + n + '/3">' + out + "</span>";
  }

  /* ==================== Chinese prompts ==================== */
  function renderZh() {
    var box = qs("[data-zh-list]");
    if (!box) return;
    var list = (JRE.data && JRE.data.chinesePrompts) || [];
    box.innerHTML = list.map(function (p) {
      var detailId = "zh-detail-" + p.id;
      var saved = JRE.isBookmarked(p.id);
      var done = !!JRE.state.completed[p.id];
      return '<article class="prompt-card" data-zh-card="' + p.id + '" data-theme="' + esc(p.theme) + '" data-search="' + esc((p.title + " " + p.background + " " + p.theme + " " + p.type).toLowerCase()) + '">' +
        '<div class="prompt-card__top"><div><span class="tag">' + esc(p.theme) + " · " + esc(p.type) + '</span><h3>' + esc(p.title) + '</h3></div>' + dots(p.difficulty) + "</div>" +
        '<div class="prompt-card__meta"><span class="chip">' + p.minutes + ' 分鐘</span><span class="chip chip--jade">' + esc(p.type) + "</span>" + (p.official ? '<span class="chip chip--accent">官方樣本</span>' : '<span class="chip">原創模擬</span>') + "</div>" +
        '<p class="prompt-card__excerpt">' + esc(p.background) + "</p>" +
        '<div class="prompt-card__actions">' +
        '<button class="btn btn--sm" data-toggle-detail="' + detailId + '">睇題目 + 大綱</button>' +
        '<a class="btn btn--ghost btn--sm" href="mock.html?mode=single&type=zh&id=' + encodeURIComponent(p.id) + '">計時作答</a>' +
        '<button class="bookmark-btn' + (saved ? " is-on" : "") + '" data-bookmark="' + p.id + '" aria-pressed="' + (saved ? "true" : "false") + '"><svg class="ic"><use href="#i-bookmark"></use></svg><span class="bookmark-label">' + (saved ? "已收藏" : "收藏") + "</span></button>" +
        "</div>" +
        '<div class="prompt-detail" id="' + detailId + '" hidden>' +
        '<div class="prompt-block"><h4>背景</h4><p>' + esc(p.background) + "</p></div>" +
        '<div class="prompt-block"><h4>題目</h4><p>' + esc(p.prompt) + "</p></div>" +
        '<div class="prompt-block"><h4>題目要求你</h4><ul>' + p.asks.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="prompt-block"><h4>建議大綱（不是標準答案）</h4>' +
        "<p><b>引言：</b>" + esc(p.outline.intro) + "</p>" +
        "<ul>" + p.outline.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        "<p><b>立場：</b>" + esc(p.outline.stance) + "</p>" +
        "<p><b>建議：</b></p><ul>" + p.outline.recommendations.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        "<p><b>結論：</b>" + esc(p.outline.conclusion) + "</p></div>" +
        '<div class="prompt-block"><h4>關鍵詞</h4><div class="pill-row">' + p.keyTerms.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></div>" +
        '<div class="prompt-block"><h4>常見陷阱</h4><ul>' + p.traps.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="row"><a class="btn btn--accent btn--sm" href="mock.html?mode=single&type=zh&id=' + encodeURIComponent(p.id) + '">用此題計時 80 分鐘</a><button class="btn btn--ghost btn--sm" data-practice-complete="' + p.id + '">' + (done ? "已完成 ✓" : "標記完成") + "</button></div>" +
        "</div></article>";
    }).join("");

    buildFilters("zh", list);
    applyZhFilter();
  }

  function buildFilters(kind, list) {
    var box = qs("[data-" + kind + "-filters]");
    if (!box || box.getAttribute("data-built") === "1") return;
    var themes = [];
    list.forEach(function (p) { if (themes.indexOf(p.theme) < 0) themes.push(p.theme); });
    box.innerHTML = '<button class="filter-btn is-active" data-filter="all">全部</button>' + themes.map(function (t) {
      return '<button class="filter-btn" data-filter="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");
    box.setAttribute("data-built", "1");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      qsa(".filter-btn", box).forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      if (kind === "zh") { zhState.theme = b.getAttribute("data-filter"); applyZhFilter(); }
      else { enState.theme = b.getAttribute("data-filter"); applyEnFilter(); }
    });
  }

  function applyZhFilter() {
    var cards = qsa("[data-zh-card]");
    var q = zhState.query.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var themeOk = zhState.theme === "all" || card.getAttribute("data-theme") === zhState.theme;
      var searchOk = !q || card.getAttribute("data-search").indexOf(q) >= 0;
      var bookmarkOk = !zhState.bookmarks || JRE.isBookmarked(card.getAttribute("data-zh-card"));
      var show = themeOk && searchOk && bookmarkOk;
      card.hidden = !show;
      if (show) visible++;
    });
    var count = qs("[data-zh-count]");
    if (count) count.textContent = visible + " / " + cards.length + " 題";
  }

  /* ==================== English prompts ==================== */
  function renderEn() {
    var box = qs("[data-en-list]");
    if (!box) return;
    var list = (JRE.data && JRE.data.englishTasks) || [];
    box.innerHTML = list.map(function (p) {
      var detailId = "en-detail-" + p.id;
      var saved = JRE.isBookmarked(p.id);
      var done = !!JRE.state.completed[p.id];
      return '<article class="prompt-card" data-en-card="' + p.id + '" data-theme="' + esc(p.theme) + '" data-search="' + esc((p.title + " " + p.background + " " + p.theme + " " + p.role).toLowerCase()) + '">' +
        '<div class="prompt-card__top"><div><span class="tag">' + esc(p.theme) + " · case</span><h3>" + esc(p.title) + "</h3></div>" + dots(p.difficulty) + "</div>" +
        '<div class="prompt-card__meta"><span class="chip">' + p.minutes + ' min</span><span class="chip chip--blue">' + esc(p.role) + "</span>" + (p.official ? '<span class="chip chip--accent">官方樣本</span>' : '<span class="chip">原創模擬</span>') + "</div>" +
        '<p class="prompt-card__excerpt">' + esc(p.background) + "</p>" +
        '<div class="prompt-card__actions">' +
        '<button class="btn btn--sm" data-toggle-detail="' + detailId + '">View task + outline</button>' +
        '<a class="btn btn--ghost btn--sm" href="mock.html?mode=single&type=en&id=' + encodeURIComponent(p.id) + '">計時作答</a>' +
        '<button class="bookmark-btn' + (saved ? " is-on" : "") + '" data-bookmark="' + p.id + '" aria-pressed="' + (saved ? "true" : "false") + '"><svg class="ic"><use href="#i-bookmark"></use></svg><span class="bookmark-label">' + (saved ? "已收藏" : "收藏") + "</span></button>" +
        "</div>" +
        '<div class="prompt-detail" id="' + detailId + '" hidden>' +
        '<div class="prompt-block"><h4>Your role</h4><p>' + esc(p.role) + "</p></div>" +
        '<div class="prompt-block"><h4>Background</h4><p>' + esc(p.background) + "</p></div>" +
        '<div class="prompt-block"><h4>Task</h4><p>' + esc(p.taskIntro) + "</p><ul>" + p.tasks.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul><p><b>" + esc(p.instruction) + "</b></p></div>" +
        '<div class="prompt-block"><h4>Data file sections</h4><ul>' + p.data.map(function (d) { return "<li>" + esc(d.title) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="prompt-block"><h4>Suggested structure</h4><ul>' +
        '<li><b>Intro:</b> ' + esc(p.outline.intro) + "</li>" +
        '<li><b>Problem 1:</b> ' + esc(p.outline.problem1) + "</li>" +
        '<li><b>Problem 2:</b> ' + esc(p.outline.problem2) + "</li>" +
        '<li><b>Recommendation 1:</b> ' + esc(p.outline.rec1) + "</li>" +
        '<li><b>Recommendation 2:</b> ' + esc(p.outline.rec2) + "</li>" +
        '<li><b>Conclusion:</b> ' + esc(p.outline.conclusion) + "</li>" +
        "</ul></div>" +
        '<div class="prompt-block"><h4>Useful phrases</h4><ul>' + p.phrases.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="prompt-block"><h4>Common traps</h4><ul>' + p.traps.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="row"><a class="btn btn--accent btn--sm" href="mock.html?mode=single&type=en&id=' + encodeURIComponent(p.id) + '">用此個案計時 100 分鐘</a><button class="btn btn--ghost btn--sm" data-practice-complete="' + p.id + '">' + (done ? "已完成 ✓" : "標記完成") + "</button></div>" +
        "</div></article>";
    }).join("");

    buildFilters("en", list);
    applyEnFilter();
  }

  function applyEnFilter() {
    var cards = qsa("[data-en-card]");
    var q = enState.query.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var themeOk = enState.theme === "all" || card.getAttribute("data-theme") === enState.theme;
      var searchOk = !q || card.getAttribute("data-search").indexOf(q) >= 0;
      var bookmarkOk = !enState.bookmarks || JRE.isBookmarked(card.getAttribute("data-en-card"));
      var show = themeOk && searchOk && bookmarkOk;
      card.hidden = !show;
      if (show) visible++;
    });
    var count = qs("[data-en-count]");
    if (count) count.textContent = visible + " / " + cards.length + " cases";
  }

  /* ==================== tabs ==================== */
  function setTab(name) {
    qsa("[data-tab]").forEach(function (b) {
      var on = b.getAttribute("data-tab") === name;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    qsa("[data-panel]").forEach(function (p) {
      p.classList.toggle("is-active", p.getAttribute("data-panel") === name);
    });
  }

  function handleHash() {
    var h = (location.hash || "").replace("#", "");
    if (!h) return;
    if (h === "quiz-en") { setTab("quiz"); switchQuiz("en"); }
    else if (h === "quiz") { setTab("quiz"); }
    else if (h === "cards" || h === "zh" || h === "en") setTab(h);
  }

  /* ==================== quiz ==================== */
  var quiz = { type: "zh", index: 0, score: 0, answered: false, saved: false, results: [] };

  function quizData() {
    return quiz.type === "zh" ? JRE.data.zhQuiz : JRE.data.enQuiz;
  }

  function updateBest() {
    var best = 0;
    JRE.state.quiz.forEach(function (q) {
      if (q.total) best = Math.max(best, Math.round(q.score / q.total * 100));
    });
    qsa("[data-quiz-best]").forEach(function (el) { el.textContent = best ? best + "%" : "—"; });
  }

  function mountQuiz() {
    var mount = qs("#quizMount");
    if (!mount) return;
    var data = quizData();
    if (quiz.index >= data.length) { renderResult(); return; }
    var q = data[quiz.index];
    var pct = Math.round((quiz.index / data.length) * 100);

    mount.innerHTML = '<div class="quiz-head"><span class="tag">' + (quiz.type === "zh" ? "中文語文" : "English usage") + "</span><span class=\"small muted\">" + (quiz.index + 1) + " / " + data.length + "</span></div>" +
      '<div class="progress-line" style="margin-bottom:20px"><span style="width:' + pct + '%"></span></div>' +
      '<p class="quiz-q">' + esc(q.q) + "</p>" +
      '<div class="quiz-options">' + q.options.map(function (o, i) {
        return '<button class="quiz-option" data-option="' + i + '"><span class="letter">' + String.fromCharCode(65 + i) + "</span><span>" + esc(o) + "</span></button>";
      }).join("") + "</div>" +
      '<div id="quizFeedback"></div>' +
      '<div class="row row--between"><button class="btn btn--ghost btn--sm" data-quiz-restart>重新開始</button><button class="btn btn--accent btn--sm hide" data-quiz-next>下一題 →</button></div>';

    qsa("[data-option]", mount).forEach(function (btn) {
      btn.addEventListener("click", function () { answerQuiz(Number(btn.getAttribute("data-option"))); });
    });
    var restart = qs("[data-quiz-restart]", mount);
    if (restart) restart.addEventListener("click", function () { resetQuiz(quiz.type); });
    var next = qs("[data-quiz-next]", mount);
    if (next) next.addEventListener("click", function () { quiz.index++; quiz.answered = false; mountQuiz(); });
  }

  function answerQuiz(choice) {
    if (quiz.answered) return;
    quiz.answered = true;
    var data = quizData();
    var q = data[quiz.index];
    var correct = choice === q.answer;
    if (correct) quiz.score++;
    quiz.results.push({ q: q.q, correct: correct, chosen: q.options[choice], answer: q.options[q.answer], explain: q.explain });
    var mount = qs("#quizMount");
    qsa("[data-option]", mount).forEach(function (btn, i) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("is-correct");
      if (i === choice && !correct) btn.classList.add("is-wrong");
    });
    var fb = qs("#quizFeedback", mount);
    if (fb) {
      fb.innerHTML = '<div class="quiz-feedback ' + (correct ? "is-correct" : "is-wrong") + '"><strong>' + (correct ? "答對。" : "答錯。正確答案：" + esc(q.options[q.answer])) + "</strong>" + esc(q.explain) + "</div>";
    }
    var next = qs("[data-quiz-next]", mount);
    if (next) {
      next.classList.remove("hide");
      next.textContent = quiz.index === data.length - 1 ? "睇結果 →" : "下一題 →";
    }
  }

  function renderResult() {
    var mount = qs("#quizMount");
    if (!mount) return;
    var data = quizData();
    var pct = Math.round(quiz.score / data.length * 100);
    if (!quiz.saved) {
      JRE.addQuizResult(quiz.type, quiz.score, data.length);
      JRE.log(5, "語文快測：" + (quiz.type === "zh" ? "中文語文" : "English usage"));
      quiz.saved = true;
      updateBest();
    }
    var msg = pct >= 85 ? "非常穩。保持手感，兩星期後再測一次。" : pct >= 70 ? "不錯。睇返答錯嘅題目，通常係一兩個概念未清。" : pct >= 50 ? "有基礎，但弱點明顯。先處理最常錯的兩類題。" : "唔好灰心。由解釋開始讀，唔好背答案。";
    var wrong = quiz.results.filter(function (r) { return !r.correct; });
    mount.innerHTML = '<div class="quiz-result">' +
      '<span class="tag">' + (quiz.type === "zh" ? "中文語文" : "English usage") + " · 完成</span>" +
      '<div class="score">' + quiz.score + '<small> / ' + data.length + "</small></div>" +
      '<p class="muted" style="margin:8px 0 4px">' + pct + "% · " + esc(msg) + "</p>" +
      '<div class="progress-line" style="max-width:360px;margin:14px auto"><span style="width:' + pct + '%"></span></div>' +
      '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn btn--accent" data-quiz-retry>再試一次</button><button class="btn btn--ghost" data-quiz-other>試另一語言</button></div>' +
      (wrong.length ? '<details class="answer" style="text-align:left;margin-top:24px"><summary>睇返 ' + wrong.length + " 條答錯嘅題目</summary><div class=\"answer-body\">" + wrong.map(function (r) {
        return '<div style="padding:9px 0;border-bottom:1px solid var(--line)"><b>' + esc(r.q) + "</b><br><span class=\"small\">你答：" + esc(r.chosen) + " · 正確：" + esc(r.answer) + "</span><br><span class=\"small muted\">" + esc(r.explain) + "</span></div>";
      }).join("") + "</div></details>" : "") +
      "</div>";
    var retry = qs("[data-quiz-retry]", mount);
    if (retry) retry.addEventListener("click", function () { resetQuiz(quiz.type); });
    var other = qs("[data-quiz-other]", mount);
    if (other) other.addEventListener("click", function () { switchQuiz(quiz.type === "zh" ? "en" : "zh"); });
  }

  function resetQuiz(type) {
    quiz = { type: type || quiz.type, index: 0, score: 0, answered: false, saved: false, results: [] };
    qsa("[data-quiz-type]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-quiz-type") === quiz.type);
    });
    mountQuiz();
  }

  function switchQuiz(type) {
    if (quiz.type === type && !quiz.saved && quiz.index === 0) return;
    resetQuiz(type);
  }

  /* ==================== flashcards ==================== */
  var flash = { deck: [], index: 0, flipped: false };

  function initFlash() {
    flash.deck = (JRE.data.flashcards || []).slice();
    flash.index = 0;
    renderFlash();
    var card = qs("[data-flashcard]");
    if (card) card.addEventListener("click", function () {
      flash.flipped = !flash.flipped;
      card.classList.toggle("is-flipped", flash.flipped);
    });
    qsa("[data-flash-prev]").forEach(function (b) { b.addEventListener("click", function () { moveFlash(-1); }); });
    qsa("[data-flash-next]").forEach(function (b) { b.addEventListener("click", function () { moveFlash(1); }); });
    qsa("[data-flash-shuffle]").forEach(function (b) { b.addEventListener("click", function () {
      for (var i = flash.deck.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = flash.deck[i]; flash.deck[i] = flash.deck[j]; flash.deck[j] = tmp;
      }
      flash.index = 0; flash.flipped = false; renderFlash(); JRE.toast("已洗牌");
    }); });
    qsa("[data-flash-mark]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = Number(b.getAttribute("data-flash-mark"));
        var c = flash.deck[flash.index];
        JRE.state.flash[c.id] = val;
        JRE.save();
        JRE.log(2, "詞卡：" + c.front);
        updateFlashKnown();
        moveFlash(1);
      });
    });
  }

  function renderFlash() {
    var c = flash.deck[flash.index];
    if (!c) return;
    var card = qs("[data-flashcard]");
    if (card) card.classList.remove("is-flipped");
    flash.flipped = false;
    var front = qs("[data-flash-front]");
    var back = qs("[data-flash-back]");
    var note = qs("[data-flash-note]");
    var tag = qs("[data-flash-tag]");
    var tagBack = qs("[data-flash-tag-back]");
    var hint = qs("[data-flash-hint]");
    if (front) front.textContent = c.front;
    if (back) back.textContent = c.back;
    if (note) note.textContent = c.note;
    if (tag) tag.textContent = c.tag;
    if (tagBack) tagBack.textContent = "English · " + c.tag;
    if (hint) hint.textContent = JRE.state.flash[c.id] === 1 ? "已掌握 · 點擊重溫" : "點擊翻面";
    qsa("[data-flash-count]").forEach(function (el) { el.textContent = (flash.index + 1) + " / " + flash.deck.length; });
    updateFlashKnown();
  }

  function updateFlashKnown() {
    var total = flash.deck.length || 1;
    var known = flash.deck.filter(function (c) { return JRE.state.flash[c.id] === 1; }).length;
    qsa("[data-flash-known]").forEach(function (el) { el.textContent = known + " / " + total + " 已掌握"; });
  }

  function moveFlash(dir) {
    flash.index = (flash.index + dir + flash.deck.length) % flash.deck.length;
    renderFlash();
  }

  /* ==================== events ==================== */
  function init() {
    renderZh();
    renderEn();
    resetQuiz("zh");
    initFlash();
    handleHash();
    updateBest();

    qsa("[data-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        var name = b.getAttribute("data-tab");
        setTab(name);
        history.replaceState(null, "", "#" + name);
      });
    });

    qsa("[data-quiz-type]").forEach(function (b) {
      b.addEventListener("click", function () { switchQuiz(b.getAttribute("data-quiz-type")); });
    });

    var zs = qs("[data-zh-search]");
    if (zs) zs.addEventListener("input", function () { zhState.query = zs.value; applyZhFilter(); });
    var es = qs("[data-en-search]");
    if (es) es.addEventListener("input", function () { enState.query = es.value; applyEnFilter(); });

    var searchParams = new URLSearchParams(window.location.search);
    var q = searchParams.get("q");
    if (q) {
      if (location.hash === "#en" || location.hash === "#en-quiz") {
        enState.query = q;
        if (es) es.value = q;
        applyEnFilter();
        setTab("en");
      } else {
        zhState.query = q;
        if (zs) zs.value = q;
        applyZhFilter();
        setTab("zh");
      }
    }

    qsa('[data-bookmark-filter="zh"]').forEach(function (b) {
      b.addEventListener("click", function () {
        zhState.bookmarks = !zhState.bookmarks;
        b.classList.toggle("is-active", zhState.bookmarks);
        applyZhFilter();
      });
    });
    qsa('[data-bookmark-filter="en"]').forEach(function (b) {
      b.addEventListener("click", function () {
        enState.bookmarks = !enState.bookmarks;
        b.classList.toggle("is-active", enState.bookmarks);
        applyEnFilter();
      });
    });

    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-toggle-detail]");
      if (t) {
        var detail = document.getElementById(t.getAttribute("data-toggle-detail"));
        if (detail) {
          detail.hidden = !detail.hidden;
          t.textContent = detail.hidden ? "睇題目 + 大綱" : "收起大綱";
        }
        return;
      }
      var complete = e.target.closest("[data-practice-complete]");
      if (complete) {
        var id = complete.getAttribute("data-practice-complete");
        JRE.state.completed[id] = !JRE.state.completed[id];
        JRE.save();
        complete.textContent = JRE.state.completed[id] ? "已完成 ✓" : "標記完成";
        if (JRE.state.completed[id]) {
          var card = complete.closest(".prompt-card");
          var title = card ? card.querySelector("h3")?.textContent : id;
          JRE.log(20, "完成題目：" + (title || id));
          JRE.toast("已標記完成");
        }
        return;
      }
    });

    window.addEventListener("hashchange", handleHash);
  }

  document.addEventListener("jre:ready", init);
})();
