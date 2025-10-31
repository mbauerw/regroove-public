-- AlterTable
ALTER TABLE "public"."users" ADD COLUMN     "spotifyScopes" TEXT[] DEFAULT ARRAY[]::TEXT[];
