# ROTEIRO DE DEMONSTRAÇÃO — ATIVIDADE 3

# MÉTODO HTTP (CRUD)

| CRUD | Método | O que faz
|---|---|---
|**C** reate | **POST**   | CRIA um novo registro
|**R** ead   | **GET**    | LISTA os registros
|**U** pdate | **PUT**    | EDITA um registro existente
|**D** elete | **DELETE** | REMOVE um registro

## 1. Iniciar o servidor Node.js

```bash
cd Portfolio-Terminal/server
node index.js
```

- Servidor sobe em `http://localhost:3000`
- Conectado ao banco MySQL via Prisma ORM

## 2. Abrir o site

- No VSCode clicar em **Go Live** (barra inferior direita)
- Site abre em `http://127.0.0.1:5500`
- Verificar que formação, cursos, skills e projetos carregam dinamicamente do banco de dados

## DEMONSTRAÇÃO DE CRUD POR `THUNDER CLIENT`

## 3. GET

- Método: `GET`
- URL: `http://localhost:3000/projetos`
- Clicar em **Send**
- ✅ Retorna lista de projetos em JSON persistidos no MySQL

## 4. POST

- Método: `POST`
- URL: `http://localhost:3000/projetos`
- Aba **Body → JSON:**

```json
{
  "nome": "Projeto Teste",
  "data": "abr/2026",
  "descricao": "Projeto criado via POST.",
  "semestre": "2º sem. · FATEC",
  "categoria": "academico",
  "tecnologias": ["HTML", "CSS"],
  "link": "https://github.com",
  "github": "https://github.com"
}
```
- Clicar em **Send**
- ✅ Retorna projeto criado com status 201 e persistido no banco

## 5. PUT

- Método: `PUT`
- URL: `http://localhost:3000/projetos/1`
- Aba **Body → JSON:**

```json
{
  "nome": "Projeto Atualizado",
  "descricao": "Descrição atualizada via PUT."
}
```

- Clicar em **Send**
- ✅ Retorna projeto atualizado e salvo no banco

## 6. DELETE

- Método: `DELETE`
- URL: `http://localhost:3000/projetos/3`
- Clicar em **Send**
- ✅ Retorna mensagem de sucesso e registro removido do banco

## 7. Demonstrar painel admin no site

- Acessar Admin com senha
- Navegar entre Formação, Cursos, Skills e Projetos
- Itens já cadastrados aparecem para edição/remoção
- Formulário permite adicionar novos registros e cancelar edição

## 8. DEMONSTRAÇÃO DE CRUD POR `MySQL Workbench`

### INSERT (Create)
```sql
USE portfolio_db;

INSERT INTO projeto (nome, data, descricao, semestre, categoria, tecnologias, link, github)
VALUES ('Novo Projeto', 'mai/2026', 'Inserido direto no banco.', '2º sem. · FATEC', 'academico', '["HTML","CSS"]', 'https://github.com', 'https://github.com');
```
- ✅ Recarregar o site — projeto aparece automaticamente

### SELECT (Read)
```sql
SELECT * FROM projeto;
```
- ✅ Retorna todos os registros persistidos

### UPDATE (Update)
```sql
UPDATE projeto SET nome = 'Projeto Atualizado', descricao = 'Atualizado via Workbench.' WHERE id = 5;
```
- ✅ Recarregar o site — alteração refletida

### DELETE (Delete)
```sql
DELETE FROM projeto WHERE id = 5;
```
- ✅ Recarregar o site — projeto removido

> **Observação:** Os dados são persistidos no banco MySQL via Prisma ORM. Reiniciar o servidor não perde os dados. Alterações feitas diretamente no Workbench refletem imediatamente no site após recarregar.