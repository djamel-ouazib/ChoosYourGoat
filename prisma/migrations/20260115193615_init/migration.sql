-- CreateTable
CREATE TABLE "Vote" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "image1Name" TEXT NOT NULL,
    "image1Src" TEXT NOT NULL,
    "image1Votes" INTEGER NOT NULL DEFAULT 0,
    "image2Name" TEXT NOT NULL,
    "image2Src" TEXT NOT NULL,
    "image2Votes" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Vote_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Vote_slug_key" ON "Vote"("slug");
