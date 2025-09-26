// Diet plan generation

export interface MealPlan {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  foods: string[]
}

export function generateDietPlan(
  targetCalories: number,
  targetProtein: number,
  targetCarbs: number,
  targetFat: number,
  mealsPerDay: number,
  dietaryRestrictions: string[],
): MealPlan[] {
  const caloriesPerMeal = Math.round(targetCalories / mealsPerDay)
  const proteinPerMeal = Math.round(targetProtein / mealsPerDay)
  const carbsPerMeal = Math.round(targetCarbs / mealsPerDay)
  const fatPerMeal = Math.round(targetFat / mealsPerDay)

  const mealNames = ["Breakfast", "Lunch", "Dinner", "Snack 1", "Snack 2"]
  const meals: MealPlan[] = []

  for (let i = 0; i < mealsPerDay; i++) {
    const foods = generateFoodsForMeal(mealNames[i], dietaryRestrictions)

    meals.push({
      name: mealNames[i] || `Meal ${i + 1}`,
      calories: caloriesPerMeal,
      protein: proteinPerMeal,
      carbs: carbsPerMeal,
      fat: fatPerMeal,
      foods,
    })
  }

  return meals
}

function generateFoodsForMeal(mealName: string, restrictions: string[]): string[] {
  const breakfastFoods = ["Oatmeal with berries", "Greek yogurt", "Whole grain toast", "Eggs"]
  const lunchFoods = ["Grilled chicken salad", "Quinoa bowl", "Vegetable soup", "Brown rice"]
  const dinnerFoods = ["Baked salmon", "Sweet potato", "Steamed broccoli", "Lean beef"]
  const snackFoods = ["Apple with almond butter", "Protein shake", "Mixed nuts", "Greek yogurt"]

  let foods: string[] = []

  switch (mealName) {
    case "Breakfast":
      foods = breakfastFoods
      break
    case "Lunch":
      foods = lunchFoods
      break
    case "Dinner":
      foods = dinnerFoods
      break
    default:
      foods = snackFoods
      break
  }

  // Filter based on dietary restrictions
  if (restrictions.includes("vegetarian")) {
    foods = foods.filter((food) => !food.includes("chicken") && !food.includes("beef") && !food.includes("salmon"))
  }

  return foods.slice(0, 2) // Return 2 foods per meal
}
