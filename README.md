# Portfólio Terminal — Wagner Costa

<!-- HEADER -->
<div align="center">

```
██╗    ██╗ ██████╗      ██████╗ ██████╗ ███████╗████████╗ █████╗
██║    ██║██╔════╝     ██╔════╝██╔═══██╗██╔════╝╚══██╔══╝██╔══██╗
██║ █╗ ██║██║  ███╗    ██║     ██║   ██║███████╗   ██║   ███████║
██║███╗██║██║   ██║    ██║     ██║   ██║╚════██║   ██║   ██╔══██║
╚███╔███╔╝╚██████╔╝    ╚██████╗╚██████╔╝███████║   ██║   ██║  ██║
 ╚══╝╚══╝  ╚═════╝      ╚═════╝ ╚═════╝ ╚══════╝   ╚═╝   ╚═╝  ╚═╝
```

**`> 2º DSM · FATEC · SÃO JOSÉ DOS CAMPOS <`**<br>
**`> 2026 <`**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)]()
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)]()
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)]()
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)]()
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)]()
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)]()
> Para detalhes sobre cada tecnologia utilizada, consulte [`TECNOLOGIAS.md`](./TECNOLOGIAS.md).
</div>

## `$ index`

<h3 align="center"><a href="#-whoami">whoami</a> | <a href="#-sections">sections</a> | <a href="#-tech-stacktxt">tech-stack</a> | <a href="#-git-clone--run">como rodar</a> | <a href="#-tree">tree</a> | <a href="#-roteiro">roteiro</a> | <a href="#-contact">contato</a> | <a href="#-status">status</a></h3><br>

## `$ whoami`
> Uma breve apresentação sobre mim e minha trajetória.

Engenheiro. Estudante de TI. Criando soluções.

Portfólio pessoal desenvolvido como projeto acadêmico do 2º semestre de DSM — FATEC/SJC, na disciplina de Desenvolvimento Web II. Feito com HTML, CSS, JavaScript, Node.js, Express e Prisma ORM conectado ao MySQL, com rotas GET, POST, PUT e DELETE para gerenciamento dinâmico do conteúdo persistido em banco de dados.

## `$ ./sections`
> Mapa das seções disponíveis no portfólio e o que cada uma apresenta.

| Seção | Descrição |
|-------|-----------|
| `#sobre` | Quem sou e minha trajetória |
| `#formacao` | Formação acadêmica |
| `#cursos` | Cursos complementares |
| `#skills` | Tecnologias e habilidades |
| `#projetos` | Projetos desenvolvidos |
| `#contato` | Formulário e redes sociais |

## `$ tech-stack.txt`
> Tecnologias utilizadas no desenvolvimento do projeto, divididas entre front-end e back-end.

```bash
$ frontend --list
  → HTML5
  → CSS3
  → JavaScript

$ backend --list
  → Node.js
  → Express
  → Prisma ORM
  → MySQL
  → REST API (GET · POST · PUT · DELETE)
```

## `$ git clone & ./run`
> Passo a passo para clonar o repositório e rodar o projeto localmente na sua máquina.

```bash
# Clone o repositório
git clone https://github.com/Costa-Wagner/Portfolio_Terminal.git

# Acesse a pasta
cd Portfolio_Terminal

# Crie e ative o ambiente virtual
python -m venv venv
source venv/Scripts/activate  # Windows
source venv/bin/activate       # Linux/Mac

# Instale as dependências
pip install flask flask-cors

# Rode o servidor Flask
python app.py

# Abra o site pelo Live Server no VS Code
# ou acesse http://127.0.0.1:5500
```

## `$ status do projeto`
```
→ Atividade 1 ✅ front-end estático
→ Atividade 2 ✅ back-end Flask + CRUD completo + painel admin
→ Atividade 3 ✅ Node.js + Express + Prisma + MySQL
```

## `$ tree`
> Estrutura de arquivos e pastas do projeto — como o código está organizado no repositório.

```
Portfolio-Terminal/
├── server/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   ├── index.js
│   ├── package.json
│   ├── prisma.config.ts
│   └── tsconfig.json
├── css/
│   └── style.css
├── imagem/
│   ├── imagens/
│   │   └── CERTIFICADOS/
│   └── logos/
├── js/
│   ├── admin-cursos.js
│   ├── admin-formacao.js
│   ├── admin-projetos.js
│   ├── admin-skills.js
│   ├── admin.js
│   ├── cursos.js
│   ├── formacao.js
│   ├── projetos.js
│   ├── script.js
│   └── skills.js
├── .env
├── .gitignore
├── index.html
├── README.md
└── ROTEIRO.md
```
## `$ roteiro`
Instruções detalhadas para demonstração do CRUD via Thunder Client e MySQL Workbench disponíveis em [`ROTEIRO.md`](./ROTEIRO.md).

## `$ ./contact`
> Canais para entrar em contato ou acompanhar meu trabalho.

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/costa-wagner/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Costa-Wagner)
  
</div>

## `$ status`

```
→ Em constante aprendizagem...
```

---

<div align="center">

`WGCosta · Desenvolvido com 🔥 e </>`

</div>