import { pool } from './db/pool.ts'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { cardsRouter } from './routes/cards.routes.ts'

const app = express()
app.use(express.json())


app.use('/cards', cardsRouter)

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

const count = await pool.query('SELECT count(*) AS total FROM cards')
console.log('Карточек в базе:', count.rows[0].total)

app.listen(3001, () => {
  console.log('Сервер запущен на http://localhost:3001')
})
