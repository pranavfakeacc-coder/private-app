import { Camera, Check } from "lucide-react";

interface FallDetectionStatusProps {
  isActive: boolean;
}

const FallDetectionStatus = ({ isActive }: FallDetectionStatusProps) => {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-elder-sm font-medium ${
      isActive 
        ? "bg-green-100 text-green-800" 
        : "bg-muted text-muted-foreground"
    }`}>
      {isActive ? (
        <>
          <Check className="w-4 h-4" />
          <span>Fall Detection: ON</span>
        </>
      ) : (
        <>
          <Camera className="w-4 h-4" />
          <span>Fall Detection: OFF</span>
        </>
      )}
    </div>
  );
};

export default FallDetectionStatus;