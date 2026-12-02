-- CreateEnum
CREATE TYPE "InquiryStatus" AS ENUM ('NEW', 'ANSWERED', 'CONFIRMED');

-- CreateTable
CREATE TABLE "Inquiry" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "arrival" DATE NOT NULL,
    "departure" DATE NOT NULL,
    "guests" INTEGER NOT NULL,
    "message" TEXT,
    "estimatedPrice" INTEGER NOT NULL,
    "language" TEXT NOT NULL,
    "status" "InquiryStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Inquiry_status_createdAt_idx" ON "Inquiry"("status", "createdAt");
