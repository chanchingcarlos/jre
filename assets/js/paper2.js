/* Chinese paper — render policy briefs */
(function () {
  "use strict";
  function esc(s) { return JRE.escape(s); }

  function render() {
    var box = document.querySelector("[data-policy-briefs]");
    if (!box) return;
    var briefs = (JRE.data && JRE.data.policyBriefs) || [];
    box.innerHTML = briefs.map(function (b) {
      return '<article class="card" id="brief-' + esc(b.id) + '">' +
        '<div class="row row--between"><span class="chip chip--jade">' + esc(b.tag) + '</span><span class="tag">Policy brief</span></div>' +
        '<h3 class="card-title" style="margin-top:10px">' + esc(b.title) + "</h3>" +
        '<p class="small muted">' + esc(b.summary) + "</p>" +
        '<details class="answer" style="margin-top:6px"><summary>展開：關鍵事實、核心張力、可行選項</summary><div class="answer-body">' +
        '<div class="prompt-block"><h4>關鍵事實</h4><ul>' + b.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="prompt-block"><h4>核心張力</h4><ul>' + b.tensions.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="prompt-block"><h4>可行選項</h4><ul>' + b.options.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="pill-row">' + b.terms.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
        "</div></details></article>";
    }).join("");
    if (location.hash && location.hash.indexOf("#brief-") === 0) {
      var target = document.querySelector(location.hash);
      if (target) {
        setTimeout(function () {
          var prev = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = "auto";
          window.scrollTo(0, target.getBoundingClientRect().top + window.pageYOffset - 88);
          setTimeout(function () { document.documentElement.style.scrollBehavior = prev; }, 60);
        }, 100);
      }
    }
  }

  document.addEventListener("jre:ready", render);
})();
