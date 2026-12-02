-- AlterTable
ALTER TABLE "Inquiry" ADD COLUMN     "ipHash" TEXT;

-- CreateIndex
CREATE INDEX "Inquiry_ipHash_createdAt_idx" ON "Inquiry"("ipHash", "createdAt");
