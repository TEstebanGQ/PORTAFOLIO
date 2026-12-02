/* Arcane Shell — la consola de conjuros del portafolio de Tomás González */
(() => {
  const shell = document.getElementById("shell");
  const out = shell.querySelector(".shell-out");
  const chips = shell.querySelector(".shell-chips");
  const form = shell.querySelector(".shell-form");
  const input = document.getElementById("shell-input");
  const launcher = document.querySelector(".shell-launcher");
  const minimize = shell.querySelector(".shell-min");
  const castSigil = document.querySelector(".cast-sigil");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } },
  };

  // ---------- Idioma ----------
  let lang = store.get("arcane-lang") || (/^es\b/i.test(navigator.language || "es") ? "es" : "en");
  const t = (es, en) => (lang === "en" ? en : es);

  // Traducciones de la página: [selector, html en inglés]. El español sale del propio HTML.
  const EN = [
    [".skip", "Skip to projects"],
    ['.nav nav a[href="#proyectos"]', "Projects"],
    ['.nav nav a[href="#ruta"]', "Journey"],
    ['.nav nav a[href="#contacto"]', "Contact"],
    [".hero-lede", "Full stack developer. I build systems that reach production, AI agents that reason over real data, and automations that take hours of manual work off people’s plates."],
    [".hero-proof", '<span class="dot dot-live"></span>Access Hub: in production with hundreds of participants'],
    [".hero-actions .btn-primary", "See projects"],
    [".hero-actions .btn:not(.btn-primary)", "Download CV (Spanish)"],
    [".hero-hint", "Or type <kbd>help</kbd> in the console to explore with spells. Press <kbd>/</kbd> to open it."],
    ["#proyectos-title", "Projects"],
    ["#proyectos .section-head p", "What I care about most is software people actually use. I start with the one running in production."],
    ["#p-accesshub .feature-status", '<span class="dot dot-live"></span>In production'],
    ["#p-accesshub .feature-body > p:nth-of-type(2)", "I helped build and deploy the attendance and access platform used by hundreds of Campuslands participants: real-time attendance, group management, digital certificates issued automatically, and a role-based access control (RBAC) dashboard."],
    ["#p-accesshub .stack-line", "Angular 21 with Signals, Node.js, Express and TypeScript, PostgreSQL with Prisma, JWT with refresh tokens, Zod. Team project."],
    [".private", "Private code"],
    ["#p-rutaia .feature-status", '<span class="dot"></span>RAG platform'],
    ["#p-rutaia .feature-body > p:nth-of-type(2)", "Academic advisor built on RAG: it recommends curriculum paths from the program’s real documents, with JWT authentication and Redis caching."],
    ["#p-rutaia .stack-line", "RAG, JWT, Redis, JavaScript. Team project."],
    ["#p-inteligente .feature-status", '<span class="dot"></span>Multi-agent system'],
    ["#p-inteligente .feature-body > p:nth-of-type(2)", "LangGraph agents that read classroom telemetry, detect patterns with computer vision (PyTorch), and make operational decisions."],
    ['.feature-links a[href*="github.com"], .l-links a[href*="github.com"]', "Code"],
    [".ledger-title", "More work"],
    ["#p-security .l-desc", ".NET 9 REST API with hexagonal architecture, OWASP password auditing, JWT, BCrypt, and rate limiting."],
    [".ledger .private", "Private"],
    ["#p-logitrack .l-desc", "Inventory and warehouse management with a layered REST API."],
    ["#p-n8n .l-name", "AI absence workflow"],
    ["#p-n8n .l-desc", "An n8n flow that receives absence excuses, classifies them with an LLM, and notifies via Telegram."],
    ["#p-mcp .l-desc", "MCP server that lets an AI agent operate GitHub in natural language."],
    ["#p-jarrison .l-desc", "Immersive 3D website for a cocktail bar in Piedecuesta."],
    ["#p-4nf .l-name", "4NF e-commerce database"],
    ["#p-4nf .l-desc", "Database normalized to 4NF, with triggers, stored procedures, and RFM segmentation."],
    ["#p-quest .l-desc", "Canvas 2D game for practicing soft skills, with in-browser generated audio."],
    ["#p-lms .l-name", "Modular LMS"],
    ["#p-lms .l-desc", "Courses, lessons, and roles platform built without frameworks."],
    ["#ruta-title", "Journey"],
    ["#ruta .section-head p", "From a high school diploma focused on IT to systems in production in just over two years, and still learning."],
    ["#ruta .timeline li:nth-child(1) h3", "High school diploma and software development technician"],
    ["#ruta .timeline li:nth-child(1) p", "Institución de Promoción Social. Programming fundamentals, databases, and applications."],
    ["#ruta .timeline li:nth-child(2) h3", "I join Campuslands"],
    ["#ruta .timeline li:nth-child(2) p", "Intensive training in modern development, systems architecture, and cloud, in Floridablanca."],
    ["#ruta .timeline li:nth-child(3) time", "Dec 2025"],
    ["#ruta .timeline li:nth-child(3) h3", "I start my SENA technology degree"],
    ["#ruta .timeline li:nth-child(3) p", "Software Analysis and Development technology program, alongside Campuslands."],
    ["#ruta .timeline li:nth-child(4) time", "Apr 2026"],
    ["#ruta .timeline li:nth-child(4) h3", "GitHub MCP Server"],
    ["#ruta .timeline li:nth-child(4) p", "My first MCP server: an LLM operating the GitHub API in natural language."],
    ["#ruta .timeline li:nth-child(5) h3", "Absence automation"],
    ["#ruta .timeline li:nth-child(5) p", "Forms, AI classification, Google Sheets, and Telegram alerts with no manual steps."],
    ["#ruta .timeline li:nth-child(6) h3", "Access Hub reaches production"],
    ["#ruta .timeline li:nth-child(6) p", "Hundreds of participants tracking attendance and receiving certificates in the system."],
    ["#ruta .timeline li:nth-child(7) h3", "Software development technician (Campuslands)"],
    ["#ruta .timeline li:nth-child(7) p", "I finish Campuslands. Today I’m in the SENA technology program and working on AI agents, RAG, and clean architecture. Next: AI engineering, data, and cybersecurity."],
    ["#stack .section-head p", "Grouped by the kind of problem each tool solves for me."],
    [".realms div:nth-child(1) dt", "Backend and architecture"],
    [".realms div:nth-child(1) dd", "Java and Spring Boot, C# and .NET 9, Node.js, FastAPI. Hexagonal, DDD, CQRS, REST, JWT."],
    [".realms div:nth-child(2) dt", "AI and automation"],
    [".realms div:nth-child(3) dt", "Data"],
    [".realms div:nth-child(3) dd", "PostgreSQL, MySQL up to 4NF, Redis, Supabase, SQLAlchemy."],
    [".realms div:nth-child(4) dt", "Interfaces"],
    [".realms div:nth-child(4) dd", "JavaScript and TypeScript, React Native, Three.js, Canvas 2D, Web Audio."],
    [".realms div:nth-child(5) dt", "Shipping"],
    [".realms div:nth-child(5) dd", "Docker, Git and GitHub, Cloudflare, Netlify, Vercel, Scrum."],
    ["#contacto-title", "Let’s talk"],
    [".contact > p", "I’m looking for a team building AI systems people actually use. If that’s yours, write to me."],
    [".contact-links .btn-primary", "Send me an email"],
    [".foot p", "Handmade by Tomás González, no frameworks, in 2026."],
    [".contact-photo figcaption", "Tomás, Bucaramanga"],
    [".shell-launcher span", "Open console"],
  ];

  const originals = new Map();
  for (const [sel] of EN) {
    document.querySelectorAll(sel).forEach((el) => {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
    });
  }

  function applyLang() {
    for (const [sel, html] of EN) {
      document.querySelectorAll(sel).forEach((el) => {
        el.innerHTML = lang === "en" ? html : originals.get(el);
      });
    }
    document.documentElement.lang = lang;
    document.title = t("Tomás González · Arcane Shell", "Tomás González · Arcane Shell");
    input.placeholder = t("escribe ayuda", "type help");
    shell.setAttribute("aria-label", t("Consola de conjuros", "Spell console"));
    const btn = document.querySelector(".lang-toggle");
    btn.textContent = lang === "en" ? "ES" : "EN";
    btn.setAttribute("aria-label", lang === "en" ? "Cambiar a español" : "Switch to English");
    renderChips();
  }

  // ---------- Historial ----------
  const history = [];
  let historyIndex = 0;

  // ---------- Utilidades de salida ----------
  function line(text, cls = "") {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
    return p;
  }

  // Línea con comandos clicables: partes = ["texto", {cmd:"proyectos"}, "texto"]
  function rich(parts, cls = "") {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    for (const part of parts) {
      if (typeof part === "string") {
        p.appendChild(document.createTextNode(part));
      } else {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "inline-cmd";
        b.textContent = part.label || part.cmd;
        b.addEventListener("click", () => run(part.cmd));
        p.appendChild(b);
      }
    }
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
  }

  // ---------- El conjuro: sigilo + desplazamiento ----------
  function cast(targetSelector, highlight) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    const anchor = target.querySelector("h2, h3") || target;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

    if (highlight) {
      document.querySelectorAll(".is-target").forEach((el) => el.classList.remove("is-target"));
      target.classList.add("is-target");
      setTimeout(() => target.classList.remove("is-target"), 2600);
    }
    if (reduceMotion) return;

    // Esperar a que el scroll se asiente para dibujar el sigilo sobre el título
    setTimeout(() => {
      const r = anchor.getBoundingClientRect();
      const size = 220;
      castSigil.style.left = `${Math.max(0, r.left + window.scrollX - 46)}px`;
      castSigil.style.top = `${r.top + window.scrollY + r.height / 2 - size / 2}px`;
      castSigil.classList.remove("casting");
      void castSigil.getBoundingClientRect(); // reinicia la animación
      castSigil.classList.add("casting");
    }, 520);
  }

  function setTheme(mode) {
    const root = document.documentElement;
    if (mode === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    store.set("arcane-theme", mode);
    const btn = document.querySelector(".theme-toggle");
    btn.setAttribute("aria-label", mode === "light" ? t("Volver al modo noche", "Back to night mode") : t("Cambiar a modo pergamino", "Switch to parchment mode"));
    document.querySelector('meta[name="theme-color"]').setAttribute("content", mode === "light" ? "#efe6d2" : "#171329");
  }

  // ---------- Proyectos accesibles desde la consola ----------
  const projects = {
    accesshub: { id: "#p-accesshub", name: "Campuslands Access Hub", info: ["En producción, hecho en equipo. Asistencia en tiempo real, certificados automáticos y RBAC para cientos de participantes. Angular 21, Express, Prisma y PostgreSQL.", "In production, built as a team. Real-time attendance, automatic certificates, and RBAC for hundreds of participants. Angular 21, Express, Prisma, and PostgreSQL."] },
    rutaia: { id: "#p-rutaia", name: "RutaIA", info: ["Orientador académico con RAG, JWT y Redis. Hecho en equipo.", "RAG academic advisor with JWT and Redis. Team project."], url: "https://github.com/TEstebanGQ/rutaia-rag-platform" },
    inteligente: { id: "#p-inteligente", name: "Campuslands Inteligente", info: ["Sistema multi-agente con LangGraph y visión por computador.", "Multi-agent system with LangGraph and computer vision."], url: "https://github.com/TEstebanGQ/campuslands-inteligente" },
    security: { id: "#p-security", name: "Enterprise Security API", info: [".NET 9, hexagonal, OWASP, JWT, rate limiting.", ".NET 9, hexagonal, OWASP, JWT, rate limiting."] },
    logitrack: { id: "#p-logitrack", name: "LogiTrack WMS", info: ["Inventario y bodegas con Spring Boot 3.", "Inventory and warehouses with Spring Boot 3."], url: "https://github.com/TEstebanGQ/logitrack-wms-springboot" },
    n8n: { id: "#p-n8n", name: t("Inasistencias con IA", "AI absence workflow"), info: ["n8n + LLM + Telegram.", "n8n + LLM + Telegram."], url: "https://formulario-inasistencias.netlify.app/" },
    mcp: { id: "#p-mcp", name: "GitHub MCP Server", info: ["Un agente operando GitHub en lenguaje natural.", "An agent operating GitHub in natural language."], url: "https://github.com/TEstebanGQ/github-mcp-server" },
    jarrison: { id: "#p-jarrison", name: "El Jarrison", info: ["Sitio inmersivo en 3D para una coctelería.", "Immersive 3D site for a cocktail bar."] },
    "4nf": { id: "#p-4nf", name: "E-commerce 4NF", info: ["MySQL normalizado con RFM.", "Normalized MySQL with RFM."], url: "https://github.com/TEstebanGQ/ecommerce-database-4nf" },
    quest: { id: "#p-quest", name: "SoftSkills Quest", info: ["Videojuego en Canvas 2D.", "Canvas 2D game."], url: "https://github.com/TEstebanGQ/softskills-quest" },
    lms: { id: "#p-lms", name: "LMS", info: ["Cursos, lecciones y roles.", "Courses, lessons, and roles."], url: "https://testebangq.github.io/lms-learning-platform/" },
  };

  // ---------- Conjuros ----------
  const spells = {
    ayuda: {
      aliases: ["help", "?"],
      run() {
        line(t("Conjuros disponibles:", "Available spells:"), "rune");
        const list = lang === "en"
          ? [["about", "who I am"], ["projects", "what I’ve built"], ["open <project>", "jump to a project (try: open rutaia)"], ["journey", "my path so far"], ["stack", "what I work with"], ["contact", "how to reach me"], ["cv", "download my resume"], ["theme", "toggle night and parchment"], ["spanish", "cambia a español"], ["clear", "clear the console"]]
          : [["revelar", "quién soy"], ["proyectos", "lo que he construido"], ["abrir <proyecto>", "lleva a un proyecto (prueba: abrir rutaia)"], ["ruta", "mi trayectoria"], ["stack", "con qué trabajo"], ["contacto", "cómo encontrarme"], ["cv", "descarga mi hoja de vida"], ["pergamino", "cambia entre noche y pergamino"], ["english", "switch to English"], ["limpiar", "borra la consola"]];
        for (const [cmd, d] of list) {
          const base = cmd.split(" ")[0];
          const target = base === "abrir" || base === "open" ? `${base} rutaia` : base;
          rich(["  ", { cmd: target, label: cmd.padEnd(17) }, " " + d]);
        }
      },
    },
    revelar: {
      aliases: ["about", "quien", "whoami", "sobre"],
      run() {
        line("Tomás Esteban González Quintero.", "ok");
        line(t(
          "Desarrollador full stack en Bucaramanga. Construyo sistemas en producción, agentes de IA y automatizaciones. Técnico laboral de Campuslands y estudiante del tecnólogo en Análisis y Desarrollo de Software del SENA. Me enfoco en ingeniería de IA, datos y ciberseguridad.",
          "Full stack developer in Bucaramanga, Colombia. I build production systems, AI agents, and automations. Software development technician from Campuslands, now in SENA’s Software Analysis and Development program. Focused on AI engineering, data, and cybersecurity."
        ));
        cast("#inicio");
      },
    },
    proyectos: {
      aliases: ["projects", "invocar", "ls"],
      run() {
        line(t("Invocando proyectos…", "Summoning projects…"), "rune");
        const open = t("abrir", "open");
        rich([t("Destacados: ", "Featured: "), { cmd: `${open} accesshub`, label: "accesshub" }, ", ", { cmd: `${open} rutaia`, label: "rutaia" }, ", ", { cmd: `${open} inteligente`, label: "inteligente" }]);
        line(t("Más: ", "More: ") + Object.keys(projects).slice(3).join(", "), "dim");
        cast("#proyectos");
      },
    },
    abrir: {
      aliases: ["open", "cd"],
      run(args) {
        const key = (args[0] || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        const p = projects[key];
        if (!p) {
          line(t(`No encuentro "${args[0] || ""}". Proyectos: `, `Can’t find "${args[0] || ""}". Projects: `) + Object.keys(projects).join(", "), "err");
          return;
        }
        line(p.name, "ok");
        line(t(p.info[0], p.info[1]));
        if (p.url) rich([t("Enlace: ", "Link: "), { cmd: `ir ${key}`, label: p.url.replace(/^https?:\/\//, "") }], "dim");
        cast(p.id, true);
      },
    },
    ir: {
      hidden: true,
      run(args) {
        const p = projects[(args[0] || "").toLowerCase()];
        if (p && p.url) {
          window.open(p.url, "_blank", "noopener");
          line(t(`Abriendo ${p.name} en otra pestaña.`, `Opening ${p.name} in a new tab.`), "ok");
        }
      },
    },
    ruta: {
      aliases: ["trayectoria", "timeline", "historia", "journey"],
      run() {
        line(t("Trazando la ruta: 2024 → hoy.", "Tracing the path: 2024 → today."), "rune");
        cast("#ruta");
      },
    },
    stack: {
      aliases: ["skills", "forjar", "tecnologias"],
      run() {
        line("Backend: Spring Boot, .NET 9, Node.js, FastAPI", "ok");
        line(t("IA: ", "AI: ") + "LangGraph, RAG, MCP, PyTorch, n8n", "ok");
        line(t("Datos: ", "Data: ") + "PostgreSQL, MySQL, Redis, Supabase", "ok");
        cast("#stack");
      },
    },
    contacto: {
      aliases: ["contact", "conjurar", "email"],
      run() {
        line(t("correo   ", "email    ") + "tomasestebangonzalezquintero@gmail.com", "ok");
        line("linkedin linkedin.com/in/tomas-esteban-gonzalez-quintero", "ok");
        cast("#contacto");
      },
    },
    cv: {
      aliases: ["resume", "hoja"],
      run() {
        const a = document.createElement("a");
        a.href = "cv-tomas-gonzalez.pdf";
        a.download = "cv-tomas-gonzalez.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        line(t("Descargando cv-tomas-gonzalez.pdf", "Downloading cv-tomas-gonzalez.pdf (in Spanish)"), "ok");
      },
    },
    pergamino: {
      aliases: ["tema", "theme", "noche", "lumen", "parchment"],
      run() {
        const light = document.documentElement.getAttribute("data-theme") !== "light";
        setTheme(light ? "light" : "dark");
        line(light ? t("La página se vuelve pergamino.", "The page turns to parchment.") : t("Vuelve la noche.", "Night returns."), "rune");
      },
    },
    idioma: {
      aliases: ["lang", "language"],
      run() { setLang(lang === "en" ? "es" : "en"); },
    },
    english: {
      aliases: ["ingles", "en"],
      run() { setLang("en"); },
    },
    espanol: {
      aliases: ["spanish", "es"],
      run() { setLang("es"); },
    },
    limpiar: {
      aliases: ["clear", "cls"],
      run() { out.innerHTML = ""; },
    },
    sudo: {
      hidden: true,
      run() { line(t("Permiso denegado. Ni con magia se salta el principio de mínimo privilegio.", "Permission denied. Not even magic bypasses least privilege."), "err"); },
    },
  };

  function setLang(next) {
    lang = next;
    store.set("arcane-lang", lang);
    applyLang();
    line(t("Idioma: español.", "Language: English."), "rune");
  }

  // Índice de alias
  const lookup = {};
  for (const [name, s] of Object.entries(spells)) {
    lookup[name] = s;
    (s.aliases || []).forEach((a) => (lookup[a] = s));
  }

  function run(raw, reveal = true) {
    const text = raw.trim();
    if (!text) return;
    if (reveal) openShell(false);
    line(text, "echo");
    history.push(text);
    historyIndex = history.length;
    const [cmd, ...args] = text.split(/\s+/);
    const key = cmd.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const spell = lookup[key];
    if (spell) spell.run(args);
    else rich([t(`"${cmd}" no es un conjuro conocido. Escribe `, `"${cmd}" isn’t a known spell. Type `), { cmd: t("ayuda", "help") }, t(" para ver la lista.", " to see the list.")], "err");
  }

  // ---------- Autocompletado con Tab ----------
  function complete(value) {
    const parts = value.split(/\s+/);
    if (parts.length === 1) {
      const names = Object.keys(lookup).filter((n) => !lookup[n].hidden && n.startsWith(parts[0].toLowerCase()));
      return names.length === 1 ? names[0] + " " : value;
    }
    if (["abrir", "open", "cd"].includes(parts[0].toLowerCase())) {
      const names = Object.keys(projects).filter((n) => n.startsWith(parts[1].toLowerCase()));
      return names.length === 1 ? `${parts[0]} ${names[0]}` : value;
    }
    return value;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      input.value = complete(input.value);
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
    } else if (e.key === "ArrowDown" && history.length) {
      e.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
    } else if (e.key === "Escape") {
      closeShell();
    }
  });

  // ---------- Abrir / cerrar ----------
  function openShell(focus = true) {
    shell.dataset.open = "true";
    launcher.setAttribute("aria-expanded", "true");
    if (focus) input.focus({ preventScroll: true });
  }
  function closeShell() {
    shell.dataset.open = "false";
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus({ preventScroll: true });
  }
  launcher.addEventListener("click", () => openShell());
  minimize.addEventListener("click", closeShell);

  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if (!typing && (e.key === "/" || e.key === "`")) {
      e.preventDefault();
      openShell();
    }
  });

  // Botones con data-cast (tema, idioma): actúan sin abrir la consola
  document.querySelectorAll("[data-cast]").forEach((el) => {
    el.addEventListener("click", () => run(el.dataset.cast, false));
  });

  // ---------- Sugerencias ----------
  function renderChips() {
    chips.innerHTML = "";
    const list = lang === "en"
      ? ["about", "projects", "open rutaia", "journey", "theme"]
      : ["revelar", "proyectos", "abrir rutaia", "ruta", "pergamino"];
    list.forEach((cmd) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = cmd;
      b.addEventListener("click", () => run(cmd));
      chips.appendChild(b);
    });
  }

  // ---------- Arranque ----------
  if (store.get("arcane-theme") === "light") setTheme("light");
  applyLang();

  const narrow = window.matchMedia("(max-width: 720px)").matches;
  if (narrow) closeShell();
  launcher.blur();

  // En escritorio la consola acompaña al hero; al bajar se recoge sola para no tapar
  // el contenido, salvo que la persona ya la esté usando.
  let shellUsed = false;
  shell.addEventListener("pointerdown", () => (shellUsed = true));
  input.addEventListener("focus", () => (shellUsed = true));
  if (!narrow && "IntersectionObserver" in window) {
    const hero = document.getElementById("inicio");
    new IntersectionObserver(([entry]) => {
      if (shellUsed) return;
      if (entry.isIntersecting) openShell(false);
      else if (shell.dataset.open === "true") {
        shell.dataset.open = "false";
        launcher.setAttribute("aria-expanded", "false");
      }
    }, { threshold: 0.25 }).observe(hero);
  }

  const boot = [
    ["arcane shell v2.0 · Bucaramanga", "dim"],
    [t("Sello verificado. Bienvenido.", "Seal verified. Welcome."), "rune"],
  ];
  boot.forEach(([text, c], i) => setTimeout(() => line(text, c), reduceMotion ? 0 : 1800 + i * 350));
  setTimeout(() => rich([t("Escribe ", "Type "), { cmd: t("ayuda", "help") }, t(" o toca un conjuro de abajo.", " or tap a spell below.")]), reduceMotion ? 0 : 2500);
})();
