import { requireAuth } from '../middleware/requireAuth.ts'
import { Router } from 'express'
import * as cards from '../controllers/cards.controller.ts'
import { validateNewCard } from '../middleware/validateNewCard.ts'
import { validateDone } from '../middleware/validateDone.ts'

export const cardsRouter = Router()

cardsRouter.get('/', cards.listCards)
cardsRouter.post('/', requireAuth, validateNewCard, cards.createCard)
cardsRouter.delete('/:id', requireAuth, cards.deleteCard)
cardsRouter.patch('/:id', requireAuth, validateDone, cards.setCardDone)
