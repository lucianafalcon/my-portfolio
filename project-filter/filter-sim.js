(() => {
  const E24 = [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];
  const E96 = [
    1.00, 1.02, 1.05, 1.07, 1.10, 1.13, 1.15, 1.18, 1.21, 1.24, 1.27, 1.30,
    1.33, 1.37, 1.40, 1.43, 1.47, 1.50, 1.54, 1.58, 1.62, 1.65, 1.69, 1.74,
    1.78, 1.82, 1.87, 1.91, 1.96, 2.00, 2.05, 2.10, 2.15, 2.21, 2.26, 2.32,
    2.37, 2.43, 2.49, 2.55, 2.61, 2.67, 2.74, 2.80, 2.87, 2.94, 3.01, 3.09,
    3.16, 3.24, 3.32, 3.40, 3.48, 3.57, 3.65, 3.74, 3.83, 3.92, 4.02, 4.12,
    4.22, 4.32, 4.42, 4.53, 4.64, 4.75, 4.87, 4.99, 5.11, 5.23, 5.36, 5.49,
    5.62, 5.76, 5.90, 6.04, 6.19, 6.34, 6.49, 6.65, 6.81, 6.98, 7.15, 7.32,
    7.50, 7.68, 7.87, 8.06, 8.25, 8.45, 8.66, 8.87, 9.09, 9.31, 9.53, 9.76
  ];

  function nearestSeries(val, series) {
    if (val <= 0 || !isFinite(val)) return val;
    const exp = Math.floor(Math.log10(val));
    const norm = val / Math.pow(10, exp);
    let best = series[0];
    let minDiff = Math.abs(norm - best);
    for (const s of [...series, 10.0]) {
      const d = Math.abs(norm - s);
      if (d < minDiff) { minDiff = d; best = s; }
    }
    return best * Math.pow(10, exp);
  }

  function fmtOhm(r) {
    if (r >= 1e6) return (r / 1e6).toFixed(2) + " MΩ";
    if (r >= 1e3) return (r / 1e3).toFixed(2) + " kΩ";
    return r.toFixed(1) + " Ω";
  }

  function fmtCap(c) {
    if (c >= 1e-6) return (c * 1e6).toFixed(1) + " µF";
    return (c * 1e9).toFixed(1) + " nF";
  }

  const ctrlF0 = document.getElementById("ctrl-f0");
  const ctrlQ = document.getElementById("ctrl-q");
  const ctrlFlp = document.getElementById("ctrl-flp");
  const ctrlC = document.getElementById("ctrl-c");
  const readoutDb = document.getElementById("readout-db");
  const readoutAlpha = document.getElementById("readout-alpha");
  const bomNotch = document.getElementById("bom-notch");
  const bomLp = document.getElementById("bom-lp");
  const toggleBtn = document.getElementById("toggle-filter-btn");
  const bodeCanvas = document.getElementById("bode-canvas");
  const ecgCanvas = document.getElementById("ecg-canvas");
  if (!ctrlF0 || !bodeCanvas || !ecgCanvas) return;

  let filterOn = true;

  function evalMagDb(f, f0, Q, fLP) {
    const w = 2 * Math.PI * f;
    const w0 = 2 * Math.PI * f0;
    const wLP = 2 * Math.PI * fLP;

    const nRe = w0 * w0 - w * w;
    const dRe = w0 * w0 - w * w;
    const dIm = (w0 / Q) * w;
    const notchMag = Math.abs(nRe) / Math.hypot(dRe, dIm);

    const lpMag = (1.4125 * wLP * wLP) / (wLP * wLP + w * w);
    const total = Math.max(notchMag * lpMag, 1e-4);
    return 20 * Math.log10(total);
  }

  function renderCards(el, items) {
    el.innerHTML = items.map(it =>
      `<div class="bom-item"><span class="bom-name">${it.name}</span><span class="bom-val">${it.val}</span><span class="bom-comm">${it.comm}</span></div>`
    ).join("");
  }

  function updateBOM(f0, Q, fLP, C) {
    const R = 1 / (2 * Math.PI * f0 * C);
    const R_half = R / 2;
    const C2 = 2 * C;

    const alpha = Math.max(0, Math.min(0.99, 1 - 1 / (4 * Q)));
    const Rb = 9000;
    const Rc = alpha > 0 ? Rb * (alpha / (1 - alpha)) : 0;

    const A = 1.40;
    const R_lp = (3 - A) / (2 * Math.PI * fLP * C);
    const R4 = R_lp * (A - 1);

    readoutAlpha.textContent = `Feedback α = ${alpha.toFixed(3)}`;

    renderCards(bomNotch, [
      { name: "C1, C2", val: fmtCap(C), comm: "E24: " + fmtCap(nearestSeries(C, E24)) },
      { name: "C3 = 2C", val: fmtCap(C2), comm: "E24: " + fmtCap(nearestSeries(C2, E24)) },
      { name: "R1, R2", val: fmtOhm(R), comm: "E96: " + fmtOhm(nearestSeries(R, E96)) },
      { name: "R3 = R/2", val: fmtOhm(R_half), comm: "E96: " + fmtOhm(nearestSeries(R_half, E96)) },
      { name: "R6 (Q feedback)", val: fmtOhm(Rb), comm: "Fixed ref" },
      { name: "R7 (Q feedback)", val: fmtOhm(Rc), comm: "E96: " + fmtOhm(nearestSeries(Rc, E96)) }
    ]);

    renderCards(bomLp, [
      { name: "C4, C5", val: fmtCap(C), comm: "E24: " + fmtCap(nearestSeries(C, E24)) },
      { name: "R4, R5, R8", val: fmtOhm(R_lp), comm: "E96: " + fmtOhm(nearestSeries(R_lp, E96)) },
      { name: "R9 (gain 1.40)", val: fmtOhm(R4), comm: "E96: " + fmtOhm(nearestSeries(R4, E96)) }
    ]);
  }

  function drawBode(f0, Q, fLP) {
    const ctx = bodeCanvas.getContext("2d");
    const W = bodeCanvas.width;
    const H = bodeCanvas.height;
    ctx.clearRect(0, 0, W, H);

    const styles = getComputedStyle(document.body);
    const textCol = styles.getPropertyValue("--text").trim() || "#1a1a1a";
    const mutedCol = styles.getPropertyValue("--muted").trim() || "#777";
    const borderCol = styles.getPropertyValue("--border").trim() || "#ddd";

    const padL = 44, padR = 14, padT = 14, padB = 26;
    const fMin = 5, fMax = 5000;
    const dbMin = -45, dbMax = 10;

    const xOf = f => padL + ((Math.log10(f) - Math.log10(fMin)) / (Math.log10(fMax) - Math.log10(fMin))) * (W - padL - padR);
    const yOf = db => padT + ((dbMax - Math.max(dbMin, Math.min(dbMax, db))) / (dbMax - dbMin)) * (H - padT - padB);

    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1;
    ctx.fillStyle = mutedCol;
    ctx.font = "11px DM Sans, sans-serif";

    [0, -10, -20, -30, -40].forEach(db => {
      const y = yOf(db);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(db + " dB", 4, y + 4);
    });

    [10, 50, 100, 500, 1000, 5000].forEach(f => {
      const x = xOf(f);
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, H - padB); ctx.stroke();
      ctx.fillText(f >= 1000 ? (f / 1000) + "k" : f + "Hz", x - 12, H - 8);
    });

    ctx.strokeStyle = textCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const f = fMin * Math.pow(fMax / fMin, i / 260);
      const db = evalMagDb(f, f0, Q, fLP);
      const x = xOf(f), y = yOf(db);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const noiseDb = filterOn ? evalMagDb(f0, f0, Q, fLP) : 0;
    ctx.fillStyle = "#c0392b";
    ctx.beginPath();
    ctx.arc(xOf(f0), yOf(noiseDb), 4.5, 0, Math.PI * 2);
    ctx.fill();

    readoutDb.textContent = `Notch gain: ${noiseDb.toFixed(1)} dB`;
  }

  function ecgShape(t) {
    const p = (t % 0.8) / 0.8;
    const g = (c, w, a) => a * Math.exp(-Math.pow((p - c) / w, 2));
    return g(0.18, 0.035, 0.18) + g(0.32, 0.012, -0.15) + g(0.35, 0.014, 1.0) + g(0.38, 0.012, -0.25) + g(0.56, 0.055, 0.30);
  }

  function drawECG(f0, Q, fLP) {
    const ctx = ecgCanvas.getContext("2d");
    const W = ecgCanvas.width;
    const H = ecgCanvas.height;
    ctx.clearRect(0, 0, W, H);

    const styles = getComputedStyle(document.body);
    const textCol = styles.getPropertyValue("--text").trim() || "#1a1a1a";
    const mutedCol = styles.getPropertyValue("--muted").trim() || "#aaa";

    const midY = H * 0.62;
    const scaleY = H * 0.42;
    const T = 1.6;
    const N = 420;
    const noiseGainLin = filterOn ? Math.pow(10, evalMagDb(f0, f0, Q, fLP) / 20) : 1.0;

    ctx.strokeStyle = mutedCol;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * T;
      const yVal = ecgShape(t) + 0.35 * Math.sin(2 * Math.PI * f0 * t);
      const x = (i / N) * W;
      const y = midY - yVal * scaleY;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = textCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * T;
      const yVal = ecgShape(t) + 0.35 * noiseGainLin * Math.sin(2 * Math.PI * f0 * t);
      const x = (i / N) * W;
      const y = midY - yVal * scaleY;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function render() {
    const f0 = Math.max(10, Math.min(500, parseFloat(ctrlF0.value) || 79.58));
    const Q = Math.max(0.5, Math.min(15, parseFloat(ctrlQ.value) || 2.70));
    const fLP = Math.max(100, Math.min(5000, parseFloat(ctrlFlp.value) || 955));
    const C = parseFloat(ctrlC.value);

    updateBOM(f0, Q, fLP, C);
    drawBode(f0, Q, fLP);
    drawECG(f0, Q, fLP);
  }

  document.querySelectorAll("[data-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-preset]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const p = btn.dataset.preset;
      if (p === "orig") { ctrlF0.value = 79.58; ctrlQ.value = 2.70; ctrlFlp.value = 955; ctrlC.value = "10e-9"; }
      if (p === "ar50") { ctrlF0.value = 50.0; ctrlQ.value = 2.70; ctrlFlp.value = 955; ctrlC.value = "10e-9"; }
      if (p === "us60") { ctrlF0.value = 60.0; ctrlQ.value = 2.70; ctrlFlp.value = 955; ctrlC.value = "10e-9"; }
      render();
    });
  });

  toggleBtn.addEventListener("click", () => {
    filterOn = !filterOn;
    toggleBtn.textContent = filterOn ? "Filter: ON" : "Filter: OFF";
    render();
  });

  [ctrlF0, ctrlQ, ctrlFlp, ctrlC].forEach(el => el.addEventListener("input", render));
  render();
})();