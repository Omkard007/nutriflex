// Health calculation utilities

export interface UserMetrics {
  age: number
  weight: number // kg
  height: number // cm
  gender: "male" | "female"
  activityLevel: "sedentary" | "lightly_active" | "moderately_active" | "very_active" | "extremely_active"
}

export function calculateBMI(weight: number, height: number): number {
  // BMI = weight (kg) / (height (m))^2
  const heightInMeters = height / 100
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1))
}

export function calculateBMR(age: number, weight: number, height: number, gender: string): number {
  // Mifflin-St Jeor Equation
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161
  }
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const activityMultipliers = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extremely_active: 1.9,
  }

  return Math.round(bmr * (activityMultipliers[activityLevel as keyof typeof activityMultipliers] || 1.2))
}

export function calculateMacros(tdee: number, fitnessGoal: string) {
  let targetCalories = tdee

  // Adjust calories based on fitness goal
  switch (fitnessGoal) {
    case "weight_loss":
      targetCalories = tdee - 500 // 500 calorie deficit
      break
    case "muscle_gain":
      targetCalories = tdee + 300 // 300 calorie surplus
      break
    case "maintenance":
    default:
      targetCalories = tdee
      break
  }

  // Calculate macros (protein: 25%, carbs: 45%, fat: 30%)
  const targetProtein = Math.round((targetCalories * 0.25) / 4) // 4 calories per gram
  const targetCarbs = Math.round((targetCalories * 0.45) / 4)
  const targetFat = Math.round((targetCalories * 0.3) / 9) // 9 calories per gram

  return {
    targetCalories: Math.round(targetCalories),
    targetProtein,
    targetCarbs,
    targetFat,
  }
}
