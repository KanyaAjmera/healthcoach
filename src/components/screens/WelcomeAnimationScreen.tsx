import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Sparkles, ArrowRight, Dumbbell, Heart, Zap, Target } from "lucide-react";

interface WelcomeAnimationScreenProps {
  onComplete: () => void;
}

export function WelcomeAnimationScreen({ onComplete }: WelcomeAnimationScreenProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Spotlight 
        className="-top-40 left-0 md:left-60 md:-top-20" 
        fill="hsl(199 89% 48%)" 
      />
      
      <div className="relative z-10 flex flex-col lg:flex-row h-screen">
        {/* Left content */}
        <div className="flex-1 flex flex-col justify-center p-8 lg:p-16">
          <AnimatePresence>
            {showContent && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-xl"
              >
                <motion.div 
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Welcome to HealthMate</span>
                </motion.div>

                <motion.h1 
                  className="text-4xl lg:text-6xl font-bold text-foreground mb-6 font-heading"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Your AI-Powered
                  <span className="text-gradient block">Fitness Journey</span>
                  Starts Here
                </motion.h1>

                <motion.p 
                  className="text-lg text-muted-foreground mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Personalized workouts, smart nutrition plans, and AI coaching 
                  designed just for you. Let's build the healthiest version of yourself.
                </motion.p>

                <motion.button
                  onClick={onComplete}
                  className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold hover:opacity-90 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right content - Animated Icons */}
        <div className="flex-1 relative hidden lg:flex items-center justify-center">
          <div className="relative w-80 h-80">
            {/* Central Glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full blur-3xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Orbiting Icons */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ 
                rotate: 360,
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformOrigin: "50% 200px" }}
            >
              <div className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg">
                <Dumbbell className="w-8 h-8 text-primary" />
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2"
              animate={{ 
                rotate: 360,
              }}
              transition={{ 
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformOrigin: "-100px 50%" }}
            >
              <div className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg">
                <Heart className="w-8 h-8 text-destructive" />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
              animate={{ 
                rotate: -360,
              }}
              transition={{ 
                duration: 22,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformOrigin: "50% -100px" }}
            >
              <div className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg">
                <Zap className="w-8 h-8 text-warning" />
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2"
              animate={{ 
                rotate: -360,
              }}
              transition={{ 
                duration: 18,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformOrigin: "200px 50%" }}
            >
              <div className="p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg">
                <Target className="w-8 h-8 text-secondary" />
              </div>
            </motion.div>

            {/* Center Icon */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ 
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="p-8 rounded-3xl bg-gradient-to-br from-primary to-secondary shadow-xl">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Animation */}
        <div className="absolute top-20 right-4 lg:hidden">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border border-border/30">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
