-- CreateEnum
CREATE TYPE "Hemisphere" AS ENUM ('NORTH', 'SOUTH');

-- CreateEnum
CREATE TYPE "Season" AS ENUM ('SUMMER', 'AUTUMN', 'WINTER', 'SPRING');

-- CreateTable
CREATE TABLE "trips" (
    "id" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "countryCode" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "currency" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "hemisphere" "Hemisphere" NOT NULL,
    "season" "Season" NOT NULL,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "trips_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "trips_countryCode_idx" ON "trips"("countryCode");

-- CreateIndex
CREATE INDEX "trips_season_idx" ON "trips"("season");

-- CreateIndex
CREATE INDEX "trips_start_date_idx" ON "trips"("start_date");
