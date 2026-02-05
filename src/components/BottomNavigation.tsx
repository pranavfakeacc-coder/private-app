import { Home, Pill, HeartPulse, Users } from "lucide-react";

type Tab = "home" | "meds" | "health" | "contacts";

interface BottomNavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs = [
  { id: "home" as Tab, label: "Home", icon: Home },
  { id: "meds" as Tab, label: "Meds", icon: Pill },
  { id: "health" as Tab, label: "Health", icon: HeartPulse },
  { id: "contacts" as Tab, label: "Contacts", icon: Users },
];

const BottomNavigation = ({ activeTab, onTabChange }: BottomNavigationProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 shadow-soft safe-area-bottom">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  touch-target flex flex-col items-center justify-center gap-1 px-4 py-2
                  rounded-2xl transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-accent/30
                  ${isActive 
                    ? "bg-accent/10" 
                    : "hover:bg-muted"
                  }
                `}
                aria-label={tab.label}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon 
                  className={`
                    w-7 h-7 transition-colors
                    ${isActive 
                      ? "text-accent" 
                      : "text-muted-foreground"
                    }
                  `}
                />
                <span className={`
                  text-elder-sm font-medium transition-colors
                  ${isActive 
                    ? "text-accent" 
                    : "text-muted-foreground"
                  }
                `}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavigation;
