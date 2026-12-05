import express from 'express'

const app = express()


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

app.get('/cards', (_req, res) => {
  res.json(cards)
})

app.listen(3001, () => {
  console.log('Сервер запущен на http://localhost:3001')
})
