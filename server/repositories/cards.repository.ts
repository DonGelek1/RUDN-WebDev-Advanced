import type { Card } from '../types/card.ts'
import { pool } from '../db/pool.ts'

type CardRow = { id: number; title: string; is_done: boolean; owner_id: number }

function cardFromRow(row: CardRow): Card {
  return { id: String(row.id), title: row.title, isDone: row.is_done }
}

export async function listCards(hideDone = false): Promise<Card[]> {
  const result = hideDone
    ? await pool.query<CardRow>(
        'SELECT id, title, is_done, owner_id FROM cards WHERE is_done = $1 ORDER BY id', [false]
      )
    : await pool.query<CardRow>('SELECT id, title, is_done, owner_id FROM cards ORDER BY id')
  return result.rows.map(cardFromRow)
}

export async function createCard(title: string, ownerId: number): Promise<Card> {
  const result = await pool.query<CardRow>(
    'INSERT INTO cards (title, owner_id) VALUES ($1, $2) RETURNING id, title, is_done, owner_id',
    [title, ownerId]
  )
  return cardFromRow(result.rows[0])
}

export async function deleteCard(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM cards WHERE id = $1', [id])
  return result.rowCount === 1
}

export async function setCardDone(id: number, isDone: boolean): Promise<Card | undefined> {
  const result = await pool.query<CardRow>(
    'UPDATE cards SET is_done = $2 WHERE id = $1 RETURNING id, title, is_done, owner_id',
    [id, isDone]
  )
  if (result.rows[0]) return cardFromRow(result.rows[0])
}
