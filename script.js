(function () {
  "use strict";

  var puzzles = window.PUZZLES || [];
  var EPOCH = Date.UTC(2026, 10, 4); // day #1 = 2026-11-04
  var STORE = "rosetta-progress-v1";

  function $(id) { return document.getElementById(id); }

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function save(p) {
    try { localStorage.setItem(STORE, JSON.stringify(p)); } catch (e) { /* storage unavailable */ }
  }

  function todayIndex() {
    var now = new Date();
    var utc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.floor((utc - EPOCH) / 86400000);
    return Math.max(0, days) % puzzles.length;
  }

  // Each puzzle has its own address: #7 is the seventh. Anything else means today's.
  function indexFromHash() {
    var m = /^#([1-9]\d*)$/.exec(location.hash);
    return m && m[1] <= puzzles.length ? m[1] - 1 : todayIndex();
  }

  function go(i) { location.hash = "#" + (i + 1); }

  function isSolved(i) { return !!(progress[i] && progress[i].solved); }

  function correctIndex(p) {
    return p.choices.findIndex(function (c) { return c.correct; });
  }

  // The next unsolved puzzle after this one, wrapping round; -1 when all are solved.
  function nextUnsolved() {
    for (var step = 1; step < puzzles.length; step++) {
      var i = (current + step) % puzzles.length;
      if (!isSolved(i)) return i;
    }
    return -1;
  }

  var progress = load();
  var current = indexFromHash();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text).replace(/"([^"]*)"/g, "“$1”").replace(/'/g, "’");
    return n;
  }

  function foreign(node, p) {
    node.lang = p.lang;
    return node;
  }

  function buildArchive() {
    puzzles.forEach(function (p, i) {
      var li = el("li");
      var a = el("a");
      a.href = "#" + (i + 1);
      a.appendChild(el("span", "num", i + 1));
      a.appendChild(el("span", "name", p.language + ", " + p.title.charAt(0).toLowerCase() + p.title.slice(1)));
      a.appendChild(el("span", "note"));
      a.appendChild(el("span", "sr"));
      li.appendChild(a);
      $("archive").appendChild(li);
    });
  }

  function renderProgress() {
    var today = todayIndex();
    var solved = 0;
    Array.prototype.forEach.call($("archive").querySelectorAll("a"), function (a, i) {
      if (isSolved(i)) solved++;
      a.className = isSolved(i) ? "solved" : "";
      a.querySelector(".note").textContent = i === today ? " (today)" : "";
      a.querySelector(".sr").textContent = isSolved(i) ? ", solved" : "";
      if (i === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    $("history").textContent = solved + " of " + puzzles.length + " solved";
  }

  function render() {
    var p = puzzles[current];
    $("day").textContent = (current === todayIndex() ? "today, " : "") + "no. " + (current + 1);
    $("language").textContent = p.language;
    $("level").textContent = p.level.toLowerCase();
    $("share-note").textContent = "";
    $("puzzle-title").textContent = p.title.replace(/'/g, "’");
    $("prev").disabled = current === 0;
    $("next").disabled = current === puzzles.length - 1;

    var left = $("study");
    left.textContent = "";

    if (p.type === "decipher") {
      var table = el("table");
      table.id = "key";
      var head = el("tr");
      head.appendChild(el("th", null, "phrase"));
      head.appendChild(el("th", null, "translation"));
      table.appendChild(head);
      p.examples.forEach(function (row) {
        var tr = el("tr");
        tr.appendChild(foreign(el("td", null, row[0]), p));
        tr.appendChild(el("td", null, row[1]));
        table.appendChild(tr);
      });
      left.appendChild(table);
    } else {
      var convo = el("div", "convo");
      p.conversation.forEach(function (line, i) {
        var said = el("p", "line");
        said.appendChild(el("b", null, i % 2 ? "B" : "A"));
        said.appendChild(foreign(el("span", null, line), p));
        convo.appendChild(said);
      });
      left.appendChild(convo);
    }

    var form = $("quiz");
    form.textContent = "";
    var fs = el("fieldset");
    fs.appendChild(el("legend", null, p.question));
    p.choices.forEach(function (c, i) {
      var label = el("label", "choice");
      var input = el("input");
      input.type = "radio";
      input.name = "answer";
      input.value = i;
      label.appendChild(input);
      var text = el("span", null, c.text);
      label.appendChild(p.type === "decipher" ? foreign(text, p) : text);
      fs.appendChild(label);
    });
    form.appendChild(fs);
    var btn = el("button", "check", "check answer");
    btn.type = "submit";
    form.appendChild(btn);

    var fb = $("feedback");
    fb.textContent = "";
    fb.className = "";

    var done = progress[current];
    if (done) {
      var shown = done.solved ? correctIndex(p) : done.last;
      showFeedback(p, shown);
      var radio = form.querySelector('input[value="' + shown + '"]');
      if (radio) radio.checked = true;
    }
    renderProgress();
  }

  function showFeedback(p, idx) {
    var c = p.choices[idx];
    var fb = $("feedback");
    fb.textContent = "";
    fb.className = c.correct ? "good" : "bad";
    fb.setAttribute("role", "status");
    fb.appendChild(el("strong", null, c.correct ? "Yes. " : "No. "));
    fb.appendChild(el("span", null, c.why));
    if (c.correct) {
      fb.appendChild(el("p", "takeaway", p.takeaway));
      revealTranslation(p);
      var next = nextUnsolved();
      if (next >= 0) {
        var a = el("a", "onward", "next puzzle");
        a.href = "#" + (next + 1);
        fb.appendChild(a);
      } else {
        fb.appendChild(el("p", "takeaway", "You've solved all " + puzzles.length + "."));
      }
    }
  }

  function revealTranslation(p) {
    if (!p.translation || $("study").querySelector(".gloss")) return;
    Array.prototype.forEach.call($("study").querySelectorAll(".line"), function (b, i) {
      b.appendChild(el("span", "gloss", p.translation[i]));
    });
  }

  $("quiz").addEventListener("submit", function (e) {
    e.preventDefault();
    var sel = $("quiz").querySelector("input:checked");
    var fb = $("feedback");
    if (!sel) {
      fb.className = "bad";
      fb.textContent = "Pick an answer first.";
      return;
    }
    var idx = Number(sel.value);
    var p = puzzles[current];
    var prev = progress[current] || { tries: 0, solved: false };
    // Once solved, the result is final: trying other answers is just exploring.
    // Checking the same wrong answer again isn't a new try either.
    if (!prev.solved && prev.last !== idx) {
      progress[current] = { tries: prev.tries + 1, solved: !!p.choices[idx].correct, last: idx };
      save(progress);
    }
    showFeedback(p, idx);
    renderProgress();
  });

  $("prev").addEventListener("click", function () { if (current > 0) go(current - 1); });
  $("next").addEventListener("click", function () { if (current < puzzles.length - 1) go(current + 1); });
  window.addEventListener("hashchange", function () { current = indexFromHash(); render(); });

  $("share").addEventListener("click", function () {
    var d = progress[current];
    var num = current + 1;
    var text = "Rosetta no. " + num + " (" + puzzles[current].language + "): " +
      (d && d.solved ? "solved in " + d.tries + (d.tries === 1 ? " try" : " tries") : "still working on it") +
      "\n" + location.href.split("#")[0] + "#" + num;
    var note = $("share-note");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { note.textContent = "copied"; },
        function () { note.textContent = text; });
    } else {
      note.textContent = text;
    }
  });

  if (puzzles.length) {
    buildArchive();
    render();
  }
})();
