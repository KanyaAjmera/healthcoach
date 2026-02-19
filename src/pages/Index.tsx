import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AuthScreen } from "@/components/screens/AuthScreen";
import { WelcomeAnimationScreen } from "@/components/screens/WelcomeAnimationScreen";
import { NutritionScreen } from "@/components/screens/NutritionScreen";
import { OnboardingScreen } from "@/components/screens/OnboardingScreen";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { WeeklyPlanScreen } from "@/components/screens/WeeklyPlanScreen";
import { DailyCheckInScreen } from "@/components/screens/DailyCheckInScreen";
import { FailureReasoningScreen } from "@/components/screens/FailureReasoningScreen";
import { PlanAdaptationScreen } from "@/components/screens/PlanAdaptationScreen";
import { ProgressScreen } from "@/components/screens/ProgressScreen";
import { CoachScreen } from "@/components/screens/CoachScreen";
import { ProfileScreen } from "@/components/screens/ProfileScreen";
import { BottomNav } from "@/components/layout/BottomNav";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

type Screen = 
  | "auth"
  | "welcome"
  | "onboarding"
  | "home"
  | "plan"
  | "nutrition"
  | "checkin"
  | "failure"
  | "adaptation"
  | "progress"
  | "coach"
  | "profile";

const Index = () => {
  const { user, isLoading, signOut } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>("auth");
  const [activeTab, setActiveTab] = useState("home");
  const [isOnboarded, setIsOnboarded] = useState(false);

  // Check if user has completed onboarding
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('fitness_goal')
          .eq('user_id', user.id)
          .maybeSingle();
        
        if (profile?.fitness_goal) {
          setIsOnboarded(true);
          setCurrentScreen("home");
        } else {
          // New user - show welcome animation
          setCurrentScreen("welcome");
        }
      } else {
        setCurrentScreen("auth");
        setIsOnboarded(false);
      }
    };

    if (!isLoading) {
      checkOnboardingStatus();
    }
  }, [user, isLoading]);

  const handleLogin = () => {
    // Auth state change will handle navigation
  };

  const handleSignUp = () => {
    // Auth state change will handle navigation
  };

  const handleWelcomeComplete = () => {
    setCurrentScreen("onboarding");
  };

  const handleOnboardingComplete = async () => {
    setIsOnboarded(true);
    setCurrentScreen("home");
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    switch (tab) {
      case "home":
        setCurrentScreen("home");
        break;
      case "plan":
        setCurrentScreen("plan");
        break;
      case "nutrition":
        setCurrentScreen("nutrition");
        break;
      case "checkin":
        setCurrentScreen("checkin");
        break;
      case "progress":
        setCurrentScreen("progress");
        break;
      case "coach":
        setCurrentScreen("coach");
        break;
      case "profile":
        setCurrentScreen("profile");
        break;
    }
  };

  const handleCheckInComplete = (completed: boolean, energy: string) => {
    if (!completed) {
      setCurrentScreen("failure");
    } else {
      setCurrentScreen("home");
    }
  };

  const handleFailureReasonContinue = (reason: string) => {
    setCurrentScreen("adaptation");
  };

  const handlePlanAccepted = () => {
    setCurrentScreen("home");
    setActiveTab("home");
  };

  const handleLogout = async () => {
    await signOut();
    setIsOnboarded(false);
    setCurrentScreen("auth");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-foreground">Loading...</div>
      </div>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "auth":
        return <AuthScreen onLogin={handleLogin} onSignUp={handleSignUp} />;
      case "welcome":
        return <WelcomeAnimationScreen onComplete={handleWelcomeComplete} />;
      case "onboarding":
        return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      case "home":
        return (
          <HomeScreen
            onStartWorkout={() => setCurrentScreen("checkin")}
            onViewPlan={() => {
              setCurrentScreen("plan");
              setActiveTab("plan");
            }}
          />
        );
      case "plan":
        return <WeeklyPlanScreen />;
      case "nutrition":
        return <NutritionScreen onComplete={() => {}} />;
      case "checkin":
        return <DailyCheckInScreen onComplete={handleCheckInComplete} />;
      case "failure":
        return <FailureReasoningScreen onContinue={handleFailureReasonContinue} />;
      case "adaptation":
        return <PlanAdaptationScreen onAccept={handlePlanAccepted} />;
      case "progress":
        return <ProgressScreen />;
      case "coach":
        return <CoachScreen />;
      case "profile":
        return <ProfileScreen onLogout={handleLogout} />;
      default:
        return <HomeScreen onStartWorkout={() => {}} onViewPlan={() => {}} />;
    }
  };

  const showBottomNav = user && isOnboarded && 
    !["auth", "welcome", "onboarding"].includes(currentScreen);

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {showBottomNav && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
};

export default Index;
