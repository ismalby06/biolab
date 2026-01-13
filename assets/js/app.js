(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function setActiveNav(){
    const path = location.pathname.split("/").pop() || "index.html";
    $$(".pill").forEach(p => {
      const href = p.getAttribute("href") || "";
      const isActive = href.endsWith(path);
      p.classList.toggle("active", isActive);
      p.setAttribute("aria-current", isActive ? "page" : "false");
    });
  }

  function renderModulePage(){
    const root = $("#moduleRoot");
    if(!root) return;

    const key = root.getAttribute("data-module");
    const mod = (window.BIOLAB_DATA && window.BIOLAB_DATA.modules && window.BIOLAB_DATA.modules[key]) || null;
    if(!mod){
      root.innerHTML = `<div class="notice">No se encontró el módulo <b>${key}</b>.</div>`;
      return;
    }

    const sections = mod.sections.map(s => `
      <section>
        <h3 style="margin:14px 0 6px;">${escapeHtml(s.h)}</h3>
        <div class="muted">${escapeHtml(s.p)}</div>
      </section>
    `).join("\n");

    root.innerHTML = `
      <div class="row" style="justify-content:space-between; align-items:flex-start;">
        <div>
          <h2 style="margin:0 0 6px;">${escapeHtml(mod.title)}</h2>
          <div class="muted">${escapeHtml(mod.summary)}</div>
        </div>
        <span class="badge">Nivel: universitario</span>
      </div>
      <hr/>
      ${sections}
      <hr/>
      <div class="row">
        <a class="btn secondary" href="../index.html#modulos">← Volver a módulos</a>
        <a class="btn" href="../quiz.html">Practicar quiz →</a>
      </div>
    `;
  }

  function renderIndexModules(){
    const list = $("#modulesList");
    if(!list) return;
    const mods = window.BIOLAB_DATA.modules;

    const cards = [
      card("../modules/celula.html","Biología celular avanzada", mods.celula.summary),
      card("../modules/genetica.html","Genética molecular", mods.genetica.summary),
      card("../modules/bioquimica.html","Bioquímica", mods.bioquimica.summary),
      card("../modules/evolucion.html","Evolución", mods.evolucion.summary),
      card("../modules/ecologia.html","Ecología", mods.ecologia.summary),
      card("glosario.html","Glosario", "Diccionario rápido: términos, vías y modelos."),
    ].join("");

    list.innerHTML = cards;

    $$("#modulesList .topic").forEach(el => {
      el.addEventListener("click", () => location.href = el.getAttribute("data-href"));
      el.addEventListener("keydown", (e) => {
        if(e.key === "Enter" || e.key === " ") location.href = el.getAttribute("data-href");
      });
    });
  }

  function renderGlossary(){
    const root = $("#glossaryRoot");
    if(!root) return;

    root.innerHTML = `
      <input class="search" id="gSearch" placeholder="Buscar término… (ej: RTK, NER, deriva)" />
      <div class="glossary" id="gList"></div>
    `;

    const input = $("#gSearch");
    const list = $("#gList");
    const terms = window.BIOLAB_DATA.glossary;

    function paint(items){
      list.innerHTML = items.map(t => `
        <div class="term">
          <b>${escapeHtml(t.term)}</b>
          <p>${escapeHtml(t.def)}</p>
        </div>
      `).join("") || `<div class="muted tiny">No encontré nada con eso.</div>`;
    }

    paint(terms);

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      const filtered = terms.filter(t =>
        t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)
      );
      paint(filtered);
    });
  }

  function renderQuiz(){
    const root = $("#quizRoot");
    if(!root) return;

    let idx = 0;
    const quiz = window.BIOLAB_DATA.quiz;

    function paint(){
      const item = quiz[idx];
      root.innerHTML = `
        <div class="quiz">
          <div class="q">
            <div class="muted tiny">Pregunta ${idx+1} / ${quiz.length}</div>
            <div style="margin-top:6px;"><b>${escapeHtml(item.q)}</b></div>
            <div class="answers">
              ${item.options.map((opt, i) => `<button class="ans" data-ans="${i}">${escapeHtml(opt)}</button>`).join("")}
            </div>
            <div id="feedback" class="muted" style="margin-top:10px;"></div>
          </div>
          <div class="row">
            <button class="btn secondary" id="prevQ">← Anterior</button>
            <button class="btn" id="nextQ">Siguiente →</button>
          </div>
        </div>
      `;

      const feedback = $("#feedback");
      $$(".ans", root).forEach(btn => {
        btn.addEventListener("click", () => {
          const pick = Number(btn.dataset.ans);
          $$(".ans", root).forEach(b => b.disabled = true);

          if(pick === item.answer){
            btn.classList.add("correct");
            feedback.innerHTML = `<b style="color: var(--accent);">Correcto.</b> ${escapeHtml(item.explain)}`;
          }else{
            btn.classList.add("wrong");
            const correctBtn = $(`.ans[data-ans="${item.answer}"]`, root);
            if(correctBtn) correctBtn.classList.add("correct");
            feedback.innerHTML = `<b style="color: var(--danger);">Casi.</b> ${escapeHtml(item.explain)}`;
          }
        });
      });

      $("#prevQ").onclick = () => { idx = (idx - 1 + quiz.length) % quiz.length; paint(); };
      $("#nextQ").onclick = () => { idx = (idx + 1) % quiz.length; paint(); };
    }

    paint();
  }

  function card(href, title, desc){
    return `
      <div class="topic" role="button" tabindex="0" data-href="${href}">
        <strong>${escapeHtml(title)}</strong>
        <small>${escapeHtml(desc)}</small>
      </div>
    `;
  }

  function escapeHtml(s){
    return String(s)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  // Simple "routing" en index: si hay #modulos, scrollea
  function hashScroll(){
    if(location.hash === "#modulos"){
      const el = $("#modulos");
      if(el) el.scrollIntoView({behavior:"smooth", block:"start"});
    }
  }

  setActiveNav();
  renderIndexModules();
  renderModulePage();
  renderGlossary();
  renderQuiz();
  hashScroll();

  window.addEventListener("hashchange", hashScroll);
})();
