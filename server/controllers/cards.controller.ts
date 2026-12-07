import type { Request, Response } from 'express'
import * as cards from '../services/cards.service.ts'

export async function listCards(_req: Request, res: Response) {
  res.json(await cards.listCards())
}

export async function createCard(req: Request, res: Response) {
  res.status(201).json(await cards.createCard(req.body.title))
}

export async function deleteCard(req: Request<{ id: string }>, res: Response) {
  if (!(await cards.deleteCard(req.params.id))) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  res.sendStatus(204)
}

export async function setCardDone(req: Request<{ id: string }>, res: Response) {
  const card = await cards.setCardDone(req.params.id, req.body.isDone)
  if (!card) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  res.json(card)
}
