import { useState, useEffect, useCallback } from "react";
import { Phone, X, LifeBuoy } from "lucide-react";

interface SOSCountdownOverlayProps {
  isOpen: boolean;
  onCancel: () => void;
  onCallEmergency: () => void;
}

const SOSCountdownOverlay = ({ isOpen, onCancel, onCallEmergency }: SOSCountdownOverlayProps) => {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(3);
      return;
    }

    // Vibration
    navigator.vibrate?.([400, 200, 400, 200, 400]);

    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          onCallEmergency();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      navigator.vibrate?.(0);
    };
  }, [isOpen, onCallEmergency]);

  const handleCancel = useCallback(() => {
    navigator.vibrate?.(50);
    onCancel();
  }, [onCancel]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 sos-gradient flex flex-col items-center justify-center p-6"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="sos-countdown-title"
    >
      {/* Pulsing background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-primary-foreground/10 pulse-ring" />
      </div>

      {/* Icon */}
      <div className="relative z-10 mb-8">
        <LifeBuoy className="w-32 h-32 text-primary-foreground" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h1 
        id="sos-countdown-title"
        className="relative z-10 text-elder-3xl font-bold text-primary-foreground text-center mb-4"
      >
        Calling Emergency
      </h1>

      {/* Countdown */}
      <div className="relative z-10 text-[5rem] font-bold text-primary-foreground mb-8 animate-pulse">
        {countdown}
      </div>

      {/* Call info */}
      <div className="relative z-10 flex items-center gap-3 mb-8">
        <Phone className="w-6 h-6 text-primary-foreground" />
        <span className="text-elder-lg text-primary-foreground">
          Alerting emergency contacts...
        </span>
      </div>

      {/* Cancel Button */}
      <button
        onClick={handleCancel}
        className="
          relative z-10 w-full max-w-sm h-20 rounded-3xl
          bg-primary-foreground/20 border-2 border-primary-foreground/50
          text-primary-foreground
          flex items-center justify-center gap-3
          text-elder-xl font-semibold
          active:scale-[0.98] transition-transform
          focus:outline-none focus:ring-4 focus:ring-primary-foreground/30
        "
        autoFocus
      >
        <X className="w-8 h-8" />
        Cancel
      </button>
    </div>
  );
};

export default SOSCountdownOverlay;
