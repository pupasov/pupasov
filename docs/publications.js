// =====================================================================
//  PUBLICATIONS — edit this list to add a new paper.
//  topic: susy | inverse | spin | vortex | networks | other
//  arxiv: arXiv ID (optional);  doi: DOI (optional);  selected: true = show on home page
// =====================================================================
const TOPICS = {
  susy:     "SUSY QM & exact propagators",
  inverse:  "Inverse scattering",
  spin:     "Relativistic spin",
  vortex:   "Vortex electrons & radiation",
  networks: "Quantum walks & networks",
  other:    "Other"
};

const TOPICS_PT = {
  susy:     "SUSY QM e propagadores exatos",
  inverse:  "Espalhamento inverso",
  spin:     "Spin relativístico",
  vortex:   "Elétrons de vórtice e radiação",
  networks: "Passeios quânticos e redes",
  other:    "Outros"
};

const PUBLICATIONS = [
  // ---- 2026 ----
  { year: 2026, topic: "other", selected: true,
    title: "A benchmark of expert-level academic questions to assess AI capabilities",
    authors: "Center for AI Safety, Scale AI & Humanity's Last Exam contributors (incl. A.M. Pupasov-Maksimov)",
    venue: "Nature 649 (8099), 1139–1146", note: "contributor" },
  { year: 2026, topic: "other", arxiv: "2610.23645",
    title: "Partially isophase electro-magnetic configurations",
    authors: "A.M. Pupasov-Maksimov", venue: "arXiv preprint" },

  // ---- 2025 ----
  { year: 2025, topic: "susy", arxiv: "2512.16695", selected: true,
    title: "Propagators of singular anharmonic oscillators with quasi-equidistant spectra",
    authors: "A.M. Pupasov-Maksimov, M.S. Oliveira", venue: "arXiv preprint" },
  { year: 2025, topic: "other", arxiv: "2501.14249",
    title: "Humanity's Last Exam",
    authors: "L. Phan, A. Gatti, Z. Han, N. Li, et al. (incl. A.M. Pupasov-Maksimov)",
    venue: "arXiv preprint", note: "contributor" },

  // ---- 2022 ----
  { year: 2022, topic: "vortex", selected: true,
    title: "Passage of a vortex electron over an inclined grating",
    authors: "A. Pupasov-Maksimov, D. Karlovets", venue: "Physical Review A 105 (4), 042206" },
  { year: 2022, topic: "vortex",
    title: "Reply to “Comment on ‘Nonlinear quantum effects in electromagnetic radiation of a vortex electron’”",
    authors: "D.V. Karlovets, A.M. Pupasov-Maksimov", venue: "Physical Review A 105, 036203" },
  { year: 2022, topic: "networks",
    title: "Two-parameter landscape of transport efficiency in mesoscopic networks: transitions from the Braess to normal regimes without a congestion relaxation",
    authors: "A.D. Lobanov, A.D. Lobanova, A.M. Pupasov-Maksimov",
    venue: "Journal of Physics: Condensed Matter 34 (32), 325602" },
  { year: 2022, topic: "other", arxiv: "2206.07485",
    title: "One-dimensional relativistic particle as a movable cellular automaton",
    authors: "A. Pupasov-Maksimov", venue: "arXiv preprint" },

  // ---- 2021 ----
  { year: 2021, topic: "vortex", selected: true,
    title: "Nonlinear quantum effects in electromagnetic radiation of a vortex electron",
    authors: "D.V. Karlovets, A.M. Pupasov-Maksimov", venue: "Physical Review A 103 (1), 012214" },
  { year: 2021, topic: "vortex",
    title: "Smith–Purcell radiation of a vortex electron",
    authors: "A. Pupasov-Maksimov, D. Karlovets", venue: "New Journal of Physics 23 (4), 043011" },
  { year: 2021, topic: "networks", arxiv: "2112.13947",
    title: "Controversy of quantum congestion in two-particle quantum walks",
    authors: "A.D. Lobanova, A.D. Lobanov, A.M. Pupasov-Maksimov", venue: "arXiv preprint" },

  // ---- 2019 ----
  { year: 2019, topic: "susy",
    title: "Coupling and decoupling of matrix Schrödinger–Hill operators by isospectral flows",
    authors: "A.M. Pupasov-Maksimov", venue: "Modern Geometry and its Applications 2019, Kazan University Press (proceedings)" },

  // ---- 2016 ----
  { year: 2016, topic: "spin", selected: true,
    title: "Relativistic corrections to the algebra of position variables and spin-orbital interaction",
    authors: "A.A. Deriglazov, A.M. Pupasov-Maksimov", venue: "Physics Letters B 761, 207–212" },
  { year: 2016, topic: "susy",
    title: "Analytical simulations of double-well, triple-well and multi-well dynamics via rationally extended harmonic oscillator",
    authors: "A.M. Pupasov-Maksimov", venue: "Journal of Physics: Conference Series 670 (1), 012042" },

  // ---- 2015 ----
  { year: 2015, topic: "susy", arxiv: "1502.01778",
    title: "Propagators of isochronous an-harmonic oscillators and Mehler formula for the exceptional Hermite polynomials",
    authors: "A.M. Pupasov-Maksimov", venue: "Annals of Physics 363, 122–135" },

  // ---- 2014 ----
  { year: 2014, topic: "spin", selected: true,
    title: "Lagrangian for Frenkel electron and position's non-commutativity due to spin",
    authors: "A.A. Deriglazov, A.M. Pupasov-Maksimov", venue: "The European Physical Journal C 74 (10), 3101" },
  { year: 2014, topic: "spin",
    title: "Frenkel electron on an arbitrary electromagnetic background and magnetic Zitterbewegung",
    authors: "A.A. Deriglazov, A.M. Pupasov-Maksimov", venue: "Nuclear Physics B 885, 1–24" },
  { year: 2014, topic: "spin",
    title: "Frenkel electron and a spinning body in a curved background",
    authors: "W.G. Ramírez, A.A. Deriglazov, A.M. Pupasov-Maksimov", venue: "Journal of High Energy Physics 2014 (3), 109" },
  { year: 2014, topic: "spin",
    title: "Geometric constructions underlying relativistic description of spin on the base of non-Grassmann vector-like variable",
    authors: "A.A. Deriglazov, A.M. Pupasov-Maksimov", venue: "SIGMA 10, 012" },
  { year: 2014, topic: "inverse", arxiv: "1401.0439", selected: true,
    title: "Single- and coupled-channel radial inverse scattering with supersymmetric transformations",
    authors: "D. Baye, J.-M. Sparenberg, A.M. Pupasov-Maksimov, B.F. Samsonov",
    venue: "Journal of Physics A: Mathematical and Theoretical 47 (24), 243001", note: "topical review" },
  { year: 2014, topic: "spin",
    title: "Classical and quantum relativistic electron",
    authors: "A.A. Deriglazov, A.M. Pupasov-Maksimov, W.G. Ramírez", venue: "Advances in Quantum Systems Research, 61–118 (book chapter)" },

  // ---- 2013 ----
  { year: 2013, topic: "inverse",
    title: "Multichannel generalization of eigenphase-preserving supersymmetric transformations",
    authors: "A.M. Pupasov-Maksimov", venue: "Journal of Physics A: Mathematical and Theoretical 46 (19), 195201" },

  // ---- 2011 ----
  { year: 2011, topic: "inverse", selected: true,
    title: "Reconstructing the nucleon-nucleon potential by a new coupled-channel inversion method",
    authors: "A. Pupasov, B.F. Samsonov, J.-M. Sparenberg, D. Baye", venue: "Physical Review Letters 106 (15), 152301" },
  { year: 2011, topic: "inverse",
    title: "Singular matrix Darboux transformations in the inverse-scattering method",
    authors: "A.A. Pecheritsin, A.M. Pupasov, B.F. Samsonov", venue: "Journal of Physics A: Mathematical and Theoretical 44 (20), 205305" },

  // ---- 2010 ----
  { year: 2010, topic: "inverse",
    title: "Eigenphase preserving two-channel SUSY transformations",
    authors: "A.M. Pupasov, B.F. Samsonov, J.-M. Sparenberg, D. Baye", venue: "Journal of Physics A: Mathematical and Theoretical 43 (15), 155201" },

  // ---- 2009 ----
  { year: 2009, topic: "inverse",
    title: "Coupling between scattering channels with SUSY transformations for equal thresholds",
    authors: "A.M. Pupasov, B.F. Samsonov, J.-M. Sparenberg, D. Baye", venue: "Journal of Physics A: Mathematical and Theoretical 42 (19), 195303" },


  // ---- 2008 ----
  { year: 2008, topic: "inverse",
    title: "Spectral properties of non-conservative multichannel SUSY partners of the zero potential",
    authors: "A.M. Pupasov, B.F. Samsonov, J.-M. Sparenberg", venue: "Journal of Physics A: Mathematical and Theoretical 41, 175209" },
  { year: 2008, topic: "inverse",
    title: "Exactly solvable coupled-channel potential models of atom-atom magnetic Feshbach resonances from supersymmetric quantum mechanics",
    authors: "A.M. Pupasov, B.F. Samsonov, J.-M. Sparenberg", venue: "Physical Review A 77 (1), 012724" },
  { year: 2008, topic: "inverse",
    title: "Exactly-solvable coupled-channel models from supersymmetric quantum mechanics",
    authors: "J.-M. Sparenberg, A.M. Pupasov, B.F. Samsonov, D. Baye", venue: "Modern Physics Letters B 22 (23), 2277–2286" },

  // ---- 2007 ----
  { year: 2007, topic: "susy",
    title: "Exact propagators for SUSY partners",
    authors: "A.M. Pupasov, B.F. Samsonov, U. Günther", venue: "Journal of Physics A: Mathematical and Theoretical 40 (34), 10557–10587" },

  // ---- 2006 ----
  { year: 2006, topic: "susy",
    title: "Exact propagators for complex SUSY partners of real potentials",
    authors: "B.F. Samsonov, A.M. Pupasov", venue: "Physics Letters A 356 (3), 210–214" },

  // ---- 2005 ----
  { year: 2005, topic: "susy",
    title: "SUSY transformation of the Green function and a trace formula",
    authors: "B.F. Samsonov, C.V. Sukumar, A.M. Pupasov", venue: "Journal of Physics A: Mathematical and General 38 (34), 7557–7565" },
  { year: 2005, topic: "susy",
    title: "Exact propagators for soliton potentials",
    authors: "A.M. Pupasov, B.F. Samsonov", venue: "SIGMA 1, 020" },
  { year: 2005, topic: "susy",
    title: "Darboux transformation of the Green's function of a regular Sturm–Liouville problem",
    authors: "B.F. Samsonov, A.M. Pupasov", venue: "Russian Physics Journal 48 (10), 1020–1028" },
];

