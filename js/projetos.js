/* ===========================================================================
                                PROJETOS.js
=========================================================================== */

const projetos = [
  {
    "id": 1,
    "nome": "Projeto Portfólio",
    "data": "dez/2025",
    "descricao": "Portfólio pessoal desenvolvido com HTML, CSS e JavaScript.",
    "semestre": "1º sem. · FATEC",
    "categoria": "academico",
    "tecnologias": ["HTML", "CSS", "Flask"],
    "link": "https://portfolio-wagner-nu.vercel.app/",
    "github": "https://github.com/Costa-Wagner/portfolio"
  },
  {
    "id": 2,
    "nome": "Projeto API — JanoSys",
    "data": "dez/2025",
    "descricao": "Projeto Integrador (API) — solução digital para visualização dos dados do CENSO 2010/2022. Atuei como Product Owner.",
    "semestre": "1º sem. · FATEC",
    "categoria": "api",
    "tecnologias": ["HTML", "CSS"],
    "link": "https://janosysapi1.vercel.app/",
    "github": "https://github.com/janosystime/Janosys-Project"
  },
  {
    "id": 3,
    "nome": "Site Pessoal",
    "data": "out/2025",
    "descricao": "Site pessoal explorando conceitos de desenvolvimento web, UX e design digital.",
    "semestre": "1º sem. · FATEC",
    "categoria": "pessoal",
    "tecnologias": ["HTML", "CSS"],
    "link": "https://ws-start-ten.vercel.app/",
    "github": "https://github.com/Costa-Wagner/WS.start"
  }
];

/* ─── CONTAGEM AUTOMÁTICA DE PROJETOS ─── */
function atualizarStatProjetos() {
  const el = document.getElementById("stat-projetos");
  if (!el) return;
  el.textContent = projetos.length + "+";
}

/* ─── RENDERIZAÇÃO ─── */
const meses = {
  jan:1, fev:2, mar:3, abr:4, mai:5, jun:6,
  jul:7, ago:8, set:9, out:10, nov:11, dez:12
};

function renderProjetos(filtro) {
  const container = document.getElementById("lista-projetos");
  container.innerHTML = "";

  const ordenados = [...projetos].sort((a, b) => {
    const [mesA, anoA] = a.data.split("/");
    const [mesB, anoB] = b.data.split("/");
    if (anoB !== anoA) return anoB - anoA;
    return meses[mesB] - meses[mesA];
  });

  for (let i = 0; i < ordenados.length; i++) {
    if (filtro === "todos" || ordenados[i].categoria === filtro) {
      container.innerHTML += `
        <article class="projeto-card" data-categoria="${ordenados[i].categoria}">
          <h3>${ordenados[i].nome}</h3>
          <h4>${ordenados[i].data}</h4>
          <h5>${ordenados[i].semestre}</h5>
          <p>${ordenados[i].descricao}</p>
          <p class="proj-techs">${ordenados[i].tecnologias.join(" · ")}</p>
          <div class="proj-actions">
            <a href="${ordenados[i].link}" target="_blank" class="btn-proj">► Ver projeto</a>
            <a href="${ordenados[i].github}" target="_blank" class="btn-proj">► GitHub</a>
          </div>
        </article>
      `;
    }
  }
}

/* ─── FILTRO ─── */
function filtrarProjetos(categoria, btn) {
  const botoes = document.querySelectorAll(".filtros-projetos button");
  botoes.forEach(b => b === btn ? b.classList.add("ativo") : b.classList.remove("ativo"));
  renderProjetos(categoria);
}

renderProjetos("todos");
atualizarStatProjetos();