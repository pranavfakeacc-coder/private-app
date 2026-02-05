import { QrCode, AlertTriangle, Droplets, Phone } from "lucide-react";
import { useState } from "react";

interface EmergencyProfile {
  name: string;
  dateOfBirth: string;
  bloodType: string;
  allergies: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  conditions: string[];
}

interface EmergencyProfileCardProps {
  profile: EmergencyProfile;
}

const EmergencyProfileCard = ({ profile }: EmergencyProfileCardProps) => {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="elder-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-elder-xl font-bold text-foreground">
          Emergency Profile
        </h2>
        <button
          onClick={() => setShowQR(!showQR)}
          className="touch-target p-3 rounded-xl bg-accent/10 hover:bg-accent/20 transition-colors"
          aria-label="Show QR code"
        >
          <QrCode className="w-6 h-6 text-accent" />
        </button>
      </div>

      {showQR ? (
        // QR Code View - Responder View
        <div className="flex flex-col items-center py-8">
          {/* Simulated QR Code */}
          <div className="w-48 h-48 bg-foreground rounded-2xl flex items-center justify-center mb-6">
            <div className="w-40 h-40 bg-card rounded-lg flex items-center justify-center">
              <QrCode className="w-32 h-32 text-foreground" />
            </div>
          </div>

          {/* Critical Info - Large, readable */}
          <div className="w-full space-y-4 text-center">
            <div className="p-4 bg-destructive/10 rounded-2xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertTriangle className="w-6 h-6 text-destructive" />
                <span className="text-elder-lg font-bold text-destructive">ALLERGY</span>
              </div>
              <p className="text-elder-xl font-bold text-foreground">
                {profile.allergies.join(", ") || "None Known"}
              </p>
            </div>

            <div className="p-4 bg-primary/10 rounded-2xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Droplets className="w-6 h-6 text-primary" />
                <span className="text-elder-lg font-bold text-primary">BLOOD TYPE</span>
              </div>
              <p className="text-elder-xl font-bold text-foreground">
                {profile.bloodType}
              </p>
            </div>

            <div className="p-4 bg-accent/10 rounded-2xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Phone className="w-6 h-6 text-accent" />
                <span className="text-elder-lg font-bold text-accent">EMERGENCY CONTACT</span>
              </div>
              <p className="text-elder-xl font-bold text-foreground">
                {profile.emergencyContact.phone}
              </p>
              <p className="text-elder-base text-muted-foreground">
                {profile.emergencyContact.name} ({profile.emergencyContact.relationship})
              </p>
            </div>
          </div>
        </div>
      ) : (
        // Normal Profile View
        <div className="space-y-5">
          <div>
            <label className="text-elder-sm text-muted-foreground">Full Name</label>
            <p className="text-elder-lg font-semibold text-foreground">{profile.name}</p>
          </div>

          <div>
            <label className="text-elder-sm text-muted-foreground">Date of Birth</label>
            <p className="text-elder-lg font-semibold text-foreground">{profile.dateOfBirth}</p>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-elder-sm text-muted-foreground">Blood Type</label>
              <div className="flex items-center gap-2 mt-1">
                <Droplets className="w-5 h-5 text-primary" />
                <p className="text-elder-lg font-bold text-foreground">{profile.bloodType}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="text-elder-sm text-muted-foreground flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              Allergies
            </label>
            <div className="flex flex-wrap gap-2 mt-2">
              {profile.allergies.length > 0 ? (
                profile.allergies.map((allergy, idx) => (
                  <span 
                    key={idx}
                    className="px-4 py-2 bg-destructive/10 text-destructive rounded-full text-elder-sm font-medium"
                  >
                    {allergy}
                  </span>
                ))
              ) : (
                <span className="text-elder-base text-muted-foreground">None known</span>
              )}
            </div>
          </div>

          <div>
            <label className="text-elder-sm text-muted-foreground">Medical Conditions</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {profile.conditions.map((condition, idx) => (
                <span 
                  key={idx}
                  className="px-4 py-2 bg-accent/10 text-accent rounded-full text-elder-sm font-medium"
                >
                  {condition}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <label className="text-elder-sm text-muted-foreground">Emergency Contact</label>
            <div className="flex items-center justify-between mt-2">
              <div>
                <p className="text-elder-lg font-semibold text-foreground">
                  {profile.emergencyContact.name}
                </p>
                <p className="text-elder-sm text-muted-foreground">
                  {profile.emergencyContact.relationship}
                </p>
              </div>
              <a
                href={`tel:${profile.emergencyContact.phone}`}
                className="touch-target flex items-center gap-2 px-5 py-3 bg-accent text-accent-foreground rounded-xl font-medium"
              >
                <Phone className="w-5 h-5" />
                Call
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyProfileCard;
