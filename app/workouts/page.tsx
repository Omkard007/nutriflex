"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Play } from "lucide-react"
import { toast } from "sonner"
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
} from "@clerk/nextjs";

interface Workout {
    id: string
    name: string
    type: string
    duration: number
    calories?: number
    exercises: string
    notes?: string
    completed: boolean
    date: string
}

export default function WorkoutsPage() {
    const [workouts, setWorkouts] = useState<Workout[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchWorkouts()
    }, [])

    const fetchWorkouts = async () => {
        try {
            const response = await fetch("/api/workouts")
            if (response.ok) {
                const data = await response.json()
                setWorkouts(data)
            } else {
                toast.error("Failed to load workouts")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setLoading(false)
        }
    }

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
    const markCompleted = async (workoutId: string) => {
        try {
            const response = await fetch(`/api/workouts`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ completed: true }),
            })

            if (response.ok) {
                setWorkouts((prev) =>
                    prev.map((workout) => (workout.id === workoutId ? { ...workout, completed: true } : workout)),
                )
                toast.success("Workout completed!")
            }
        } catch (error) {
            toast.error("Failed to update workout")
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading workouts...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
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
                                <UserButton />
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
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Workouts</h1>
                            <p className="text-gray-600">Track your fitness progress</p>
                        </div>
                    </div>

                    {workouts.length === 0 ? (
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-center">
                                    <Play className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold mb-2">No workouts yet</h3>
                                    <p className="text-gray-600 mb-4">Generate your personalized workout plans to get started</p>
                                    <Button onClick={() => (window.location.href = "/fitness")}>Go to Dashboard</Button>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {workouts.map((workout) => {
                                const exercises = JSON.parse(workout.exercises || "[]")

                                return (
                                    <Card key={workout.id} className={workout.completed ? "opacity-75" : ""}>
                                        <CardHeader>
                                            <div className="flex items-center justify-between">
                                                <CardTitle className="flex items-center gap-2">
                                                    {workout.completed && <CheckCircle className="w-5 h-5 text-green-500" />}
                                                    {workout.name}
                                                </CardTitle>
                                                <Badge variant={workout.completed ? "secondary" : "default"}>{workout.type}</Badge>
                                            </div>
                                            <CardDescription className="flex items-center gap-4">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {workout.duration} min
                                                </span>
                                                {workout.calories && <span>{workout.calories} cal</span>}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-3">
                                                <div>
                                                    <h4 className="font-medium mb-2">Exercises:</h4>
                                                    <div className="space-y-2">
                                                        {exercises.map((exercise: any, index: number) => (
                                                            <div key={index} className="text-sm border-l-2 border-blue-200 pl-3">
                                                                <div className="font-medium">{exercise.name}</div>
                                                                <div className="text-gray-600">
                                                                    {exercise.sets && exercise.reps && (
                                                                        <span>
                                                                            {exercise.sets} sets × {exercise.reps}
                                                                        </span>
                                                                    )}
                                                                    {exercise.duration && <span>{exercise.duration} seconds</span>}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {workout.notes && (
                                                    <div>
                                                        <h4 className="font-medium mb-1">Notes:</h4>
                                                        <p className="text-sm text-gray-600">{workout.notes}</p>
                                                    </div>
                                                )}

                                                {!workout.completed && (
                                                    <Button onClick={() => markCompleted(workout.id)} className="w-full mt-4">
                                                        Mark as Completed
                                                    </Button>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
