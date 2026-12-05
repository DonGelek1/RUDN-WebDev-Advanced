import * as cards from '../repositories/cards.repository.ts'

const CURRENT_USER_ID = 1

export async function listCards() {
  return cards.listCards()
}

export async function createCard(title: string) {
  return cards.createCard(title, CURRENT_USER_ID)
}

export async function deleteCard(id: string | number) {
  return cards.deleteCard(Number(id))
}

export async function setCardDone(id: string | number, isDone: boolean) {
  return cards.setCardDone(Number(id), isDone)
}
