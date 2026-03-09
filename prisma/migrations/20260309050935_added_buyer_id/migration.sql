/*
  Warnings:

  - Added the required column `buyerId` to the `Escrow` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Escrow" ADD COLUMN     "buyerId" TEXT NOT NULL;
