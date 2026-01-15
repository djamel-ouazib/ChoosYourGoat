export type Vote = {
    slug: string
    image1: {
        name: string
        src: string
        votes: number
    }
    image2: {
        name: string
        src: string
        votes: number
    }
}

export type voteList = {
    id: number
    slug: string
    image1Name: string
    image1Src: string
    image1Votes: number
    image2Name: string
    image2Src: string
    image2Votes: number
}
