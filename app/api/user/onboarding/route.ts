import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@clerk/nextjs/server'

interface OnboardingData {
  name: string
  email?: string
  age: string
  gender: string
  height: string
  weight: string
  fitnessGoal: string
  activityLevel: string
  workoutPreference: string
  workoutDaysPerWeek: string
  mealsPerDay: string
}

interface CalculatedMacros {
  targetProtein: number
  targetCarbs: number
  targetFat: number
}

// Helper function to calculate BMI
function calculateBMI(weight: number, height: number): number {
  // height in cm, weight in kg
  const heightInM = height / 100
  return weight / (heightInM * heightInM)
}

// Helper function to calculate BMR (Basal Metabolic Rate)
function calculateBMR(weight: number, height: number, age: number, gender: string): number {
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
  } else {
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
  }
}

// Helper function to calculate TDEE (Total Daily Energy Expenditure)
function calculateTDEE(bmr: number, activityLevel: string): number {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extremely_active: 1.9
  }
  return bmr * (multipliers[activityLevel] || 1.2)
}

// Helper function to calculate target calories based on fitness goal
function calculateTargetCalories(tdee: number, fitnessGoal: string): number {
  switch (fitnessGoal) {
    case 'weight_loss':
      return tdee - 500 // 500 calorie deficit
    case 'muscle_gain':
      return tdee + 300 // 300 calorie surplus
    case 'maintenance':
      return tdee
    case 'endurance':
      return tdee + 200 // Slight surplus for endurance
    default:
      return tdee
  }
}

// Helper function to calculate macros
function calculateMacros(targetCalories: number, fitnessGoal: string): CalculatedMacros {
  let proteinPercent: number, carbsPercent: number, fatPercent: number

  switch (fitnessGoal) {
    case 'weight_loss':
      proteinPercent = 0.35
      carbsPercent = 0.35
      fatPercent = 0.30
      break
    case 'muscle_gain':
      proteinPercent = 0.30
      carbsPercent = 0.45
      fatPercent = 0.25
      break
    case 'endurance':
      proteinPercent = 0.20
      carbsPercent = 0.60
      fatPercent = 0.20
      break
    default: // maintenance
      proteinPercent = 0.25
      carbsPercent = 0.45
      fatPercent = 0.30
  }

  return {
    targetProtein: (targetCalories * proteinPercent) / 4, // 4 calories per gram
    targetCarbs: (targetCalories * carbsPercent) / 4,     // 4 calories per gram
    targetFat: (targetCalories * fatPercent) / 9          // 9 calories per gram
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body: OnboardingData = await request.json()
    const {
      name,
      email,
      age,
      gender,
      height,
      weight,
      fitnessGoal,
      activityLevel,
      workoutPreference,
      workoutDaysPerWeek,
      mealsPerDay 
    } = body

    // Validate required fields
    if (!name || !age || !gender || !height || !weight || !fitnessGoal || !activityLevel || !workoutPreference || !workoutDaysPerWeek ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Convert string values to appropriate types
    const ageNum = parseInt(age)
    const heightNum = parseFloat(height)
    const weightNum = parseFloat(weight)
    const workoutDaysNum = parseInt(workoutDaysPerWeek)
    const mealsPerDayNum = mealsPerDay ? parseInt(mealsPerDay) : 3 // default to 3 if not provided
  

    // Validate converted values
    if (isNaN(ageNum) || isNaN(heightNum) || isNaN(weightNum) || isNaN(workoutDaysNum)) {
      return NextResponse.json({ error: 'Invalid numeric values provided' }, { status: 400 })
    }

    // Calculate health metrics
    const bmi = calculateBMI(weightNum, heightNum)
    const bmr = calculateBMR(weightNum, heightNum, ageNum, gender)
    const tdee = calculateTDEE(bmr, activityLevel)
    const targetCalories = calculateTargetCalories(tdee, fitnessGoal)
    const macros = calculateMacros(targetCalories, fitnessGoal)

    // Create or update user in database
    const user = await prisma.user.upsert({
      where: { clerkId: userId },
      update: {
        name,
        email: email || undefined, // Only update if provided
        age: ageNum,
        gender,
        height: heightNum,
        mealsPerDay: mealsPerDayNum, // default to 3 if not provided
        fitnessGoal,
        activityLevel,
        workoutPreference,
        workoutDays: workoutDaysNum,  
        bmi,
        bmr,
        tdee,
        targetCalories,
        targetProtein: macros.targetProtein,
        targetCarbs: macros.targetCarbs,
        targetFat: macros.targetFat,
        updatedAt: new Date()
      },
      create: {
        clerkId: userId,
        name,
        email: email || undefined,
        age: ageNum,
        gender,
        height: heightNum,
        weight: weightNum,
        mealsPerDay: mealsPerDayNum,
        fitnessGoal,
        activityLevel,
        workoutPreference,
        workoutDays: workoutDaysNum, 
        bmi,
        bmr,
        tdee,
        targetCalories,
        targetProtein: macros.targetProtein,
        targetCarbs: macros.targetCarbs,
        targetFat: macros.targetFat
      }
    })

    return NextResponse.json({ 
      message: 'Profile created successfully', 
      user: {
        id: user.id,
        name: user.name,
        bmi: user.bmi,
        mealsPerDay: user.mealsPerDay,
        targetCalories: user.targetCalories
      }
    })

  } catch (error) {
    console.error('Error creating user profile:', error)
    return NextResponse.json({ 
      error: 'Failed to create profile. Please try again.' 
    }, { status: 500 })
  }
}