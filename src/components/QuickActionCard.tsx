import { LucideIcon } from "lucide-react";

interface QuickActionCardProps {
  icon: LucideIcon;
  label: string;
  sublabel?: string;
  onClick: () => void;
  variant?: "default" | "coral";
}

const QuickActionCard = ({ 
  icon: Icon, 
  label, 
  sublabel,
  onClick, 
  variant = "default" 
}: QuickActionCardProps) => {
  return (
    <button
      onClick={onClick}
      className={`
        touch-target w-full p-5 rounded-2xl
        flex flex-col items-center justify-center gap-2
        transition-all duration-200
        focus:outline-none focus:ring-4 focus:ring-accent/30
        active:scale-[0.98]
        ${variant === "coral" 
          ? "coral-soft-bg hover:coral-medium-bg" 
          : "bg-card hover:bg-muted border border-border/50 shadow-soft"
        }
      `}
    >
      <div className={`
        w-14 h-14 rounded-xl flex items-center justify-center
        ${variant === "coral" 
          ? "bg-primary/10" 
          : "bg-accent/10"
        }
      `}>
        <Icon className={`
          w-7 h-7
          ${variant === "coral" 
            ? "text-primary" 
            : "text-accent"
          }
        `} />
      </div>
      <span className="text-elder-base font-semibold text-foreground text-center">
        {label}
      </span>
      {sublabel && (
        <span className="text-elder-sm text-muted-foreground text-center -mt-1">
          {sublabel}
        </span>
      )}
    </button>
  );
};

export default QuickActionCard;
