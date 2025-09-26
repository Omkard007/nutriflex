/*
  Warnings:

  - Added the required column `name` to the `Workout` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Meal" DROP CONSTRAINT "Meal_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."WeightLog" DROP CONSTRAINT "WeightLog_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Workout" DROP CONSTRAINT "Workout_userId_fkey";

-- AlterTable
ALTER TABLE "public"."Meal" ADD COLUMN     "fiber" DOUBLE PRECISION,
ADD COLUMN     "foods" TEXT,
ADD COLUMN     "sodium" DOUBLE PRECISION,
ADD COLUMN     "sugar" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "activityLevel" TEXT,
ADD COLUMN     "bmi" DOUBLE PRECISION,
ADD COLUMN     "bmr" DOUBLE PRECISION,
ADD COLUMN     "currentDietPlan" TEXT,
ADD COLUMN     "currentWorkoutPlan" TEXT,
ADD COLUMN     "dietaryRestrictions" TEXT[],
ADD COLUMN     "fitnessGoal" TEXT,
ADD COLUMN     "mealsPerDay" INTEGER,
ADD COLUMN     "onboardingCompleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "targetCalories" DOUBLE PRECISION,
ADD COLUMN     "targetCarbs" DOUBLE PRECISION,
ADD COLUMN     "targetFat" DOUBLE PRECISION,
ADD COLUMN     "targetProtein" DOUBLE PRECISION,
ADD COLUMN     "tdee" DOUBLE PRECISION,
ADD COLUMN     "workoutDays" INTEGER,
ADD COLUMN     "workoutPreference" TEXT;

-- AlterTable
ALTER TABLE "public"."WeightLog" ADD COLUMN     "notes" TEXT;

-- AlterTable
ALTER TABLE "public"."Workout" ADD COLUMN     "completed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "exercises" TEXT,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "notes" TEXT,
ALTER COLUMN "duration" DROP NOT NULL,
ALTER COLUMN "calories" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."WeightLog" ADD CONSTRAINT "WeightLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Workout" ADD CONSTRAINT "Workout_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Meal" ADD CONSTRAINT "Meal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
