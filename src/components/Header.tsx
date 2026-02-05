import { User } from "lucide-react";
import FallDetectionStatus from "./FallDetectionStatus";

interface HeaderProps {
  userName: string;
  fallDetectionActive: boolean;
}

const Header = ({ userName, fallDetectionActive }: HeaderProps) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <header className="mb-6">
      {/* Fall Detection Status Bar */}
      <div className="flex justify-center mb-4">
        <FallDetectionStatus isActive={fallDetectionActive} />
      </div>

      {/* Greeting */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full coral-soft-bg flex items-center justify-center">
          <User className="w-7 h-7 text-secondary-foreground" />
        </div>
        <div>
          <p className="text-elder-sm text-muted-foreground">{getGreeting()},</p>
          <h1 className="text-elder-xl font-bold text-foreground">{userName}</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
