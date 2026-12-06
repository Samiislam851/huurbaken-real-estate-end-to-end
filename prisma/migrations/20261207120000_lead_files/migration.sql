
-- CreateEnum
CREATE TYPE "FileCategory" AS ENUM ('PHOTO', 'DOCUMENT', 'OTHER');

-- CreateTable
CREATE TABLE "lead_files" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "uploadedById" TEXT NOT NULL,
    "category" "FileCategory" NOT NULL,
    "storageKey" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "contentType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lead_files_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "lead_files_storageKey_key" ON "lead_files"("storageKey");

-- CreateIndex
CREATE INDEX "lead_files_leadId_category_idx" ON "lead_files"("leadId", "category");

-- CreateIndex
CREATE INDEX "lead_files_uploadedById_idx" ON "lead_files"("uploadedById");

-- AddForeignKey
ALTER TABLE "lead_files" ADD CONSTRAINT "lead_files_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lead_files" ADD CONSTRAINT "lead_files_uploadedById_fkey" FOREIGN KEY ("uploadedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Lead references (HB-<year>-<number>): numbers come from this sequence, so concurrent submissions never collide.
CREATE SEQUENCE IF NOT EXISTS "lead_reference_seq";
