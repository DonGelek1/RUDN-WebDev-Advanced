import type { Card } from '../types/card'

const url = '/api/cards'

export async function fetchCards(hideDone = false): Promise<Card[]> {
  const response = await fetch(hideDone ? url + '?hideDone=true' : url)
  if (!response.ok) throw new Error('Не удалось загрузить карточки')
  return response.json()
}

export async function createCard(title: string): Promise<Card> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, isDone: false }),
  })
  if (!response.ok) throw new Error('Не удалось добавить карточку')
  return response.json()
}

export async function deleteCard(id: Card['id']): Promise<void> {
  const response = await fetch(`${url}/${encodeURIComponent(id)}`, { method: 'DELETE' })
  if (!response.ok) throw new Error('Не удалось удалить карточку')
}

export async function setCardDone(id: Card['id'], isDone: boolean): Promise<Card> {
  const response = await fetch(`${url}/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isDone }),
  })
  if (!response.ok) throw new Error('Не удалось изменить отметку')
  return response.json()
}
