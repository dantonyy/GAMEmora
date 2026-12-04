-- CreateTable
CREATE TABLE "favorite_games" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "gameId" INTEGER NOT NULL,
    "slot" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "favorite_games_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "favorite_games_gameId_idx" ON "favorite_games"("gameId");

-- CreateIndex
CREATE UNIQUE INDEX "favorite_games_userId_slot_key" ON "favorite_games"("userId", "slot");

-- AddForeignKey
ALTER TABLE "favorite_games" ADD CONSTRAINT "favorite_games_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "favorite_games" ADD CONSTRAINT "favorite_games_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "games"("id") ON DELETE CASCADE ON UPDATE CASCADE;
