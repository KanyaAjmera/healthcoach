import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Battery, BatteryLow, BatteryMedium, BatteryFull, Sparkles } from "lucide-react";
import { AppLayout, Header } from "@/components/layout/AppLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DailyCheckInScreenProps {
  onComplete: (completed: boolean, energy: string) => void;
}

export function DailyCheckInScreen({ onComplete }: DailyCheckInScreenProps) {
  const [step, setStep] = useState<"workout" | "energy" | "done">("workout");
  const [workoutCompleted, setWorkoutCompleted] = useState<boolean | null>(null);
  const [energyLevel, setEnergyLevel] = useState<string | null>(null);

  const handleWorkoutResponse = (completed: boolean) => {
    setWorkoutCompleted(completed);
    setStep("energy");
  };

  const handleEnergyResponse = (energy: string) => {
    setEnergyLevel(energy);
    setStep("done");
    setTimeout(() => {
      onComplete(workoutCompleted!, energy);
    }, 1500);
  };

  const energyOptions = [
    { value: "low", label: "Low", icon: BatteryLow, color: "text-destructive" },
    { value: "medium", label: "Medium", icon: BatteryMedium, color: "text-warning" },
    { value: "high", label: "High", icon: BatteryFull, color: "text-success" },
  ];

  return (
    <AppLayout>
      <Header
        title="Daily Check-In"
        subtitle="Quick update for your AI coach"
      />

      <AnimatePresence mode="wait">
        {step === "workout" && (
          <motion.div
            key="workout"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <GlassCard className="p-6 text-center" hover={false}>
              <h2 className="text-xl font-display font-semibold text-foreground mb-2">
                Did you complete today's workout?
              </h2>
              <p className="text-sm text-muted-foreground">
                Active Recovery — 20 min
              </p>
            </GlassCard>

            <div className="grid grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleWorkoutResponse(true)}
                className="glass-card p-8 flex flex-col items-center gap-4 hover:border-success/50 transition-colors group"
              >
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center group-hover:bg-success/20 transition-colors">
                  <Check className="w-8 h-8 text-success" />
                </div>
                <span className="text-lg font-medium text-foreground">Yes!</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleWorkoutResponse(false)}
                className="glass-card p-8 flex flex-col items-center gap-4 hover:border-muted-foreground/30 transition-colors group"
              >
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center group-hover:bg-muted/80 transition-colors">
                  <X className="w-8 h-8 text-muted-foreground" />
                </div>
                <span className="text-lg font-medium text-foreground">Not today</span>
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === "energy" && (
          <motion.div
            key="energy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <GlassCard className="p-6 text-center" hover={false}>
              <h2 className="text-xl font-display font-semibold text-foreground mb-2">
                How's your energy today?
              </h2>
              <p className="text-sm text-muted-foreground">
                This helps me adapt your upcoming plan
              </p>
            </GlassCard>

            <div className="grid grid-cols-3 gap-3">
              {energyOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleEnergyResponse(option.value)}
                    className="glass-card p-6 flex flex-col items-center gap-3 hover:border-primary/30 transition-colors"
                  >
                    <Icon className={cn("w-8 h-8", option.color)} />
                    <span className="font-medium text-foreground">{option.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary mb-6"
            >
              <Sparkles className="w-10 h-10 text-primary-foreground" />
            </motion.div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-2">
              Thanks for checking in!
            </h2>
            <p className="text-muted-foreground">
              {workoutCompleted
                ? "Great job completing your workout today!"
                : "No worries — I'll adjust your plan accordingly."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}
