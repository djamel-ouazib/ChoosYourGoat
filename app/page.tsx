import Image from 'next/image'
import VotePanel from './ui/VotePanel'
import prisma from './lib/prisma'
export default async function Home() {
    const voteList = await prisma.vote.findMany()

    return (
        <div className="h-screen flex flex-col ">
            <div className=" flex flex-col mb-4 items-center justify-center">
                <h1 className="text-zinc-200 mb-2 text-center text-5xl font-extralight tracking-wide cursor-pointer hover:text-zinc-50 ">
                    Choose Your Goat {voteList[1].slug}
                </h1>
                <p className="text-center text-zinc-400 tracking-wider">
                    Who Is the Greatest Of All Time ?
                </p>
            </div>
            <div className="flex-5 flex ">
                <div className="flex-1 "></div>
                <div className="flex-2 ">
                    <VotePanel voteList={voteList} />
                </div>
                <div className="flex-1  "></div>
            </div>
            <div className="flex-1 "></div>
        </div>
    )
}