// ---------------------------------------------------------------------
//  Rendering (no need to edit below)
// ---------------------------------------------------------------------
function esc(s) { return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

function pubHTML(p) {
  const authors = esc(p.authors).replace(/(A\.\s?M\.\s?|A\.\s)?Pupasov(-Maksimov)?/g, m => `<b>${m}</b>`);
  const links = [];
  if (p.doi)   links.push(`<a href="https://doi.org/${p.doi}">DOI</a>`);
  if (p.arxiv) links.push(`<a href="https://arxiv.org/abs/${p.arxiv}">arXiv</a>`);
  if (p.pdf)   links.push(`<a href="${p.pdf}">PDF</a>`);
  return `<div class="pub" data-topic="${p.topic}">
    <div class="title">${esc(p.title)}</div>
    <div class="authors">${authors}</div>
    <div class="venue">${esc(p.venue)}, ${p.year}${p.note ? `<span class="badge">${esc(p.note)}</span>` : ""}</div>
    ${links.length ? `<div class="plinks">${links.join("")}</div>` : ""}
  </div>`;
}

function renderSelected(el) {
  el.innerHTML = PUBLICATIONS.filter(p => p.selected).slice(0, 8).map(pubHTML).join("");
}

function renderAll(el, filtersEl, lang) {
  let current = "all";
  const draw = () => {
    const list = PUBLICATIONS.filter(p => current === "all" || p.topic === current);
    let html = "", year = null;
    for (const p of list) {
      if (p.year !== year) { year = p.year; html += `<div class="pub-year">${year}</div>`; }
      html += pubHTML(p);
    }
    el.innerHTML = html;
  };
  const opts = lang === "pt"
    ? [["all", "Todas"], ...Object.entries(TOPICS_PT)]
    : [["all", "All"], ...Object.entries(TOPICS)];
  filtersEl.innerHTML = opts.map(([k, v]) =>
    `<button data-k="${k}" class="${k === "all" ? "on" : ""}">${v}</button>`).join("");
  filtersEl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    current = b.dataset.k;
    filtersEl.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    draw();
  });
  draw();
}
