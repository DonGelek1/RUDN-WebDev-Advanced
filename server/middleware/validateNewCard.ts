import type { NextFunction, Request, Response } from 'express'

export function validateNewCard(req: Request, res: Response, next: NextFunction) {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  if (!title) {
    res.status(400).json({ error: 'Введите название карточки' })
    return
  }
  req.body.title = title
  next()
}
