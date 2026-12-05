import { Router } from 'express'
import * as cards from '../controllers/cards.controller.ts'

export const cardsRouter = Router()

cardsRouter.get('/', cards.listCards)
cardsRouter.post('/', cards.createCard)
cardsRouter.delete('/:id', cards.deleteCard)
