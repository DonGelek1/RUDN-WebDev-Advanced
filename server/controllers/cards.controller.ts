import type { Request, Response } from 'express'
import * as cards from '../services/cards.service.ts'

export async function listCards(_req: Request, res: Response) {
  res.json(await cards.listCards())
}

export async function createCard(req: Request, res: Response) {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  if (!title) {
    res.status(400).json({ error: 'Введите название карточки' })
    return
  }
  res.status(201).json(await cards.createCard(title))
}

export async function deleteCard(req: Request<{ id: string }>, res: Response) {
  if (!(await cards.deleteCard(req.params.id))) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  res.sendStatus(204)
}
