import { useState } from "react";
import { Pill, Clock, Check } from "lucide-react";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  pillDescription: string;
  pillsRemaining?: number;
}

interface MedicationCardProps {
  medication: Medication;
  onMarkTaken: (id: string) => void;
}

const MedicationCard = ({ medication, onMarkTaken }: MedicationCardProps) => {
  const [slidePosition, setSlidePosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTaken, setIsTaken] = useState(false);
  const slideThreshold = 200;

  const handleTouchStart = () => {
    if (!isTaken) setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || isTaken) return;
    const touch = e.touches[0];
    const startX = (e.currentTarget as HTMLElement).getBoundingClientRect().left;
    const newPosition = Math.max(0, Math.min(touch.clientX - startX - 28, slideThreshold));
    setSlidePosition(newPosition);
  };

  const handleTouchEnd = () => {
    if (slidePosition >= slideThreshold * 0.9) {
      setIsTaken(true);
      onMarkTaken(medication.id);
      navigator.vibrate?.(100);
    }
    setSlidePosition(0);
    setIsDragging(false);
  };

  const isLowStock = medication.pillsRemaining !== undefined && medication.pillsRemaining <= 3;

  return (
    <div 
      className={`
        elder-card p-5 transition-all duration-300
        ${isLowStock ? "border-warning border-2" : ""}
        ${isTaken ? "opacity-60" : ""}
      `}
    >
      {/* Low stock warning */}
      {isLowStock && !isTaken && (
        <div className="bg-warning/20 text-warning-foreground px-4 py-2 rounded-xl mb-4 text-elder-sm font-medium">
          ⚠️ Only {medication.pillsRemaining} pills left. Tap to order refill.
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Pill Icon */}
        <div className="w-16 h-16 rounded-2xl coral-soft-bg flex items-center justify-center flex-shrink-0">
          <Pill className="w-8 h-8 text-secondary-foreground" />
        </div>

        {/* Medication Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-elder-lg font-semibold text-foreground truncate">
            {medication.name}
          </h3>
          <p className="text-elder-base text-muted-foreground mt-1">
            {medication.dosage}
          </p>
          <p className="text-elder-sm text-muted-foreground mt-1">
            {medication.pillDescription}
          </p>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-elder-sm">{medication.time}</span>
          </div>
        </div>
      </div>

      {/* Swipe to confirm slider */}
      {!isTaken ? (
        <div 
          className="relative mt-5 h-16 bg-muted rounded-2xl overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Track background */}
          <div 
            className="absolute inset-0 bg-success/20 transition-all duration-100"
            style={{ width: `${(slidePosition / slideThreshold) * 100}%` }}
          />
          
          {/* Slider handle */}
          <div 
            className="absolute top-2 left-2 w-12 h-12 rounded-xl bg-success flex items-center justify-center shadow-lg transition-transform"
            style={{ transform: `translateX(${slidePosition}px)` }}
          >
            <Check className="w-6 h-6 text-success-foreground" />
          </div>

          {/* Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-elder-base font-medium text-muted-foreground ml-8">
              Swipe to Mark as Taken
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-5 h-16 bg-success/10 rounded-2xl flex items-center justify-center">
          <Check className="w-6 h-6 text-success mr-2" />
          <span className="text-elder-base font-medium text-success">
            Taken ✓
          </span>
        </div>
      )}
    </div>
  );
};

export default MedicationCard;
