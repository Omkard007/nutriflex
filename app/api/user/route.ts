import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { calculateBMI, calculateBMR, calculateTDEE, calculateMacros } from "@/lib/calculations"
import { auth } from "@clerk/nextjs/server";


export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Calculate health metrics
    const bmi = calculateBMI(data.weight, data.height)
    const bmr = calculateBMR(data.age, data.weight, data.height, data.gender)
    const tdee = calculateTDEE(bmr, data.activityLevel)
    const macros = calculateMacros(tdee, data.fitnessGoal)

    // Check if user exists
     const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    const userData = {
      clerkId: userId,
      name: data.name,
      email: data.email,
      age: data.age,
      weight: data.weight,
      height: data.height,
      gender: data.gender,
      fitnessGoal: data.fitnessGoal,
      activityLevel: data.activityLevel,
      workoutPreference: data.workoutPreference,
      workoutDays: data.workoutDays,
      mealsPerDay: data.mealsPerDay,
      dietaryRestrictions: data.dietaryRestrictions,
      bmi,
      bmr,
      tdee,
      targetCalories: macros.targetCalories,
      targetProtein: macros.targetProtein,
      targetCarbs: macros.targetCarbs,
      targetFat: macros.targetFat,
    }

    if (user) {
      // Update existing user
      user = await prisma.user.update({
        where: { clerkId: userId },
        data: userData,
      })
    } else {
      // Create new user
      user = await prisma.user.create({
        data: userData,
      })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Error saving user:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
