/*
  Warnings:

  - A unique constraint covering the columns `[steamAppId]` on the table `games` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "ExternalProvider" AS ENUM ('STEAM');

-- AlterTable
ALTER TABLE "games" ADD COLUMN     "steamAppId" INTEGER;

-- CreateTable
CREATE TABLE "external_accounts" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "provider" "ExternalProvider" NOT NULL,
    "externalId" TEXT NOT NULL,
    "displayName" TEXT,
    "avatarUrl" TEXT,
    "lastSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "external_accounts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "external_accounts_userId_provider_key" ON "external_accounts"("userId", "provider");

-- CreateIndex
CREATE UNIQUE INDEX "external_accounts_provider_externalId_key" ON "external_accounts"("provider", "externalId");

-- CreateIndex
CREATE UNIQUE INDEX "games_steamAppId_key" ON "games"("steamAppId");

-- AddForeignKey
ALTER TABLE "external_accounts" ADD CONSTRAINT "external_accounts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
