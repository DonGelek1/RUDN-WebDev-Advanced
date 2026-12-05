import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import * as cards from './services/cards.service.ts'

const app = express()
app.use(express.json())


app.get('/cards', async (_req, res) => {
  res.json(await cards.listCards())
})

app.post('/cards', async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  if (!title) {
    res.status(400).json({ error: 'Введите название карточки' })
    return
  }
  res.status(201).json(await cards.createCard(title))
})

app.delete('/cards/:id', async (req, res) => {
  if (!(await cards.deleteCard(req.params.id))) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  res.sendStatus(204)
})

app.use((_req, res) => {
  res.status(404).json({ error: 'Адрес не найден' })
})

app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    next(err)
    return
  }
  if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
    res.status(400).json({ error: 'Некорректный JSON' })
    return
  }
  res.status(500).json({ error: 'Ошибка сервера' })
})

app.listen(3001, () => {
  console.log('Сервер запущен на http://localhost:3001')
})
