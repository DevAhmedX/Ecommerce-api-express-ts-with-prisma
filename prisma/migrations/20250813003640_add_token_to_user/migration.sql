-- AlterTable
ALTER TABLE "public"."users" ADD COLUMN     "token" TEXT,
ALTER COLUMN "updateAt" DROP DEFAULT;
