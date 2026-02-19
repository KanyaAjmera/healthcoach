import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Drumstick, ChevronRight, Clock, Flame, Apple, Coffee, Utensils, Moon, Check, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface NutritionScreenProps {
  onComplete?: () => void;
}

type DietType = "veg" | "nonveg" | null;

interface Meal {
  name: string;
  calories: number;
  protein: string;
  time: string;
  items: string[];
}

interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  snack: Meal;
  dinner: Meal;
}

const vegMealPlan: MealPlan = {
  breakfast: {
    name: "Power Breakfast",
    calories: 450,
    protein: "18g",
    time: "7:00 - 8:00 AM",
    items: ["Oatmeal with almonds & banana", "Greek yogurt parfait", "Green smoothie", "Whole grain toast with avocado"]
  },
  lunch: {
    name: "Balanced Lunch",
    calories: 550,
    protein: "22g",
    time: "12:30 - 1:30 PM",
    items: ["Quinoa Buddha bowl", "Mixed vegetable curry", "Brown rice", "Lentil soup", "Fresh salad"]
  },
  snack: {
    name: "Energy Snack",
    calories: 200,
    protein: "8g",
    time: "4:00 - 5:00 PM",
    items: ["Mixed nuts & seeds", "Fruit with nut butter", "Protein smoothie", "Hummus with veggies"]
  },
  dinner: {
    name: "Light Dinner",
    calories: 400,
    protein: "16g",
    time: "7:00 - 8:00 PM",
    items: ["Paneer tikka", "Vegetable stir-fry", "Multigrain roti", "Dal tadka", "Cucumber raita"]
  }
};

const nonVegMealPlan: MealPlan = {
  breakfast: {
    name: "Protein Breakfast",
    calories: 500,
    protein: "35g",
    time: "7:00 - 8:00 AM",
    items: ["Scrambled eggs with vegetables", "Grilled chicken sausage", "Whole wheat toast", "Greek yogurt", "Fresh fruit"]
  },
  lunch: {
    name: "Power Lunch",
    calories: 600,
    protein: "45g",
    time: "12:30 - 1:30 PM",
    items: ["Grilled chicken breast", "Brown rice", "Steamed broccoli", "Mixed salad", "Fish curry (alternate days)"]
  },
  snack: {
    name: "Protein Snack",
    calories: 250,
    protein: "20g",
    time: "4:00 - 5:00 PM",
    items: ["Boiled eggs", "Chicken wrap", "Protein shake", "Tuna salad crackers"]
  },
  dinner: {
    name: "Lean Dinner",
    calories: 450,
    protein: "38g",
    time: "7:00 - 8:00 PM",
    items: ["Grilled salmon/fish", "Chicken tikka", "Vegetable soup", "Quinoa salad", "Steamed vegetables"]
  }
};

const MealCard = ({ meal, icon: Icon, delay }: { meal: Meal; icon: React.ElementType; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <Card className="p-4 bg-card/50 border-border/50 hover:bg-card/80 transition-colors">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-primary/20">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">{meal.name}</h4>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {meal.time}
            </span>
          </div>
          <div className="flex gap-4 mb-3 text-sm">
            <span className="flex items-center gap-1 text-primary">
              <Flame className="w-3 h-3" />
              {meal.calories} cal
            </span>
            <span className="text-muted-foreground">
              Protein: {meal.protein}
            </span>
          </div>
          <div className="space-y-1">
            {meal.items.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-3 h-3 text-secondary" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  </motion.div>
);

export function NutritionScreen({ onComplete }: NutritionScreenProps) {
  const [selectedDiet, setSelectedDiet] = useState<DietType>(null);
  const [showPlan, setShowPlan] = useState(false);

  const handleDietSelect = (diet: DietType) => {
    setSelectedDiet(diet);
    setTimeout(() => setShowPlan(true), 300);
  };

  const mealPlan = selectedDiet === "veg" ? vegMealPlan : nonVegMealPlan;
  const totalCalories = selectedDiet ? 
    mealPlan.breakfast.calories + mealPlan.lunch.calories + mealPlan.snack.calories + mealPlan.dinner.calories : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground font-heading mb-2">
            Nutrition Plan
          </h1>
          <p className="text-muted-foreground">
            Choose your dietary preference for a personalized meal plan
          </p>
        </motion.div>

        {/* Diet Selection */}
        <AnimatePresence mode="wait">
          {!showPlan ? (
            <motion.div
              key="selection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid md:grid-cols-2 gap-6 mb-8"
            >
              {/* Vegetarian Option */}
              <motion.button
                onClick={() => handleDietSelect("veg")}
                className={`relative p-8 rounded-2xl border-2 transition-all text-left ${
                  selectedDiet === "veg" 
                    ? "border-secondary bg-secondary/10" 
                    : "border-border/50 bg-card/30 hover:border-secondary/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-4 rounded-xl bg-secondary/20">
                    <Leaf className="w-8 h-8 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Vegetarian</h3>
                    <p className="text-sm text-muted-foreground">Plant-based nutrition</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  A balanced vegetarian diet rich in proteins, fiber, and essential nutrients 
                  from plant sources, dairy, and legumes.
                </p>
                <div className="flex items-center text-secondary text-sm font-medium">
                  View meal plan
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.button>

              {/* Non-Vegetarian Option */}
              <motion.button
                onClick={() => handleDietSelect("nonveg")}
                className={`relative p-8 rounded-2xl border-2 transition-all text-left ${
                  selectedDiet === "nonveg" 
                    ? "border-primary bg-primary/10" 
                    : "border-border/50 bg-card/30 hover:border-primary/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-4 rounded-xl bg-primary/20">
                    <Drumstick className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Non-Vegetarian</h3>
                    <p className="text-sm text-muted-foreground">High protein diet</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  A protein-rich diet including lean meats, fish, and eggs for optimal 
                  muscle building and recovery.
                </p>
                <div className="flex items-center text-primary text-sm font-medium">
                  View meal plan
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="plan"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Selected Diet Header */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-between mb-6"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${selectedDiet === "veg" ? "bg-secondary/20" : "bg-primary/20"}`}>
                    {selectedDiet === "veg" ? (
                      <Leaf className="w-6 h-6 text-secondary" />
                    ) : (
                      <Drumstick className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {selectedDiet === "veg" ? "Vegetarian" : "Non-Vegetarian"} Plan
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Daily intake: ~{totalCalories} calories
                    </p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setShowPlan(false);
                    setSelectedDiet(null);
                  }}
                >
                  Change
                </Button>
              </motion.div>

              {/* Meal Plan Cards */}
              <div className="space-y-4">
                <MealCard meal={mealPlan.breakfast} icon={Coffee} delay={0.1} />
                <MealCard meal={mealPlan.lunch} icon={Utensils} delay={0.2} />
                <MealCard meal={mealPlan.snack} icon={Apple} delay={0.3} />
                <MealCard meal={mealPlan.dinner} icon={Moon} delay={0.4} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
