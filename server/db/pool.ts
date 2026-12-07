import pg from 'pg'

const { Pool } = pg

if (!process.env.DATABASE_URL) {
  throw new Error('Укажи DATABASE_URL в server/.env')
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL })
