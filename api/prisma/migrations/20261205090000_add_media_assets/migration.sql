CREATE TABLE "MediaAsset" (
  "id" TEXT NOT NULL,
  "ownerId" INTEGER NOT NULL,
  "publicId" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "purpose" TEXT NOT NULL,
  "resourceType" TEXT NOT NULL,
  "format" TEXT NOT NULL,
  "bytes" INTEGER NOT NULL,
  "width" INTEGER,
  "height" INTEGER,
  "duration" DOUBLE PRECISION,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "MediaAsset_publicId_key" ON "MediaAsset"("publicId");
CREATE UNIQUE INDEX "MediaAsset_url_key" ON "MediaAsset"("url");
CREATE INDEX "MediaAsset_ownerId_purpose_idx" ON "MediaAsset"("ownerId", "purpose");
ALTER TABLE "MediaAsset" ADD CONSTRAINT "MediaAsset_ownerId_fkey"
  FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
