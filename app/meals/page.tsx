"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Utensils } from "lucide-react"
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


interface Meal {
    id: string
    name: string
    foods: string
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber?: number
    sugar?: number
    sodium?: number
    createdAt: string
}

export default function MealsPage() {
    const [meals, setMeals] = useState<Meal[]>([])
    const [loading, setLoading] = useState(true)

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
        fetchMeals()
    }, [])

    const fetchMeals = async () => {
        try {
            const response = await fetch("/api/meals")
            if (response.ok) {
                const data = await response.json()
                setMeals(data)
            } else {
                toast.error("Failed to load meals")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading meals...</p>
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
                            <h1 className="text-3xl font-bold text-gray-900">My Meals</h1>
                            <p className="text-gray-600">Track your nutrition intake</p>
                        </div>
                    </div>

                    {meals.length === 0 ? (
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-center">
                                    <Utensils className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold mb-2">No meals logged yet</h3>
                                    <p className="text-gray-600 mb-4">Generate your personalized meal plans to get started</p>
                                    <Button onClick={() => (window.location.href = "/fitness")}>Go to Dashboard</Button>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {meals.map((meal) => {
                                const foods = JSON.parse(meal.foods || "[]")

                                return (
                                    <Card key={meal.id}>
                                        <CardHeader>
                                            <CardTitle className="flex items-center justify-between">
                                                {meal.name}
                                                <Badge variant="secondary">{meal.calories} cal</Badge>
                                            </CardTitle>
                                            <CardDescription>{new Date(meal.createdAt).toLocaleDateString()}</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                {/* Macros */}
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

                                                {/* Foods */}
                                                <div>
                                                    <h4 className="font-medium mb-2">Foods:</h4>
                                                    <ul className="text-sm text-gray-600 space-y-1">
                                                        {foods.map((food: string, index: number) => (
                                                            <li key={index} className="flex items-center">
                                                                <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                                                                {food}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Additional nutrients */}
                                                {(meal.fiber || meal.sugar || meal.sodium) && (
                                                    <div className="pt-2 border-t">
                                                        <div className="grid grid-cols-3 gap-2 text-xs text-gray-600">
                                                            {meal.fiber && (
                                                                <div className="text-center">
                                                                    <div className="font-medium">{meal.fiber}g</div>
                                                                    <div>Fiber</div>
                                                                </div>
                                                            )}
                                                            {meal.sugar && (
                                                                <div className="text-center">
                                                                    <div className="font-medium">{meal.sugar}g</div>
                                                                    <div>Sugar</div>
                                                                </div>
                                                            )}
                                                            {meal.sodium && (
                                                                <div className="text-center">
                                                                    <div className="font-medium">{meal.sodium}mg</div>
                                                                    <div>Sodium</div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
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
