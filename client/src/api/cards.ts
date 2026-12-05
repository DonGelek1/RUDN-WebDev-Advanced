import type { Card } from '../types/card'

const url = '/api/cards'

export async function fetchCards(): Promise<Card[]> {
  const response = await fetch(url)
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
