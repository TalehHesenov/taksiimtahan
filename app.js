(() => {
  // ===== Ayarlar =====
  const ACCESS_CODE = "Alitehsillitaksiler";
  const QUESTION_COUNT = 20;
  const PASS_SCORE = 10;
  const DURATION_MIN = 60;
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  // ===== Sual bankını oxu =====
  function parseBank(raw) {
    const out = [];
    let cur = null;
    let topic = "";
    (raw || "").split(/\r?\n/).forEach((line) => {
      const l = line.trim();
      if (!l) return;
      let m;
      if (l.startsWith("#")) { topic = l.replace(/^#+\s*/, ""); return; }
      if ((m = l.match(/^\d+\s*[.)]\s*(.+)$/))) {
        cur = { q: m[1], opts: [], ans: -1, topic };
        out.push(cur);
        return;
      }
      if (!cur) return;
      if (l.startsWith(">")) { cur.q += "\n" + l.replace(/^>\s*/, ""); return; }
      if ((m = l.match(/^Şəkil\s*:\s*(.+)$/i))) { cur.img = m[1].trim(); return; }
      if ((m = l.match(/^Cavab\s*:\s*([a-fA-F])/i))) {
        cur.ans = "abcdef".indexOf(m[1].toLowerCase());
        return;
      }
      if ((m = l.match(/^([a-fA-F])\s*\)\s*(.+)$/))) cur.opts.push(m[2]);
    });
    return out.filter((q) => q.opts.length >= 2 && q.ans >= 0 && q.ans < q.opts.length);
  }

  const BANKS = {
    general: { name: "Ümumi sual bankı", questions: parseBank(window.BANK_GENERAL) },
    special: { name: "Xüsusi imtahan sualları", questions: parseBank(window.BANK_SPECIAL) },
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

  // Təsadüfi 20 sual seç (eyni mətnli təkrar suallar bir imtahana düşməsin), variantları qarışdır
  function buildExam(bankKey) {
    const seen = new Set();
    const picked = [];
    for (const q of shuffle(BANKS[bankKey].questions)) {
      const key = norm(q.q);
      if (seen.has(key)) continue;
      seen.add(key);
      picked.push(q);
      if (picked.length === QUESTION_COUNT) break;
    }
    return picked.map((q) => ({
      q: q.q,
      img: q.img || null,
      topic: q.topic,
      opts: shuffle(q.opts.map((t, i) => ({ t, correct: i === q.ans }))),
      chosen: null,
    }));
  }

  // ===== Vəziyyət =====
  let state = null; // { bankKey, items, idx, endAt, startAt, timerId, finished }

  const $ = (id) => document.getElementById(id);
  const screens = ["login", "menu", "exam", "result"];
  function show(name) {
    screens.forEach((s) => $("screen-" + s).classList.toggle("hidden", s !== name));
    $("timer").classList.toggle("hidden", name !== "exam");
    window.scrollTo(0, 0);
  }

  // ===== Giriş =====
  $("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = $("code-input").value.trim();
    if (val === ACCESS_CODE) {
      sessionStorage.setItem("auth", "1");
      $("login-error").classList.add("hidden");
      $("code-input").value = "";
      openMenu();
    } else {
      $("login-error").classList.remove("hidden");
      $("code-input").select();
    }
  });

  $("logout-btn").addEventListener("click", () => {
    sessionStorage.removeItem("auth");
    show("login");
  });

  // ===== Menyu =====
  function openMenu() {
    for (const key of Object.keys(BANKS)) {
      const n = BANKS[key].questions.length;
      const btn = document.querySelector(`.exam-card[data-exam="${key}"]`);
      $("desc-" + key).textContent = n
        ? `Bankda ${n} sual • hər dəfə ${Math.min(n, QUESTION_COUNT)} təsadüfi sual`
        : "Suallar hələ əlavə olunmayıb";
      btn.disabled = n === 0;
    }
    show("menu");
  }

  document.querySelectorAll(".exam-card").forEach((btn) =>
    btn.addEventListener("click", () => startExam(btn.dataset.exam))
  );

  // ===== İmtahan =====
  function startExam(bankKey) {
    stopTimer();
    const now = Date.now();
    state = {
      bankKey,
      items: buildExam(bankKey),
      idx: 0,
      startAt: now,
      endAt: now + DURATION_MIN * 60 * 1000,
      timerId: null,
      finished: false,
    };
    $("exam-name").textContent = BANKS[bankKey].name;
    buildGrid();
    renderQuestion();
    show("exam");
    tick();
    state.timerId = setInterval(tick, 1000);
  }

  function stopTimer() {
    if (state && state.timerId) clearInterval(state.timerId);
  }

  function tick() {
    const left = Math.max(0, state.endAt - Date.now());
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    const t = $("timer");
    t.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    t.classList.toggle("warn", left <= 5 * 60 * 1000);
    if (left <= 0) finishExam(true);
  }

  function buildGrid() {
    const grid = $("q-grid");
    grid.innerHTML = "";
    state.items.forEach((_, i) => {
      const b = document.createElement("button");
      b.textContent = i + 1;
      b.addEventListener("click", () => { state.idx = i; renderQuestion(); });
      grid.appendChild(b);
    });
  }

  function renderQuestion() {
    const { items, idx } = state;
    const item = items[idx];
    const total = items.length;
    const answered = items.filter((x) => x.chosen !== null).length;

    $("q-number").textContent = `Sual ${idx + 1} / ${total}`;
    $("q-text").textContent = item.q;
    const qi = $("q-img");
    if (item.img) { qi.src = item.img; qi.classList.remove("hidden"); }
    else { qi.removeAttribute("src"); qi.classList.add("hidden"); }
    $("progress-text").textContent = `Cavablandırılıb: ${answered} / ${total}`;
    $("progress-bar").style.width = (answered / total) * 100 + "%";

    const box = $("options");
    box.innerHTML = "";
    item.opts.forEach((o, i) => {
      const b = document.createElement("button");
      b.className = "option" + (item.chosen === i ? " selected" : "");
      b.innerHTML = `<span class="letter">${LETTERS[i]}</span><span></span>`;
      b.lastChild.textContent = o.t;
      b.addEventListener("click", () => {
        item.chosen = item.chosen === i ? null : i;
        renderQuestion();
      });
      box.appendChild(b);
    });

    $("prev-btn").disabled = idx === 0;
    $("next-btn").textContent = idx === total - 1 ? "Bitir ✓" : "Növbəti →";

    [...$("q-grid").children].forEach((b, i) => {
      b.classList.toggle("answered", items[i].chosen !== null);
      b.classList.toggle("current", i === idx);
    });
  }

  $("prev-btn").addEventListener("click", () => {
    if (state.idx > 0) { state.idx--; renderQuestion(); }
  });
  $("next-btn").addEventListener("click", () => {
    if (state.idx < state.items.length - 1) { state.idx++; renderQuestion(); }
    else askFinish();
  });
  $("finish-btn").addEventListener("click", askFinish);

  document.addEventListener("keydown", (e) => {
    if ($("screen-exam").classList.contains("hidden") || !$("modal").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") $("next-btn").click();
    if (e.key === "ArrowLeft") $("prev-btn").click();
    const n = "1234".indexOf(e.key);
    const abcd = "abcd".indexOf(e.key.toLowerCase());
    const pick = n >= 0 ? n : abcd;
    if (pick >= 0 && pick < state.items[state.idx].opts.length) {
      document.querySelectorAll("#options .option")[pick].click();
    }
  });

  function askFinish() {
    const empty = state.items.filter((x) => x.chosen === null).length;
    $("modal-text").textContent = empty
      ? `${empty} sual cavabsız qalıb. İmtahanı bitirmək istəyirsiniz?`
      : "Bütün suallar cavablandırılıb. İmtahanı bitirmək istəyirsiniz?";
    $("modal").classList.remove("hidden");
  }
  $("modal-cancel").addEventListener("click", () => $("modal").classList.add("hidden"));
  $("modal-ok").addEventListener("click", () => {
    $("modal").classList.add("hidden");
    finishExam(false);
  });

  // ===== Nəticə =====
  function finishExam(timeUp) {
    if (!state || state.finished) return;
    state.finished = true;
    stopTimer();
    $("modal").classList.add("hidden");

    const items = state.items;
    const correct = items.filter((x) => x.chosen !== null && x.opts[x.chosen].correct).length;
    const empty = items.filter((x) => x.chosen === null).length;
    const wrong = items.length - correct - empty;
    const passed = correct >= PASS_SCORE;
    const usedMs = Math.min(Date.now(), state.endAt) - state.startAt;
    const um = Math.floor(usedMs / 60000), us = Math.floor((usedMs % 60000) / 1000);

    $("result-box").className = "card result-box " + (passed ? "pass" : "fail");
    $("result-emoji").textContent = passed ? "🎉" : "😕";
    $("result-title").textContent =
      (timeUp ? "Vaxt bitdi! " : "") + (passed ? "Təbriklər, imtahandan keçdiniz!" : "Təəssüf, imtahandan keçmədiniz");
    $("score-num").textContent = correct;
    $("score-total").textContent = items.length;
    $("stat-correct").textContent = correct;
    $("stat-wrong").textContent = wrong;
    $("stat-empty").textContent = empty;
    $("stat-time").textContent = `${um}:${String(us).padStart(2, "0")}`;

    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
    renderReview("all");
    show("result");
  }

  function renderReview(filter) {
    const box = $("review");
    box.innerHTML = "";
    state.items.forEach((item, i) => {
      const isOk = item.chosen !== null && item.opts[item.chosen].correct;
      if (filter === "correct" && !isOk) return;
      if (filter === "wrong" && isOk) return;

      const el = document.createElement("div");
      el.className = "review-item " + (isOk ? "ok" : "bad");

      const head = document.createElement("div");
      head.className = "head";
      head.innerHTML = `<span>Sual ${i + 1}</span>`;
      const tag = document.createElement("span");
      tag.className = isOk ? "tag-ok" : "tag-bad";
      tag.textContent = isOk ? "✓ Düz" : item.chosen === null ? "— Cavablandırılmayıb" : "✗ Səhv";
      head.appendChild(tag);
      el.appendChild(head);

      const q = document.createElement("div");
      q.className = "q";
      q.textContent = item.q;
      el.appendChild(q);
      if (item.img) {
        const im = document.createElement("img");
        im.className = "q-img";
        im.src = item.img;
        im.alt = "";
        el.appendChild(im);
      }

      item.opts.forEach((o, j) => {
        const d = document.createElement("div");
        d.className = "opt";
        let mark = "";
        if (o.correct) { d.classList.add("correct"); mark = j === item.chosen ? "✓ Sizin cavab" : "✓ Düzgün cavab"; }
        else if (j === item.chosen) { d.classList.add("wrong"); mark = "✗ Sizin cavab"; }
        d.textContent = `${LETTERS[j]}) ${o.t}`;
        if (mark) {
          const s = document.createElement("span");
          s.className = "mark";
          s.textContent = mark;
          d.appendChild(s);
        }
        el.appendChild(d);
      });
      box.appendChild(el);
    });
    if (!box.children.length) box.innerHTML = '<p class="muted">Bu bölmədə sual yoxdur.</p>';
  }

  document.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      renderReview(c.dataset.filter);
    })
  );

  $("retry-btn").addEventListener("click", () => startExam(state.bankKey));
  $("menu-btn").addEventListener("click", openMenu);

  // Səhifəni təsadüfən bağlamağa qarşı xəbərdarlıq
  window.addEventListener("beforeunload", (e) => {
    if (state && !state.finished && !$("screen-exam").classList.contains("hidden")) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // ===== Başlanğıc =====
  if (sessionStorage.getItem("auth") === "1") openMenu();
  else show("login");
})();
