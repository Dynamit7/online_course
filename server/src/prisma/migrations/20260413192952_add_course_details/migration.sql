-- AlterTable
ALTER TABLE "Course" ADD COLUMN     "program" TEXT,
ADD COLUMN     "schedule" TEXT,
ADD COLUMN     "teacherId" INTEGER;

-- AddForeignKey
ALTER TABLE "Course" ADD CONSTRAINT "Course_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "Teacher"("id") ON DELETE SET NULL ON UPDATE CASCADE;
