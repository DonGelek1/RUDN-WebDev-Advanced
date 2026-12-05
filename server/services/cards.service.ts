import * as cards from '../repositories/cards.repository.ts'

export async function listCards(hideDone = false) {
  return cards.listCards(hideDone)
}

export async function createCard(title: string, ownerId: number) {
  return cards.createCard(title, ownerId)
}

export async function deleteCard(id: number) {
  return cards.deleteCard(id)
}

export async function setCardDone(id: number, isDone: boolean) {
  return cards.setCardDone(id, isDone)
}
