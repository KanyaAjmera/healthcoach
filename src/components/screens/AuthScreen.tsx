import { SmokeyBackground, LoginForm } from "@/components/ui/login-form";

interface AuthScreenProps {
  onLogin: () => void;
  onSignUp: () => void;
}

export function AuthScreen({ onLogin, onSignUp }: AuthScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <SmokeyBackground color="#0EA5E9" backdropBlurAmount="md" />
      
      {/* App branding */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20">
        <h1 className="text-2xl font-bold text-white font-heading tracking-tight">
          HealthMate
        </h1>
        <p className="text-white/60 text-sm text-center">AI Fitness Coach</p>
      </div>

      <LoginForm onLogin={onLogin} onSignUp={onSignUp} />
    </div>
  );
}
