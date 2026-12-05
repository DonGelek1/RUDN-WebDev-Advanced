import express from 'express'

const app = express()
app.use(express.json())


type Card = {
  id: string
  title: string
  isDone: boolean
}

const cards: Card[] = [
  {
    "id": "1",
    "title": "Проверить макет доски",
    "isDone": true
  },
  {
    "id": "2",
    "title": "Подключить сервер",
    "isDone": false
  },
  {
    "id": "3",
    "title": "Проверить форму",
    "isDone": false
  }
]
let nextId = 4

app.get('/cards', (_req, res) => {
  res.json(cards)
})

app.post('/cards', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  if (!title) {
    res.status(400).json({ error: 'Введите название карточки' })
    return
  }
  const card: Card = { id: String(nextId++), title, isDone: false }
  cards.push(card)
  res.status(201).json(card)
})

app.delete('/cards/:id', (req, res) => {
  const index = cards.findIndex(card => card.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  cards.splice(index, 1)
  res.sendStatus(204)
})

app.listen(3001, () => {
  console.log('Сервер запущен на http://localhost:3001')
})
