import type { SessionUser } from '../types/user.ts'
import * as cards from '../repositories/cards.repository.ts'

export async function listCards(hideDone = false) {
  return cards.listCards(hideDone)
}

export async function createCard(title: string, ownerId: number) {
  return cards.createCard(title, ownerId)
}

async function checkOwner(id: number, user: SessionUser) {
  const owner = await cards.findOwner(id)
  if (owner === null) return 'missing'
  if (owner !== user.id && user.role !== 'moderator') return 'forbidden'
  return owner
}

export async function deleteCard(id: number, user: SessionUser) {
  const owner = await checkOwner(id, user)
  if (typeof owner !== 'number') return owner
  return await cards.deleteCard(id, owner) ? 'deleted' : 'missing'
}

export async function setCardDone(id: number, isDone: boolean, user: SessionUser) {
  const owner = await checkOwner(id, user)
  if (typeof owner !== 'number') return owner
  return await cards.setCardDone(id, isDone, owner) ?? 'missing'
}
