import { useState, useEffect, useCallback } from "react";
import { AlertTriangle, Check } from "lucide-react";

interface FallAlertOverlayProps {
  isOpen: boolean;
  onDismiss: () => void;
  onEmergencyCall: () => void;
}

const FallAlertOverlay = ({ isOpen, onDismiss, onEmergencyCall }: FallAlertOverlayProps) => {
  const [countdown, setCountdown] = useState(15);
  const [isFlashing, setIsFlashing] = useState(true);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(15);
      return;
    }

    // Flash animation toggle
    const flashInterval = setInterval(() => {
      setIsFlashing(prev => !prev);
    }, 500);

    // Countdown
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          onEmergencyCall();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Vibration pattern
    navigator.vibrate?.([1000, 500, 1000, 500, 1000]);

    return () => {
      clearInterval(flashInterval);
      clearInterval(countdownInterval);
      navigator.vibrate?.(0);
    };
  }, [isOpen, onEmergencyCall]);

  const handleDismiss = useCallback(() => {
    navigator.vibrate?.(50);
    onDismiss();
  }, [onDismiss]);

  if (!isOpen) return null;

  return (
    <div 
      className={`
        fixed inset-0 z-50 flex flex-col items-center justify-center p-6
        transition-colors duration-300
        ${isFlashing ? "bg-warning" : "bg-warning/90"}
      `}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="fall-alert-title"
    >
      {/* Alert Icon */}
      <div className="animate-bounce mb-8">
        <AlertTriangle className="w-24 h-24 text-warning-foreground" strokeWidth={2} />
      </div>

      {/* Alert Title */}
      <h1 
        id="fall-alert-title"
        className="text-elder-3xl font-bold text-warning-foreground text-center mb-4"
      >
        Fall Detected!
      </h1>

      <p className="text-elder-lg text-warning-foreground/90 text-center mb-8 max-w-sm">
        Are you okay? If you don't respond, emergency services will be contacted automatically.
      </p>

      {/* Countdown */}
      <div className="text-elder-3xl font-bold text-warning-foreground mb-8">
        {countdown}s
      </div>

      {/* I'm Okay Button */}
      <button
        onClick={handleDismiss}
        className="
          w-full max-w-sm h-24 rounded-3xl
          bg-card text-foreground
          flex items-center justify-center gap-4
          text-elder-xl font-bold
          shadow-lg active:scale-[0.98] transition-transform
          focus:outline-none focus:ring-4 focus:ring-foreground/30
        "
        autoFocus
      >
        <Check className="w-10 h-10" />
        I AM OKAY
      </button>

      {/* Progress Bar */}
      <div className="w-full max-w-sm mt-8 h-3 bg-warning-foreground/30 rounded-full overflow-hidden">
        <div 
          className="h-full bg-warning-foreground rounded-full transition-all duration-1000 ease-linear"
          style={{ width: `${(countdown / 15) * 100}%` }}
        />
      </div>

      <p className="mt-4 text-elder-sm text-warning-foreground/80 text-center">
        Emergency services will be called automatically
      </p>
    </div>
  );
};

export default FallAlertOverlay;
