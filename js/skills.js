/* ===========================================================================
                              SKILLS.js
=========================================================================== */

const skills = [
  { "id": 1, "icone": "🌐", "nome": "HTML5" },
  { "id": 2, "icone": "🎨", "nome": "CSS3" },
  { "id": 3, "icone": "⚡", "nome": "JavaScript" },
  { "id": 4, "icone": "🐍", "nome": "Python" },
  { "id": 5, "icone": "🐙", "nome": "GitHub" },
  { "id": 6, "icone": "▲", "nome": "Vercel" }
];

const listaSkills = document.getElementById("lista-skills");
listaSkills.innerHTML = "";

skills.forEach(skill => {
  listaSkills.innerHTML += `
    <div class="skill-card">
      <span>${skill.icone}</span>
      <p>${skill.nome}</p>
    </div>
  `;
});