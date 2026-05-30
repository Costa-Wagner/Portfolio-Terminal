const express = require('express')
const cors = require('cors')
const { PrismaClient } = require('@prisma/client')
require('dotenv').config()

const app = express()
const prisma = new PrismaClient()

app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500'] }))
app.use(express.json())

// ========================= FORMAÇÃO =========================
app.get('/formacao', async (req, res) => {
  const dados = await prisma.formacao.findMany()
  res.json(dados)
})

app.post('/formacao', async (req, res) => {
  const novo = await prisma.formacao.create({ data: req.body })
  res.status(201).json(novo)
})

app.put('/formacao/:id', async (req, res) => {
  const atualizado = await prisma.formacao.update({
    where: { id: Number(req.params.id) },
    data: req.body
  })
  res.json(atualizado)
})

app.delete('/formacao/:id', async (req, res) => {
  await prisma.formacao.delete({ where: { id: Number(req.params.id) } })
  res.json({ mensagem: 'Formação removida.' })
})

// ========================= CURSOS =========================
app.get('/cursos', async (req, res) => {
  const dados = await prisma.curso.findMany()
  res.json(dados)
})

app.post('/cursos', async (req, res) => {
  const novo = await prisma.curso.create({ data: req.body })
  res.status(201).json(novo)
})

app.put('/cursos/:id', async (req, res) => {
  const atualizado = await prisma.curso.update({
    where: { id: Number(req.params.id) },
    data: req.body
  })
  res.json(atualizado)
})

app.delete('/cursos/:id', async (req, res) => {
  await prisma.curso.delete({ where: { id: Number(req.params.id) } })
  res.json({ mensagem: 'Curso removido.' })
})

// ========================= SKILLS =========================
app.get('/skills', async (req, res) => {
  const dados = await prisma.skill.findMany()
  res.json(dados)
})

app.post('/skills', async (req, res) => {
  const novo = await prisma.skill.create({ data: req.body })
  res.status(201).json(novo)
})

app.put('/skills/:id', async (req, res) => {
  const atualizado = await prisma.skill.update({
    where: { id: Number(req.params.id) },
    data: req.body
  })
  res.json(atualizado)
})

app.delete('/skills/:id', async (req, res) => {
  await prisma.skill.delete({ where: { id: Number(req.params.id) } })
  res.json({ mensagem: 'Skill removida.' })
})

// ========================= PROJETOS =========================
app.get('/projetos', async (req, res) => {
  const dados = await prisma.projeto.findMany()
  res.json(dados)
})

app.post('/projetos', async (req, res) => {
  const novo = await prisma.projeto.create({ data: req.body })
  res.status(201).json(novo)
})

app.put('/projetos/:id', async (req, res) => {
  const atualizado = await prisma.projeto.update({
    where: { id: Number(req.params.id) },
    data: req.body
  })
  res.json(atualizado)
})

app.delete('/projetos/:id', async (req, res) => {
  await prisma.projeto.delete({ where: { id: Number(req.params.id) } })
  res.json({ mensagem: 'Projeto removido.' })
})

// ========================= ADMIN LOGIN =========================
app.post('/admin/login', async (req, res) => {
  const { senha } = req.body
  if (senha === process.env.ADMIN_SENHA) {
    res.json({ sucesso: true })
  } else {
    res.status(401).json({ sucesso: false })
  }
})

// ========================= START =========================
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})