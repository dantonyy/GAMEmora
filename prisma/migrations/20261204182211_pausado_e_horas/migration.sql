-- CreateEnum
CREATE TYPE "PlaytimeSource" AS ENUM ('MANUAL', 'STEAM');

-- AlterEnum
ALTER TYPE "LibraryStatus" ADD VALUE 'PAUSED';

-- AlterTable
ALTER TABLE "library_entries" ADD COLUMN     "playtimeIsEstimate" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "playtimeSource" "PlaytimeSource" NOT NULL DEFAULT 'MANUAL',
ADD COLUMN     "timesCompleted" INTEGER NOT NULL DEFAULT 0;
