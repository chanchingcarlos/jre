/* Home dashboard */
(function () {
  "use strict";
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function refreshStats() {
    var s = JRE.stats();
    qsa('[data-stat="overall"]').forEach(function (el) { el.textContent = s.overall + "%"; });
    qsa('[data-stat="streak"]').forEach(function (el) { el.textContent = s.streak; });
    qsa('[data-stat="checklist-done"]').forEach(function (el) { el.textContent = s.checklistDone; });
    qsa('[data-stat="checklist-total"]').forEach(function (el) { el.textContent = s.checklistTotal; });
    qsa('[data-stat="mocks"]').forEach(function (el) { el.textContent = s.mockCount; });
    qsa('[data-bar="streak"]').forEach(function (el) { el.style.width = Math.min(100, s.streak / 7 * 100) + "%"; });
    qsa('[data-bar="checklist"]').forEach(function (el) { el.style.width = s.checklistPct + "%"; });
    qsa('[data-bar="mocks"]').forEach(function (el) { el.style.width = s.mockPct + "%"; });
    qsa('[data-ring]').forEach(function (el) {
      el.style.setProperty("--p", s.overall);
    });
  }

  function greeting() {
    var h = new Date().getHours();
    if (h < 12) return "早晨";
    if (h < 18) return "午安";
    return "晚安";
  }

  function renderToday() {
    var box = qs("[data-today-focus]");
    if (!box) return;
    var items = (JRE.data && JRE.data.checklist) || [];
    var next = items.filter(function (i) { return !JRE.state.checklist[i.id]; });
    var days = JRE.daysToExam();
    var head = '<span class="tag">' + greeting() + " · 距考試 " + (days > 0 ? days + " 日" : "已舉行") + "</span>";

    if (!next.length) {
      box.innerHTML = head + '<h3 style="margin:6px 0 8px">21 日清單全部完成。</h3>' +
        '<p class="muted">你已經行完整條路線。最後階段只做兩件事：保持手感、唔好再開新戰場。建議做一次全卷，然後早睡。</p>' +
        '<div class="row" style="margin-top:18px"><a class="btn btn--accent" href="mock.html">做最後一次全卷</a><a class="btn btn--ghost" href="progress.html">睇進度</a></div>';
      return;
    }

    var item = next[0];
    var exam = JRE.examDate();
    var suggested = JRE.addDays(exam, -(22 - item.day));
    var dateLabel = (suggested.getMonth() + 1) + "月" + suggested.getDate() + "日";
    var later = next.slice(1, 3).map(function (n) {
      return '<div class="row row--between" style="padding:9px 0;border-top:1px solid var(--line)"><span class="small"><span class="mono muted">Day ' + n.day + "</span> · " + JRE.escape(n.title) + '</span><span class="tag">' + n.minutes + " min</span></div>";
    }).join("");

    box.innerHTML = head +
      '<div class="row" style="margin:8px 0 2px"><span class="badge badge--accent">Day ' + item.day + '</span><span class="small muted">建議日期：' + dateLabel + "</span></div>" +
      "<h3 style=\"margin:4px 0 8px\">" + JRE.escape(item.title) + "</h3>" +
      '<p class="muted" style="max-width:52ch">' + JRE.escape(item.detail) + "</p>" +
      '<div class="pill-row" style="margin:16px 0"><span class="chip chip--jade">約 ' + item.minutes + ' 分鐘</span><span class="chip">21 日計劃</span><span class="chip">可標記完成</span></div>' +
      '<div class="row"><a class="btn btn--accent" href="' + item.link + '">開始呢項任務</a><button class="btn btn--ghost" data-today-complete="' + item.id + '">標記完成</button><a class="btn btn--ghost" href="progress.html#checklist">睇全清單</a></div>' +
      (later ? '<div style="margin-top:20px"><span class="tag">Next up</span>' + later + "</div>" : "");

    var btn = qs("[data-today-complete]", box);
    if (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-today-complete");
        JRE.state.checklist[id] = true;
        JRE.log(item.minutes || 15, "完成清單：" + item.title);
        JRE.save();
        JRE.toast("已完成 Day " + item.day + "，繼續保持。");
        refreshStats();
        renderToday();
      });
    }
  }

  function init() {
    refreshStats();
    renderToday();
  }

  document.addEventListener("jre:ready", init);
  document.addEventListener("jre:progress", function () { refreshStats(); renderToday(); });
})();
