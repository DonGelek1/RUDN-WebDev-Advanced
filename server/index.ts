import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import * as cards from './controllers/cards.controller.ts'

const app = express()
app.use(express.json())


app.get('/cards', cards.listCards)
app.post('/cards', cards.createCard)
app.delete('/cards/:id', cards.deleteCard)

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
