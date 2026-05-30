/* ===========================================================================
                              CURSOS.js
=========================================================================== */

const cursos = [
  {
    "id": 1,
    "nome": "Escola de Inovadores",
    "horas": "40h",
    "instituicao": "FATEC",
    "ano": 2025,
    "descricao": "Capacitação em inovação, empreendedorismo e novas tecnologias aplicadas ao mercado.",
    "certificado": "imagem/imagens/CERTIFICADOS/certif_escola_inovadores.jpg",
    "link": "https://inova.cps.sp.gov.br/escola-de-inovadores/"
  },
  {
    "id": 2,
    "nome": "Python Básico",
    "horas": "18h",
    "instituicao": "Fundação Bradesco",
    "ano": 2025,
    "descricao": "Introdução à linguagem Python, lógica de programação e estruturas básicas.",
    "certificado": "imagem/imagens/CERTIFICADOS/certif_python_basic_bradesco.jpg",
    "link": "https://www.ev.org.br/cursos/linguagem-de-programacao-python-basico"
  }
];

const listaCursos = document.getElementById("lista-cursos");
listaCursos.innerHTML = "";

for (let i = 0; i < cursos.length; i++) {
  listaCursos.innerHTML += `
    <li class="curso-card">
      <div class="curso-info">
        <strong>${cursos[i].nome} (${cursos[i].horas})</strong>
        <h4>${cursos[i].instituicao} · ${cursos[i].ano}</h4>
        <p>${cursos[i].descricao}</p>
      </div>
      <div class="proj-actions">
        <button onclick="abrirModal('${cursos[i].certificado}')" class="btn-proj">► Certificado</button>
        <a href="${cursos[i].link}" target="_blank" class="btn-proj">► Site</a>
      </div>
    </li>
  `;
}

/* ════════ MODAL CERTIFICADO ════════ */
function abrirModal(src) {
  const overlay = document.getElementById("modal-overlay");
  const box     = document.getElementById("modal-box");
  const img     = document.getElementById("modal-img");

  if (!overlay || !box || !img) return;

  img.src = src;
  overlay.style.display = "block";
  box.style.display = "flex";

  setTimeout(() => {
    overlay.classList.add("aberto");
    box.classList.add("aberto");
  }, 10);
}

function fecharModal() {
  const overlay = document.getElementById("modal-overlay");
  const box     = document.getElementById("modal-box");

  overlay.classList.remove("aberto");
  box.classList.remove("aberto");

  setTimeout(() => {
    overlay.style.display = "none";
    box.style.display = "none";
    document.getElementById("modal-img").src = "";
  }, 300);
}