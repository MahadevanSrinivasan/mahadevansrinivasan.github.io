(() => {
  const D = window.CHESS_DATA;
  const PATH_ORDER = ["path1", "path2", "path3", "path4", "path5"];
  const PIECE_PATHS = {
    P: `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/>`,
    R: `<path d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5l-3 3v12l3 3v2H11v-2l3-3V17l-3-3z"/>`,
    N: `<path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>`,
    B: `<path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2zm6-4c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke-width="1.4"/>`,
    Q: `<circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>`,
    K: `<path d="M22.5 11.63V6M20 8h5" fill="none" stroke-width="1.8"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/>`
  };

  const $ = (id) => document.getElementById(id);
  const state = { lineId: "root", ply: 0, selectedSq: null, explored: new Set(), timer: null, mode: "idle", tourIdx: 0, slideIdx: 0 };
  const sqToRC = (sq) => ({ col: sq.charCodeAt(0) - 97, row: 8 - parseInt(sq[1], 10) });
  const rcToSq = (r, c) => String.fromCharCode(97 + c) + (8 - r);
  const sqCenter = (sq) => { const { col, row } = sqToRC(sq); return { x: col * 100 + 50, y: row * 100 + 50 }; };

  const pieceSvg = (color, type) =>
    `<svg viewBox="0 0 45 45" fill="${color === "w" ? "#F8FAFC" : "#181C24"}" stroke="${color === "w" ? "#1E293B" : "#E2E8F0"}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${PIECE_PATHS[type]}</svg>`;

  function getLineSteps(lineId) {
    if (lineId === "root") return [D.rootStep];
    if (D.branches[lineId]) return [D.rootStep, ...D.branches[lineId].steps];
    const p = D.paths[lineId];
    return [D.rootStep, ...D.branches[p.parent].steps, ...p.steps];
  }

  function computeBoardAt(steps, ply) {
    let pieces = [];
    D.initialFen.split("/").forEach((rStr, r) => {
      let c = 0;
      for (const ch of rStr) {
        if (/\d/.test(ch)) { c += parseInt(ch, 10); continue; }
        const sq = rcToSq(r, c++);
        pieces.push({ uid: `${ch}-${sq}`, color: ch === ch.toUpperCase() ? "w" : "b", type: ch.toUpperCase(), sq });
      }
    });
    for (let i = 1; i <= ply; i++) {
      const m = steps[i];
      pieces = pieces.filter((p) => p.sq !== m.to).map((p) => (p.sq === m.from ? { ...p, sq: m.to } : p));
    }
    return pieces;
  }

  function setFeedback(msg, isWarn = false) {
    $("feedback-bar").textContent = msg;
    $("feedback-bar").classList.toggle("warn", isWarn);
  }

  function stopTimers() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    state.mode = "idle";
    $("btn-tour").textContent = "▶ Auto-Tour All 5 Paths";
    $("btn-tour").classList.remove("playing");
  }

  function buildSquares() {
    const layer = $("squares-layer");
    layer.innerHTML = "";
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = rcToSq(r, c);
        const div = document.createElement("div");
        div.className = `square ${(r + c) % 2 === 0 ? "light" : "dark"}`;
        div.dataset.sq = sq;
        if (c === 0) div.innerHTML += `<span class="coord-rank">${8 - r}</span>`;
        if (r === 7) div.innerHTML += `<span class="coord-file">${sq[0]}</span>`;
        div.addEventListener("click", () => onSquareClick(sq));
        layer.appendChild(div);
      }
    }
  }

  function renderPieces(pieces) {
    const layer = $("pieces-layer");
    const active = new Set(pieces.map((p) => p.uid));
    Array.from(layer.children).forEach((n) => { if (!active.has(n.dataset.uid)) n.remove(); });
    pieces.forEach((p) => {
      const { col, row } = sqToRC(p.sq);
      let node = layer.querySelector(`[data-uid="${p.uid}"]`);
      if (!node) {
        node = document.createElement("div");
        node.className = "piece";
        node.dataset.uid = p.uid;
        node.innerHTML = pieceSvg(p.color, p.type);
        layer.appendChild(node);
      }
      node.style.transform = `translate(${col * 100}%, ${row * 100}%)`;
    });
  }

  function renderOverlays(step) {
    const svg = $("overlay-svg"), badges = $("badges-layer");
    svg.innerHTML = `<defs><filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><marker id="arr-gold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#D4AF37"/></marker></defs>`;
    badges.innerHTML = "";
    if (state.ply === 0 && step.brilliantSq) {
      const { col, row } = sqToRC(step.brilliantSq);
      badges.innerHTML += `<div class="badge-marker badge-brilliant" style="left:${col * 12.5 + 10.2}%;top:${row * 12.5 + 2.4}%">!!</div>`;
    }
    (step.overlays || []).forEach((ov) => {
      if (ov.type === "beam" || ov.type === "arrow") {
        const a = sqCenter(ov.from), b = sqCenter(ov.to), col = ov.color === "crimson" ? "#EF4444" : "#D4AF37";
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        const x2 = ov.type === "arrow" ? b.x - ((b.x - a.x) / len) * 20 : b.x;
        const y2 = ov.type === "arrow" ? b.y - ((b.y - a.y) / len) * 20 : b.y;
        svg.innerHTML += `<line x1="${a.x}" y1="${a.y}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="10" stroke-linecap="round" opacity="0.86" filter="url(#glow)" ${ov.dashed ? 'stroke-dasharray="16 10"' : ""} ${ov.type === "arrow" ? 'marker-end="url(#arr-gold)"' : ""}/>`;
      } else if (ov.type === "reticle") {
        const c = sqCenter(ov.sq);
        svg.innerHTML += `<g stroke="#EF4444" stroke-width="3.5" fill="none" filter="url(#glow)"><circle cx="${c.x}" cy="${c.y}" r="36"/><circle cx="${c.x}" cy="${c.y}" r="18"/><line x1="${c.x - 44}" y1="${c.y}" x2="${c.x + 44}" y2="${c.y}"/><line x1="${c.x}" y1="${c.y - 44}" x2="${c.x}" y2="${c.y + 44}"/></g>`;
      } else if (ov.type === "badge") {
        const { col, row } = sqToRC(ov.sq);
        badges.innerHTML += `<div class="badge-marker badge-blocked" style="left:${col * 12.5 + 6.25}%;top:${row * 12.5 + 1.8}%">${ov.text}</div>`;
      } else if (ov.type === "ghostQueen") {
        const { col, row } = sqToRC(ov.sq);
        badges.innerHTML += `<div class="badge-marker badge-ghost" style="left:${col * 12.5 + 8.5}%;top:${row * 12.5 + 8.5}%">${pieceSvg("b", "Q")}</div>`;
      }
    });
  }

  function render() {
    const steps = getLineSteps(state.lineId), step = steps[state.ply], pieces = computeBoardAt(steps, state.ply);
    if (step.isTerminal && D.paths[state.lineId]) state.explored.add(state.lineId);
    renderPieces(pieces);
    renderOverlays(step);

    const legal = step.legalMoves || [];
    const targets = new Set((state.selectedSq ? legal.filter((m) => m.from === state.selectedSq) : legal).map((m) => m.to));
    const occupied = new Set(pieces.map((p) => p.sq));

    Array.from($("squares-layer").children).forEach((sqEl) => {
      const sq = sqEl.dataset.sq;
      sqEl.classList.toggle("last-move", sq === step.from || sq === step.to);
      sqEl.classList.toggle("selected", sq === state.selectedSq);
      sqEl.classList.toggle("in-check", sq === step.checkSq);
      sqEl.querySelector(".legal-dot, .legal-capture")?.remove();
      if (targets.has(sq)) {
        const dot = document.createElement("span");
        dot.className = occupied.has(sq) ? "legal-capture" : "legal-dot";
        sqEl.appendChild(dot);
      }
    });

    $("eval-fill").style.height = `${100 - step.evalPct}%`;
    $("eval-label").textContent = step.evalText;
    $("commentary-text").textContent = step.commentary;
    $("turn-pill").textContent = legal.length ? "White to choose" : step.isTerminal ? "Line resolved" : "Forced sequence";

    $("move-strip").innerHTML = steps.map((s, idx) => `<button class="move-chip ${idx === state.ply ? "active" : ""}" data-ply="${idx}">${s.san}</button>`).join("");
    $("move-strip").querySelectorAll(".move-chip").forEach((b) =>
      b.addEventListener("click", () => { stopTimers(); state.ply = parseInt(b.dataset.ply, 10); state.selectedSq = null; render(); })
    );

    const curPath = D.paths[state.lineId];
    $("hdr-optA").classList.toggle("active", state.lineId === "optA" || curPath?.parent === "optA");
    $("hdr-optB").classList.toggle("active", state.lineId === "optB" || curPath?.parent === "optB");
    PATH_ORDER.forEach((pid) => {
      $(`card-${pid}`).classList.toggle("active", state.lineId === pid);
      $(`card-${pid}`).classList.toggle("explored", state.explored.has(pid));
    });
    $("tracker-pill").textContent = `Paths Tested: ${state.explored.size} / 5 • Survivors: 0`;
    $("btn-prev").disabled = state.ply === 0;
    $("btn-next").disabled = state.ply >= steps.length - 1 && !legal.length;
  }

  function playBranchMove(move) {
    stopTimers();
    state.selectedSq = null; state.lineId = move.nextId; state.ply += 1;
    setFeedback(`Played ${move.san} — Black's forced response follows...`);
    render();
    const steps = getLineSteps(state.lineId);
    const tick = () => {
      if (state.ply >= steps.length - 1) { state.timer = null; return; }
      state.ply += 1; render();
      state.timer = state.ply < steps.length - 1 ? setTimeout(tick, 540) : null;
    };
    if (state.ply < steps.length - 1) state.timer = setTimeout(tick, 460);
  }

  function onSquareClick(sq) {
    const legal = getLineSteps(state.lineId)[state.ply].legalMoves || [];
    if (!legal.length) return setFeedback("Line resolved — click Reset (R), Prev (←), or choose a Path (1–5).", true);
    if (state.selectedSq) {
      const hit = legal.find((m) => m.from === state.selectedSq && m.to === sq);
      if (hit) return playBranchMove(hit);
      if (state.selectedSq === sq) { state.selectedSq = null; return render(); }
    }
    const direct = legal.filter((m) => m.to === sq);
    if (direct.length === 1) return playBranchMove(direct[0]);
    if (legal.some((m) => m.from === sq)) {
      state.selectedSq = sq; setFeedback("Select a highlighted green target square to test White's defense."); return render();
    }
    if (state.ply === 0) {
      if (sq === "g2") return setFeedback("Qg2 cannot capture e2 — your own Bishop on f2 blocks the 2nd rank!", true);
      if (sq === "c1") return setFeedback("Kc1 is illegal — Black's Bishop on f4 slices the f4–c1 diagonal!", true);
      if (["b2", "d2", "d1"].includes(sq)) return setFeedback("Illegal — Black's Queen on e2 controls that square!", true);
      return setFeedback("Illegal move — White is in check from 33...Qe2+!! Only 34. Kb1 or 34. Bxe2 are legal.", true);
    }
    if (sq === "c1") return setFeedback("Kc1 is illegal — Black's Bishop on f4 slices the f4–c1 diagonal!", true);
    if (state.lineId === "optA" || D.paths[state.lineId]?.parent === "optA") {
      return setFeedback(sq === "c2" ? "Illegal — Black's Queen on d3 controls c2!" : "In check from 34...Qxd3+ — only 35. Ka1 or 35. Kb2 are legal.", true);
    }
    setFeedback(["b2", "d2"].includes(sq) ? "Illegal — Black's Rook on e2 controls the 2nd rank!" : "In check from 34...Rxe2+ — only 35. Kd3, 35. Kd1, or 35. Kb1 are legal.", true);
  }

  function startPath(pid, onComplete = null) {
    stopTimers();
    state.lineId = pid; state.ply = 0; state.selectedSq = null;
    setFeedback(`Playing Path ${D.paths[pid].num}: ${D.paths[pid].title} (${D.paths[pid].badge})`);
    render();
    const steps = getLineSteps(pid);
    const advance = () => {
      if (state.ply < steps.length - 1) { state.ply += 1; render(); state.timer = setTimeout(advance, 560); }
      else { state.timer = null; if (onComplete) onComplete(); }
    };
    state.timer = setTimeout(advance, 260);
  }

  function startTour() {
    if (state.mode === "tour") return stopTimers();
    state.tourIdx = 0;
    const runNext = () => {
      if (state.tourIdx >= PATH_ORDER.length) { stopTimers(); return setFeedback("Auto-Tour complete: 0 surviving defenses out of 5."); }
      startPath(PATH_ORDER[state.tourIdx++], () => { if (state.mode === "tour") state.timer = setTimeout(runNext, 1350); });
      state.mode = "tour";
      $("btn-tour").textContent = "■ Pause Auto-Tour";
      $("btn-tour").classList.add("playing");
    };
    runNext();
  }

  function resetToRoot() {
    stopTimers();
    state.lineId = "root"; state.ply = 0; state.selectedSq = null;
    setFeedback("Click c2 (King) or d3 (Bishop) — or a Path card — to test White's defenses.");
    render();
  }

  function renderSlides() {
    const s = D.slides[state.slideIdx];
    $("slide-img").src = s.src; $("slide-title").textContent = s.title; $("slide-caption").textContent = s.caption;
    $("slide-thumbs").innerHTML = D.slides.map((sl, i) => `<button class="thumb-btn ${i === state.slideIdx ? "active" : ""}" data-idx="${i}"><img src="${sl.src}" alt="${sl.title}"/></button>`).join("");
    $("slide-thumbs").querySelectorAll(".thumb-btn").forEach((b) =>
      b.addEventListener("click", () => { state.slideIdx = parseInt(b.dataset.idx, 10); renderSlides(); })
    );
  }

  buildSquares(); resetToRoot(); renderSlides();
  $("btn-reset").addEventListener("click", resetToRoot);
  $("btn-prev").addEventListener("click", () => { stopTimers(); if (state.ply > 0) { state.ply -= 1; state.selectedSq = null; render(); } });
  $("btn-next").addEventListener("click", () => {
    stopTimers();
    const steps = getLineSteps(state.lineId);
    if (state.ply < steps.length - 1) { state.ply += 1; state.selectedSq = null; render(); }
    else startPath(state.lineId === "optB" ? "path3" : "path1");
  });
  $("btn-tour").addEventListener("click", startTour);
  PATH_ORDER.forEach((pid) => $(`card-${pid}`).addEventListener("click", () => startPath(pid)));

  [$("tab-board"), $("tab-slides")].forEach((btn) => btn.addEventListener("click", () => {
    const isBoard = btn.dataset.tab === "board";
    $("tab-board").classList.toggle("active", isBoard); $("tab-slides").classList.toggle("active", !isBoard);
    $("view-board").classList.toggle("hidden", !isBoard); $("view-slides").classList.toggle("hidden", isBoard);
  }));
  $("slide-prev").addEventListener("click", () => { state.slideIdx = (state.slideIdx + 2) % 3; renderSlides(); });
  $("slide-next").addEventListener("click", () => { state.slideIdx = (state.slideIdx + 1) % 3; renderSlides(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") $("btn-prev").click();
    else if (e.key === "ArrowRight") $("btn-next").click();
    else if (e.key === " ") { e.preventDefault(); startTour(); }
    else if (e.key.toLowerCase() === "r") resetToRoot();
    else if (/^[1-5]$/.test(e.key)) startPath(`path${e.key}`);
  });
})();
