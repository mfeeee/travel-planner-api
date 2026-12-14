/*
  Warnings:

  - You are about to drop the column `countryCode` on the `trips` table. All the data in the column will be lost.
  - You are about to alter the column `currency` on the `trips` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(10)`.
  - Added the required column `country_code` to the `trips` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `trips` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "trips_countryCode_idx";

-- AlterTable
ALTER TABLE "trips" DROP COLUMN "countryCode",
ADD COLUMN     "country_code" VARCHAR(2) NOT NULL,
ADD COLUMN     "user_id" TEXT NOT NULL,
ALTER COLUMN "currency" SET DATA TYPE VARCHAR(10);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "trips_user_id_idx" ON "trips"("user_id");

-- CreateIndex
CREATE INDEX "trips_country_code_idx" ON "trips"("country_code");

-- AddForeignKey
ALTER TABLE "trips" ADD CONSTRAINT "trips_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
