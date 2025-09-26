import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { generateWorkoutPlan } from "@/lib/workout-generator"
import { generateDietPlan } from "@/lib/diet-generator"
import { auth } from "@clerk/nextjs/server";


export async function POST(request: NextRequest) {
  try {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

    // Fetch user data
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Validate required fields
    if (
      !user.fitnessGoal ||
      !user.workoutPreference ||
      !user.workoutDays ||
      !user.activityLevel ||
      !user.mealsPerDay ||
      !user.targetCalories ||
      !user.targetProtein ||
      !user.targetCarbs ||
      !user.targetFat
    ) {
      return NextResponse.json({ error: "Incomplete user profile" }, { status: 400 })
    }

    // Generate workout plans
    const workoutPlans = generateWorkoutPlan(
      user.fitnessGoal,
      user.workoutPreference,
      user.workoutDays,
      user.activityLevel,
    )

    // Generate meal plans
    const mealPlans = generateDietPlan(
      user.targetCalories,
      user.targetProtein,
      user.targetCarbs,
      user.targetFat,
      user.mealsPerDay,
      user.dietaryRestrictions,
    )

    // Save plans to database
    const updatedUser = await prisma.user.update({
      where: { clerkId: userId },
      data: {
        currentWorkoutPlan: JSON.stringify(workoutPlans),
        currentDietPlan: JSON.stringify(mealPlans),
      },
    })

    // Also create individual workout and meal records for tracking
    for (const plan of workoutPlans) {
      await prisma.workout.create({
        data: {
          userId: user.id,
          name: plan.name,
          type: plan.type,
          duration: plan.duration,
          exercises: JSON.stringify(plan.exercises),
          completed: false,
        },
      })
    }

    for (const meal of mealPlans) {
      await prisma.meal.create({
        data: {
          userId: user.id,
          name: meal.name,
          foods: JSON.stringify(meal.foods),
          calories: meal.calories,
          protein: meal.protein,
          carbs: meal.carbs,
          fat: meal.fat,
        },
      })
    }

    return NextResponse.json({
      workoutPlans,
      mealPlans,
      message: "Plans generated successfully",
    })
  } catch (error) {
    console.error("Error generating plans:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
