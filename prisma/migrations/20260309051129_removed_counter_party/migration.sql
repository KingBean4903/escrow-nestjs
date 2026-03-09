/*
  Warnings:

  - You are about to drop the column `counterpartyId` on the `Escrow` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Escrow_counterpartyId_idx";

-- AlterTable
ALTER TABLE "Escrow" DROP COLUMN "counterpartyId";

-- CreateIndex
CREATE INDEX "Escrow_buyerId_idx" ON "Escrow"("buyerId");
