'use client'
import Image from 'next/image'
import {
    messi,
    cr7,
    OnePiece,
    NarutoShippuden,
    PrisonBreak,
    BreakingBad,
    Pepsi,
    CocaCola,
    BurgerKing,
    Macdonalds,
    Adidas,
    Nike,
    Playstation,
    xbox,
    mercedes,
    bmw,
    BradPite,
    LeonardoDiCaprio,
    QuentinTarantino,
    ChristopherNolan,
    kaiCenat,
    ishowspeed,
    votesList,
    khabib,
    Conor,
} from '../lib/dataFolder'
import { useState } from 'react'
export default function VotePanel() {
    const [nextVote, setNextVote] = useState<number>(0)
    const [messiVote, setMessiVote] = useState<number>(0)
    const [next, setNext] = useState<string>('Next')
    const [show, setShow] = useState<boolean>(false)
    const handlVote = () => {
        setMessiVote((prev) => prev + 1)
        setShow(true)
    }
    const reset = () => {
        setMessiVote(0)
        if (show && nextVote < 10) {
            setNextVote((prev) => prev + 1)
        }
        setShow(false)
    }
    return (
        <div className="w-full h-full flex relatie">
            <div className="  flex-1 relative cursor-pointer  hover:opacity-80 transition">
                <Image
                    src={votesList[nextVote].image1.src}
                    alt={votesList[nextVote].slug}
                    fill
                    className="object-cover"
                />
                <div className=" flex flex-col  absolute top-3/4 left-1/2 -translate-x-1/3 -translate-y-1/5 ">
                    <button
                        className="text-black leading-1 mb-1 tracking-wide text-sm w-auto h-5 py-3 px-4 z-50 bg-white cursor-pointer "
                        onClick={() => handlVote()}
                    >
                        {votesList[nextVote].image1.name}
                    </button>
                    {show ? (
                        <div>
                            <div className="text-white  bg-black w-auto px-4 py-1">
                                <p className="text-center py-3 px-2">100%</p>
                            </div>
                            <div>
                                <p className="text-white -rotate-6 bg-black w-auto px-4 translate-y-1  ">
                                    ({messiVote}) numbers of votes
                                </p>
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>

            <div>
                <button
                    className="text-black leading-1  tracking-wide text-lg w-17.5 h-17.5 z-50 bg-white rounded-full flex items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 justify-center hover:bg-black hover:text-white cursor-pointer"
                    onClick={() => reset()}
                >
                    {' '}
                    {show ? next : 'Vs'}
                </button>
            </div>

            <div className="  flex-1 relative cursor-pointer  hover:opacity-80 transition">
                <Image
                    src={votesList[nextVote].image2.src}
                    alt="cr7"
                    fill
                    className="object-cover"
                />
                <div className=" flex flex-col absolute top-3/4 left-1/2 -translate-x-1/3 -translate-y-1/5 ">
                    <button
                        className="text-black  leading-1 mb-1 tracking-wide text-sm w-auto h-7 py-3 px-4 z-50 bg-white cursor-pointer "
                        onClick={() => handlVote()}
                    >
                        {votesList[nextVote].image2.name}
                    </button>
                    {show ? (
                        <div>
                            <div className="text-white  bg-black w-auto px-4 py-1">
                                <p className="text-center py-3 px-2">100%</p>
                            </div>
                            <div>
                                <p className="text-white -rotate-6 bg-black w-auto px-4 translate-y-1  ">
                                    ({votesList[nextVote].image2.votes}) numbers
                                    of votes
                                </p>
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    )
}
