// import { PrismaClient } from '@/app/generated/prisma/client'
import { PrismaClient } from '../generated/prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { neon } from '@neondatabase/serverless'

const globalForPrisma = global as unknown as {
    prisma: PrismaClient | undefined
}

const sql = neon(process.env.DATABASE_URL!)

const adapter = new PrismaNeon(sql)

const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter,
    })

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}

export default prisma
