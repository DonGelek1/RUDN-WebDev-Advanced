import { readFile } from 'node:fs/promises'
import pg from 'pg'

if (!process.env.DATABASE_URL) throw new Error('Укажи DATABASE_URL в server/.env')

const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()
try {
  const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8')
  const seed = await readFile(new URL('./seed.sql', import.meta.url), 'utf8')
  await client.query('BEGIN')
  await client.query(schema)
  await client.query(seed)
  await client.query('COMMIT')
} catch (error) {
  await client.query('ROLLBACK')
  throw error
} finally {
  await client.end()
}
