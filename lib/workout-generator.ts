// Workout plan generation

export interface WorkoutPlan {
  name: string
  type: string
  duration: number
  exercises: Exercise[]
}

export interface Exercise {
  name: string
  sets?: number
  reps?: string
  duration?: number
  rest?: number
}

export function generateWorkoutPlan(
  fitnessGoal: string,
  workoutPreference: string,
  workoutDays: number,
  activityLevel: string,
): WorkoutPlan[] {
  const plans: WorkoutPlan[] = []

  if (fitnessGoal === "weight_loss") {
    plans.push({
      name: "Cardio Fat Burn",
      type: "cardio",
      duration: 30,
      exercises: [
        { name: "Warm-up Walk", duration: 5 },
        { name: "High Intensity Intervals", duration: 20 },
        { name: "Cool-down Stretch", duration: 5 },
      ],
    })
  }

  if (fitnessGoal === "muscle_gain") {
    plans.push({
      name: "Strength Training",
      type: "strength",
      duration: 45,
      exercises: [
        { name: "Push-ups", sets: 3, reps: "8-12", rest: 60 },
        { name: "Squats", sets: 3, reps: "10-15", rest: 60 },
        { name: "Plank", sets: 3, duration: 30, rest: 30 },
      ],
    })
  }

  if (workoutPreference === "home") {
    plans.push({
      name: "Home Bodyweight Circuit",
      type: "circuit",
      duration: 25,
      exercises: [
        { name: "Jumping Jacks", sets: 3, reps: "30 seconds", rest: 30 },
        { name: "Burpees", sets: 3, reps: "5-10", rest: 45 },
        { name: "Mountain Climbers", sets: 3, reps: "20", rest: 30 },
      ],
    })
  }

  return plans.slice(0, workoutDays)
}
