// import { PrismaClient, Prisma } from '@/app/generated/prisma/client'
import { PrismaClient, Prisma } from '../app/generated/prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { neon } from '@neondatabase/serverless'
import 'dotenv/config'

const sql = neon(process.env.DATABASE_URL!)

const adapter = new PrismaNeon(sql)

const prisma = new PrismaClient({
    adapter,
})

const voteData: Prisma.VoteCreateInput[] = [
    {
        slug: 'messi-vs-ronaldo',
        image1Name: 'messi',
        image1Src: '/images/messii.jpg',
        image1Votes: 0,

        image2Name: 'cristiano Ronaldo',
        image2Src: '/images/cristianoRonaldo.jpg',
        image2Votes: 0,
    },
    {
        slug: 'OnePiece-vs-narutoShippuden',
        image1Name: 'OnePiece',
        image1Src: '/images/OnePiece.jpg',
        image1Votes: 0,

        image2Name: 'NarutoShippuden',
        image2Src: '/images/narutoShippuden.jpg',
        image2Votes: 0,
    },
]

export async function main() {
    for (const v of voteData) {
        await prisma.vote.create({ data: v })
    }
}

main()
