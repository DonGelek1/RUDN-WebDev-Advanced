import type { Card } from '../types/card.ts'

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

export async function listCards() {
  return cards
}

export async function createCard(title: string) {
  const card: Card = { id: String(nextId++), title, isDone: false }
  cards.push(card)
  return card
}

export async function deleteCard(id: string) {
  const index = cards.findIndex(card => card.id === id)
  if (index === -1) return false
  cards.splice(index, 1)
  return true
}

export async function setCardDone(id: string, isDone: boolean) {
  const card = cards.find(item => item.id === id)
  if (card) card.isDone = isDone
  return card
}
