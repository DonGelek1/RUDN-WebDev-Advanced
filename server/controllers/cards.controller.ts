import type { Request, Response } from 'express'
import * as cards from '../services/cards.service.ts'

function parseId(value: unknown): number | undefined {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return
  const id = Number(value)
  if (Number.isSafeInteger(id) && id <= 2147483647) return id
}

export async function listCards(_req: Request, res: Response) {
  res.json(await cards.listCards())
}

export async function createCard(req: Request, res: Response) {
  res.status(201).json(await cards.createCard(req.body.title.trim()))
}

export async function deleteCard(req: Request, res: Response) {
  const id = parseId(req.params.id)
  if (id === undefined) {
    res.status(400).json({ error: 'Некорректный номер карточки' })
    return
  }
  if (!await cards.deleteCard(id)) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  res.sendStatus(204)
}

export async function setCardDone(req: Request, res: Response) {
  const id = parseId(req.params.id)
  if (id === undefined) {
    res.status(400).json({ error: 'Некорректный номер карточки' })
    return
  }
  const card = await cards.setCardDone(id, req.body.isDone)
  if (!card) {
    res.status(404).json({ error: 'Карточка не найдена' })
    return
  }
  res.json(card)
}
