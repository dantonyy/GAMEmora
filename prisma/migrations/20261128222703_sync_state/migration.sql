-- AlterTable
ALTER TABLE "games" ADD COLUMN     "igdbUpdatedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "sync_state" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sync_state_pkey" PRIMARY KEY ("key")
);
