import { useState, useRef, useCallback } from "react";
import { LifeBuoy } from "lucide-react";

interface SOSButtonProps {
  onActivate: () => void;
}

const SOSButton = ({ onActivate }: SOSButtonProps) => {
  const [isPressed, setIsPressed] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);
  const holdDuration = 2000; // 2 seconds to activate

  const startPress = useCallback(() => {
    setIsPressed(true);
    setProgress(0);

    // Progress animation
    const startTime = Date.now();
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / holdDuration) * 100, 100);
      setProgress(newProgress);
    }, 16);

    // Activation timer
    timerRef.current = setTimeout(() => {
      onActivate();
      navigator.vibrate?.([200, 100, 200, 100, 400]);
      cancelPress();
    }, holdDuration);
  }, [onActivate]);

  const cancelPress = useCallback(() => {
    setIsPressed(false);
    setProgress(0);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (progressRef.current) {
      clearInterval(progressRef.current);
      progressRef.current = null;
    }
  }, []);

  return (
    <div className="relative w-full">
      {/* Pulsing background ring */}
      <div 
        className={`absolute inset-0 sos-gradient rounded-3xl opacity-30 ${
          isPressed ? "" : "pulse-ring"
        }`}
      />
      
      {/* Main SOS Button */}
      <button
        onMouseDown={startPress}
        onMouseUp={cancelPress}
        onMouseLeave={cancelPress}
        onTouchStart={startPress}
        onTouchEnd={cancelPress}
        className={`
          relative w-full py-10 px-6 sos-gradient rounded-3xl
          flex flex-col items-center justify-center gap-3
          shadow-sos transition-all duration-200
          ${isPressed ? "scale-[0.98] shadow-lg" : "hover:scale-[1.01]"}
          focus:outline-none focus:ring-4 focus:ring-primary/30
        `}
        aria-label="Emergency SOS - Press and hold for 2 seconds"
      >
        {/* Progress ring when pressed */}
        {isPressed && (
          <svg 
            className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)]"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
            />
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${progress * 3.01} 301`}
              transform="rotate(-90 50 50)"
              className="transition-all duration-75"
            />
          </svg>
        )}

        <div className="relative z-10 flex flex-col items-center">
          <LifeBuoy 
            className="w-16 h-16 text-primary-foreground mb-2" 
            strokeWidth={1.5}
          />
          <span className="text-elder-2xl font-bold text-primary-foreground tracking-tight">
            HELP!
          </span>
          <span className="text-elder-sm text-primary-foreground/90 mt-1">
            Press & Hold for 2 seconds
          </span>
        </div>
      </button>
    </div>
  );
};

export default SOSButton;
