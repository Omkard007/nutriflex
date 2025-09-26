"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Edit, Activity, Utensils, Target } from "lucide-react"
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs"
interface UserData {
  id: string
  name: string
  age: number
  weight: number
  height: number
  gender: string
  fitnessGoal: string
  activityLevel: string
  workoutPreference: string
  workoutDays: number
  mealsPerDay: number
  dietaryRestrictions: string[]
  bmi?: number
  bmr?: number
  tdee?: number
  targetCalories?: number
  targetProtein?: number
  targetCarbs?: number
  targetFat?: number
  currentWorkoutPlan?: string
  currentDietPlan?: string
}

interface WorkoutPlan {
  name: string
  type: string
  duration: number
  exercises: Array<{
    name: string
    sets?: number
    reps?: string
    duration?: number
    rest?: number
  }>
}

interface MealPlan {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  foods: string[]
}

export default function FitnessPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [workoutPlans, setWorkoutPlans] = useState<WorkoutPlan[]>([])
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const navItems = [
    {
      name: "Features",
      link: "#features",
    },
    {
      name: "Pricing",
      link: "#pricing",
    },
    {
      name: "Contact",
      link: "#contact",
    },
    {
      name: "Fitness",
      link: "#fitness",
    }
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch("/api/user")
      if (response.ok) {
        const data = await response.json()
        setUserData(data)

        // Check if BMI, BMR, TDEE are calculated
        if (!data.bmi || !data.bmr || !data.tdee) {
          toast.error("Please complete your profile first")
          router.push("/onboarding")
          return
        }

        // Parse existing plans if available
        if (data.currentWorkoutPlan) {
          setWorkoutPlans(JSON.parse(data.currentWorkoutPlan))
        }
        if (data.currentDietPlan) {
          setMealPlans(JSON.parse(data.currentDietPlan))
        }
      } else {
        toast.error("Please complete your profile first")
        router.push("/onboarding")
      }
    } catch (error) {
      toast.error("Failed to load user data")
      router.push("/onboarding")
    } finally {
      setLoading(false)
    }
  }

  const generatePlans = async () => {
    if (!userData) return

    setGenerating(true)
    try {
      const response = await fetch("/api/generate-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: userData.id }),
      })

      if (response.ok) {
        const { workoutPlans: newWorkoutPlans, mealPlans: newMealPlans } = await response.json()
        setWorkoutPlans(newWorkoutPlans)
        setMealPlans(newMealPlans)
        toast.success("Plans generated successfully!")
      } else {
        toast.error("Failed to generate plans")
      }
    } catch (error) {
      toast.error("An error occurred")
    } finally {
      setGenerating(false)
    }
  }

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "bg-blue-500" }
    if (bmi < 25) return { category: "Normal", color: "bg-green-500" }
    if (bmi < 30) return { category: "Overweight", color: "bg-yellow-500" }
    return { category: "Obese", color: "bg-red-500" }
  }

  if (loading) {
    return (
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your fitness dashboard...</p>
        </div>
      </div>
    )
  }

  if (!userData) return null

  const bmiInfo = userData.bmi ? getBMICategory(userData.bmi) : null

  return (
    <>
      <ClerkProvider>
        <Navbar>
          {/* Desktop Navigation */}
          <NavBody >
            <NavbarLogo />
            <NavItems items={navItems} />
            <div className="flex items-center gap-4 ">
              <SignedOut>
                <SignInButton><NavbarButton variant="secondary">Login</NavbarButton></SignInButton>
                <SignUpButton><NavbarButton variant="primary">SignUp</NavbarButton></SignUpButton>
              </SignedOut>
              <SignedIn>
                <UserButton/>
              </SignedIn>
            </div>
          </NavBody>
   
          {/* Mobile Navigation */}
          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </MobileNavHeader>
   
            <MobileNavMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            >
              {navItems.map((item, idx) => (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative text-neutral-600 dark:text-neutral-300"
                >
                  <span className="block">{item.name}</span>
                </a>
              ))}
              <div className="flex w-full flex-col gap-4">
               <SignedOut>
                <SignInButton>
                <NavbarButton
                  onClick={() => setIsMobileMenuOpen(false)}
                  variant="primary"
                  className="w-full"
                >
                  Login
                </NavbarButton>
                </SignInButton>
                <SignUpButton>
                <NavbarButton
                  onClick={() => setIsMobileMenuOpen(false)}
                  variant="primary"
                  className="w-full"
                >
                  SignUp
                </NavbarButton>
                </SignUpButton>
               </SignedOut>
                <SignedIn>
                <UserButton />
              </SignedIn>
              </div>
            </MobileNavMenu>
          </MobileNav>
        </Navbar>
      </ClerkProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {userData.name}!</h1>
              <p className="text-gray-600">Your personalized fitness dashboard</p>
            </div>
            <Button onClick={() => router.push("/onboarding")} variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* Health Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">BMI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userData.bmi?.toFixed(1)}</div>
                {bmiInfo && <Badge className={`${bmiInfo.color} text-white mt-1`}>{bmiInfo.category}</Badge>}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">BMR</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userData.bmr?.toFixed(0)}</div>
                <p className="text-xs text-gray-500">calories/day</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">TDEE</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userData.tdee?.toFixed(0)}</div>
                <p className="text-xs text-gray-500">calories/day</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Target Calories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userData.targetCalories?.toFixed(0)}</div>
                <p className="text-xs text-gray-500">for {userData.fitnessGoal.replace("_", " ")}</p>
              </CardContent>
            </Card>
          </div>

          {/* Generate Plans Button */}
          {(!workoutPlans.length || !mealPlans.length) && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Ready to start your fitness journey?</h3>
                  <p className="text-gray-600 mb-4">Generate personalized workout and meal plans based on your profile</p>
                  <Button onClick={generatePlans} disabled={generating} size="lg">
                    {generating ? "Generating Plans..." : "Generate My Plans"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Plans Tabs */}
          {(workoutPlans.length > 0 || mealPlans.length > 0) && (
            <Tabs defaultValue="workouts" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="workouts" className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Workout Plans
                </TabsTrigger>
                <TabsTrigger value="meals" className="flex items-center gap-2">
                  <Utensils className="w-4 h-4" />
                  Meal Plans
                </TabsTrigger>
              </TabsList>

              <TabsContent value="workouts" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Your Workout Plans</h2>
                  <Button onClick={generatePlans} disabled={generating} variant="outline">
                    {generating ? "Regenerating..." : "Regenerate Plans"}
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {workoutPlans.map((plan, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          {plan.name}
                          <Badge variant="secondary">{plan.type}</Badge>
                        </CardTitle>
                        <CardDescription>{plan.duration} minutes</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {plan.exercises.map((exercise, exerciseIndex) => (
                            <div key={exerciseIndex} className="border-l-2 border-blue-200 pl-3">
                              <h4 className="font-medium">{exercise.name}</h4>
                              <div className="text-sm text-gray-600">
                                {exercise.sets && exercise.reps && (
                                  <span>
                                    {exercise.sets} sets × {exercise.reps}
                                  </span>
                                )}
                                {exercise.duration && <span>{exercise.duration} seconds</span>}
                                {exercise.rest && <span className="ml-2">• Rest: {exercise.rest}s</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="meals" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Your Meal Plans</h2>
                  <Button onClick={generatePlans} disabled={generating} variant="outline">
                    {generating ? "Regenerating..." : "Regenerate Plans"}
                  </Button>
                </div>

                {/* Macro Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Daily Macro Targets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{userData.targetProtein}g</div>
                        <div className="text-sm text-gray-600">Protein</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{userData.targetCarbs}g</div>
                        <div className="text-sm text-gray-600">Carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">{userData.targetFat}g</div>
                        <div className="text-sm text-gray-600">Fat</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mealPlans.map((meal, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>{meal.name}</CardTitle>
                        <CardDescription>{meal.calories} calories</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="grid grid-cols-3 gap-2 text-sm">
                            <div className="text-center">
                              <div className="font-medium text-blue-600">{meal.protein}g</div>
                              <div className="text-gray-500">Protein</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium text-green-600">{meal.carbs}g</div>
                              <div className="text-gray-500">Carbs</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium text-orange-600">{meal.fat}g</div>
                              <div className="text-gray-500">Fat</div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-2">Suggested Foods:</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {meal.foods.map((food, foodIndex) => (
                                <li key={foodIndex} className="flex items-center">
                                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                                  {food}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
    </>
  )
}
