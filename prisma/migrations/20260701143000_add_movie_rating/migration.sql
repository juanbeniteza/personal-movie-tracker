-- CreateEnum
CREATE TYPE "Rating" AS ENUM ('LOVE', 'LIKE', 'MEH', 'HATE');

-- AlterTable
ALTER TABLE "MovieWatch" ADD COLUMN "rating" "Rating";
