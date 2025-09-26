"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion";
import { WavyBackground } from "@/components/ui/wavy-background"
import { GridBeams } from "@/components/magicui/grid-beams"
import { Marquee } from "@/components/magicui/marquee";
import { cn } from "@/lib/utils";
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
  Activity,
  Target,
  TrendingUp,
  Users,
  Zap,
  Heart,
  Calculator,
  Dumbbell,
  Apple,
  BarChart3,
  CheckCircle,
} from "lucide-react"
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs"
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState("home")
  const [userProfile, setUserProfile] = useState<any>(null)

  const handleNavigation = (page: string) => {
    setCurrentPage(page)
  }
 const router = useRouter();
  const handleClickDashboard = () => {
    router.push('/onboarding');
  };
  const handleClickStart = () => {
    router.push('/fitness');
  };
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
const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane",
    username: "@jane",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James",
    username: "@james",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/james",
  },
];
 
const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);
 
const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
   return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

  
  return (
    <div>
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
      <div className="relative z-0 overflow-hidden">  
      <WavyBackground>
        <div className="px-4 py-10 md:py-20 ">
          <h1 className="relative p-3 z-10 mx-auto max-w-4xl text-center text-2xl font-bold md:text-4xl lg:text-8xl">
            {"Track Everything, Achieve Anything"
            .split(" ") 
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-lg font-normal"
        >
          NutriFlex gives you everything you need to monitor your fitness journey,
          Start tracking today.
        </motion.p>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button onClick={handleClickStart} className="w-60 transform rounded-lg bg-[#a78bfa] px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8b5cf6] dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Start now
          </button>
          <button onClick={handleClickDashboard} className="w-60 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
            Dashboard
          </button>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
            delay: 1.2,
          }}
        >
        </motion.div>
      </div>
  </WavyBackground>
  </div>
  <div className="relative z-10 w-[95%] h-[80vh] mx-auto ">
     <GridBeams
        gridSize={0}
        gridColor="#ffffff"
        rayCount={20}
        rayOpacity={0.55}
        raySpeed={1.5}
        rayLength="40vh"
        gridFadeStart={5}
        gridFadeEnd={90}
        className="h-full w-full rounded-4xl"
      >
      
        <div className=" relative max-w-7xl mx-auto">
          <div className="text-center mb-16 p-10">
            <h2 className="text-5xl font-bold mb-4 p-4 text-[#f7f3f9]">Everything You Need</h2>
            <p className="text-xl w-screen text-grey-200 max-w-2xl mx-auto">
              Comprehensive fitness tracking tools designed to help you reach your goals faster
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-[#ffffff] border-[#e9d8fd] hover:border-blue-600/20 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                  <Calculator className="w-6 h-6 text-blue-400" />
                </div>
                <CardTitle className="text-[#374151]">Smart Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Calculate BMI, BMR, and TDEE with precision. Get personalized caloric goals based on your fitness
                  objectives.
                </p>
              </CardContent>
            </Card>

            <Card className=" bg-[#ffffff] border-[#e9d8fd] hover:border-purple-600/50 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4">
                  <Dumbbell className="w-6 h-6 text-purple-400" />
                </div>
                <CardTitle className="text-[#374151]">Workout Library</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Access a comprehensive exercise database with detailed instructions and difficulty levels for every
                  fitness level.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[#ffffff] border-[#e9d8fd] hover:border-green-600/50 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                  <Apple className="w-6 h-6 text-green-400" />
                </div>
                <CardTitle className="text-[#374151]">Nutrition Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Log your meals and track macros with our extensive food database. Monitor calories, protein, carbs,
                  and more.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-[#ffffff] border-[#e9d8fd] hover:border-orange-600/50 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-orange-400" />
                </div>
                <CardTitle className="text-[#374151]">Progress Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Visualize your fitness journey with detailed charts and progress tracking. Celebrate every milestone
                  achieved.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      
      </GridBeams>
</div>
<div className=" z-10">
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">1000+</div>
              <div className="text-foreground">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">500+</div>
              <div className="text-foreground">Exercises Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">1M+</div>
              <div className="text-foreground">Workouts Completed</div>
            </div>
          </div>
        </div>
      </section>
</div>
      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-secondary-foreground">Why Choose FitTrack Pro?</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-secondary-foreground mb-1">No Personal Trainer Required</h3>
                    <p className="text-muted-foreground">
                      Get professional-level guidance and tracking without the cost of a personal trainer.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-secondary-foreground mb-1">Comprehensive Tracking</h3>
                    <p className="text-muted-foreground">
                      Monitor every aspect of your fitness journey from workouts to nutrition in one place.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-secondary-foreground mb-1">Personalized Experience</h3>
                    <p className="text-muted-foreground">
                      Tailored recommendations based on your goals, activity level, and preferences.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-secondary-foreground mb-1">Data-Driven Insights</h3>
                    <p className="text-muted-foreground">
                      Make informed decisions with detailed analytics and progress visualization.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl p-8 border border-slate-700">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">+15%</div>
                    <div className="text-sm text-slate-300">Avg. Strength Gain</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">-8%</div>
                    <div className="text-sm text-slate-300">Body Fat Reduction</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">+25%</div>
                    <div className="text-sm text-slate-300">Energy Levels</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">92%</div>
                    <div className="text-sm text-slate-300">Goal Achievement</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="relative p-8 flex w-full flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:20s]">
          {firstRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>

      <section className="py-20 px-6 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-secondary-foreground">Ready to Transform Your Fitness?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of users who have already started their fitness transformation with FitTrack Pro.
          </p>
          <Button
            size="lg"
            onClick={() => handleNavigation("onboarding")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-12 py-4"
          >
            <Target className="w-5 h-5 mr-2" />
            Start Your Fitness Journey Today
          </Button>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <NavbarLogo />
            </div>
          <p className="text-slate-400">
            © 2024 NutriFlex. Your complete fitness companion for tracking everything and achieving anything.
          </p>
        </div>
      </footer>
    </div>
   
  )
}


