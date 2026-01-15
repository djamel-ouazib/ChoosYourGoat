import postgres from 'postgres'

declare global {
    var sql: ReturnType<typeof postgres> | undefined
}

// Neon exige SSL
export const sql =
    global.sql ??
    postgres(process.env.POSTGRES_URL!, {
        ssl: 'require',
        max: 1, // serverless friendly
    })

if (process.env.NODE_ENV !== 'production') global.sql = sql
