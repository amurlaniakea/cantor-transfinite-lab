/* SPDX-License-Identifier: AGPL-3.0-or-later */
const I18N = {
  es: {
    tabs: ["1. Hotel Hilbert (ℵ₀)", "2. Diagonal (c)", "3. Conjunto Cantor", "4. Frontera Ω"],
    epiT: "Honestidad Epistemológica (Guía de Aula)",
    epiB: "Modela biyecciones algorítmicas finitas, diagonales truncadas e iteraciones n≤10 en memoria finita. NO almacena cadenas infinitas; Ω representa una clase propia no formalizable como conjunto en ZFC.",
    h1: "Desplazamiento de habitaciones (ℵ₀): N ↔ Z ↔ Q (zigzag de Cantor)",
    dBtn: "Construir diagonal inversa", dRes: "Número fuera de la lista:",
    cStat: "Longitud (2/3)^n → 0 (medida Lebesgue 0) vs. Cardinalidad 2^ℵ₀ = c",
    oBtn: "Encerrar todos los conjuntos en V", oErr: "CONTRADICCIÓN ZFC: |P(V)| > |V|. V no es un conjunto; frontera Ω."
  },
  fr: {
    tabs: ["1. Hôtel Hilbert (ℵ₀)", "2. Diagonale (c)", "3. Ensemble Cantor", "4. Frontière Ω"],
    epiT: "Honnêteté Épistémologique (Guide de Classe)",
    epiB: "Modélise des bijections finies, diagonales tronquées et itérations n≤10 en mémoire finie. NE stocke pas de suites infinies ; Ω est une classe propre hors ZFC.",
    h1: "Décalage des chambres (ℵ₀) : N ↔ Z ↔ Q (zigzag de Cantor)",
    dBtn: "Construire diagonale inverse", dRes: "Nombre hors liste :",
    cStat: "Longueur (2/3)^n → 0 (mesure 0) vs. Cardinalité 2^ℵ₀ = c",
    oBtn: "Enfermer tous les ensembles dans V", oErr: "CONTRADICTION ZFC : |P(V)| > |V|. V n'est pas un ensemble ; frontière Ω."
  },
  en: {
    tabs: ["1. Hilbert Hotel (ℵ₀)", "2. Diagonal (c)", "3. Cantor Set", "4. Frontier Ω"],
    epiT: "Epistemological Honesty (Classroom Guide)",
    epiB: "Models finite algorithmic bijections, truncated diagonals, and n≤10 iterations in finite memory. Does NOT store infinite strings; Ω is a proper class in ZFC.",
    h1: "Room shift (ℵ₀): N ↔ Z ↔ Q (Cantor zigzag)",
    dBtn: "Build inverse diagonal", dRes: "Number outside list:",
    cStat: "Length (2/3)^n → 0 (Lebesgue measure 0) vs. Cardinality 2^ℵ₀ = c",
    oBtn: "Enclose all sets in V", oErr: "ZFC CONTRADICTION: |P(V)| > |V|. V cannot be a set; frontier Ω."
  }
};
let lang = "es", tab = 0, rooms = 5, mode = "n+1", iter = 4, zoom = 1;
let matrix = ["10110", "01011", "11001", "00110", "10011"];
const invDiag = () => matrix.map((r, i) => (r[i] === "1" ? "0" : "1")).join("");

function drawCantor(cv, n, z) {
  const ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, cv.width, cv.height);
  const seg = (x, w, d, y) => {
    ctx.fillStyle = "#00f3ff";
    ctx.fillRect(x, y, Math.max(w, 1), 10);
    if (d < n) { seg(x, w / 3, d + 1, y + 16); seg(x + (2 * w) / 3, w / 3, d + 1, y + 16); }
  };
  seg(10, (cv.width - 20) * z, 0, 8);
}
const zigzagGrid=(n=4)=>Array.from({length:n*n},(_,k)=>{const r=Math.floor(k/n)+1,c=(k%n)+1;return `<div class="q-cell">#${k+1} ${r}/${c}</div>`;}).join("");
function render() {
  const t = I18N[lang], st = document.getElementById("stage");
  document.documentElement.lang = lang;
  document.getElementById("epiTitle").textContent = t.epiT;
  document.getElementById("epiBody").textContent = t.epiB;
  document.getElementById("tabs").innerHTML = t.tabs.map((x, i) =>
    `<button class="${i === tab ? "active" : ""}" data-t="${i}">${x}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { tab = +b.dataset.t; render(); });
  if (tab === 0) {
    const map = Array.from({ length: rooms }, (_, i) => `${i + 1}→${mode === "n+1" ? i + 2 : (i + 1) * 2}`).join(" | ");
    st.innerHTML = `<p>${t.h1}</p><button id="b1">+1 (n+1)</button> <button id="b2">Bus ∞ (2n)</button><p>${map}</p><p>Z: 0, 1, -1, 2, -2… | Q: 1/1, 1/2, 2/1, 3/1, 2/2, 1/3…</p><div class="q-grid">${zigzagGrid(4)}</div>`;
    document.getElementById("b1").onclick = () => { mode = "n+1"; rooms++; render(); };
    document.getElementById("b2").onclick = () => { mode = "2n"; rooms = Math.min(rooms + 2, 12); render(); };
  }
  if (tab === 1) {
    const rowsHtml = matrix.map((r, i) => `<div>r${i + 1}: 0.<input data-r="${i}" maxlength="5" value="${r}" style="width:80px"/> → ${r.split("").map((c, j) => i === j ? `<span class="diag">${c}</span>` : c).join("")}</div>`).join("");
    st.innerHTML = `${rowsHtml}<p><button id="rnd">🎲</button> <strong>${t.dRes} 0.${invDiag()}</strong></p>`;
    st.querySelectorAll("input").forEach(inp => inp.onchange = e => { matrix[+e.target.dataset.r] = e.target.value.replace(/[^01]/g, "0").padEnd(5, "0"); render(); });
    document.getElementById("rnd").onclick = () => { matrix = matrix.map(() => Array.from({ length: 5 }, () => Math.random() > 0.5 ? "1" : "0").join("")); render(); };
  }
  if (tab === 2) {
    st.innerHTML = `<p>${t.cStat}</p><label>n=${iter} <input id="it" type="range" min="0" max="10" value="${iter}"/></label> <label>Zoom ${zoom}x <input id="zm" type="range" min="1" max="8" value="${zoom}"/></label><p>L=(2/3)^${iter}=${Math.pow(2 / 3, iter).toFixed(5)} | Seg=2^${iter}=${2 ** iter}</p><canvas id="cv" width="880" height="190"></canvas>`;
    drawCantor(document.getElementById("cv"), iter, zoom);
    document.getElementById("it").oninput = e => { iter = +e.target.value; render(); };
    document.getElementById("zm").oninput = e => { zoom = +e.target.value; render(); };
  }
  if (tab === 3) {
    st.innerHTML = `<p>ℵ₀ &lt; 2^ℵ₀ &lt; 2^(2^ℵ₀) &lt; … ⟹ <strong>Ω</strong></p><button id="vBtn">${t.oBtn}</button><p id="vOut" class="danger"></p>`;
    document.getElementById("vBtn").onclick = () => { document.getElementById("vOut").textContent = t.oErr; };
  }
}
document.getElementById("langSelect").onchange = e => { lang = e.target.value; render(); };
document.getElementById("themeToggle").onclick = () => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark"; };
render();
