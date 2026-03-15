import pkg from 'pg'
const { Pool } = pkg

export const pool = new Pool({
  host: '127.0.0.1',
  user: 'postgres',
  password: '@TL@$UN1',
  database: 'surocho',
  port: 5432
})