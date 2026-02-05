import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users, HeartPulse, Calendar, MapPin, Bell, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import SOSButton from "@/components/SOSButton";
import MedicationCard from "@/components/MedicationCard";
import QuickActionCard from "@/components/QuickActionCard";
import AppointmentCard from "@/components/AppointmentCard";
import BottomNavigation from "@/components/BottomNavigation";
import SOSCountdownOverlay from "@/components/SOSCountdownOverlay";
import FallAlertOverlay from "@/components/FallAlertOverlay";
import EmergencyProfileCard from "@/components/EmergencyProfileCard";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

type Tab = "home" | "meds" | "health" | "contacts";

// Mock data
const mockMedication = {
  id: "1",
  name: "Amlodipine",
  dosage: "5 mg, Once per day",
  time: "9:00 AM",
  pillDescription: "Small round white pill with 'A5' mark",
  pillsRemaining: 7,
};

const mockAppointment = {
  id: "1",
  title: "Doctor Appointment",
  doctor: "Dr. Sarah Johnson",
  date: "Sun 18 May",
  time: "11:00 AM",
  location: "City Medical Center",
};

const mockProfile = {
  name: "Ahmed Hassan",
  dateOfBirth: "March 15, 1955",
  bloodType: "O Negative",
  allergies: ["Penicillin", "Peanuts"],
  emergencyContact: {
    name: "Fatema Hassan",
    phone: "(555) 0199",
    relationship: "Daughter",
  },
  conditions: ["Hypertension", "Type 2 Diabetes"],
};

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [showSOSCountdown, setShowSOSCountdown] = useState(false);
  const [showFallAlert, setShowFallAlert] = useState(false);
  const [fallDetectionActive] = useState(true);
  
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  const handleSOSActivate = useCallback(() => {
    setShowSOSCountdown(true);
  }, []);

  const handleCancelSOS = useCallback(() => {
    setShowSOSCountdown(false);
    toast({
      title: "SOS Cancelled",
      description: "Emergency call has been cancelled.",
    });
  }, []);

  const handleCallEmergency = useCallback(() => {
    setShowSOSCountdown(false);
    toast({
      title: "📞 Emergency Services Alerted",
      description: "Help is on the way. Stay calm.",
      variant: "destructive",
    });
    // In production: trigger actual emergency protocol
  }, []);

  const handleDismissFallAlert = useCallback(() => {
    setShowFallAlert(false);
    toast({
      title: "Great!",
      description: "Glad you're okay. Stay safe!",
    });
  }, []);

  const handleMedicationTaken = useCallback((id: string) => {
    toast({
      title: "✓ Medication Logged",
      description: "Your caregiver has been notified.",
    });
  }, []);

  // For demo: Simulate fall detection after 10 seconds
  // useEffect(() => {
  //   const timer = setTimeout(() => setShowFallAlert(true), 10000);
  //   return () => clearTimeout(timer);
  // }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            {/* SOS Section */}
            <section className="mb-8">
              <SOSButton onActivate={handleSOSActivate} />
            </section>

            {/* Current Medication Card */}
            <section className="mb-8">
              <h2 className="text-elder-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-accent" />
                Take Now
              </h2>
              <MedicationCard 
                medication={mockMedication}
                onMarkTaken={handleMedicationTaken}
              />
            </section>

            {/* Quick Actions */}
            <section className="mb-8">
              <h2 className="text-elder-lg font-bold text-foreground mb-4">
                Quick Actions
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <QuickActionCard
                  icon={Users}
                  label="Contacts"
                  sublabel="15 saved"
                  onClick={() => setActiveTab("contacts")}
                  variant="coral"
                />
                <QuickActionCard
                  icon={HeartPulse}
                  label="Health"
                  sublabel="Records"
                  onClick={() => setActiveTab("health")}
                />
                <QuickActionCard
                  icon={Calendar}
                  label="Schedule"
                  sublabel="2 upcoming"
                  onClick={() => {}}
                />
                <QuickActionCard
                  icon={MapPin}
                  label="Find Hospital"
                  sublabel="Nearby"
                  onClick={() => {}}
                  variant="coral"
                />
              </div>
            </section>

            {/* Upcoming Appointment */}
            <section className="mb-24">
              <h2 className="text-elder-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                Next Appointment
              </h2>
              <AppointmentCard appointment={mockAppointment} />
            </section>
          </>
        );

      case "meds":
        return (
          <section className="mb-24">
            <h2 className="text-elder-xl font-bold text-foreground mb-6">
              Medications
            </h2>
            <div className="space-y-4">
              <MedicationCard 
                medication={mockMedication}
                onMarkTaken={handleMedicationTaken}
              />
              <MedicationCard 
                medication={{
                  id: "2",
                  name: "Metformin",
                  dosage: "500 mg, Twice daily",
                  time: "1:00 PM",
                  pillDescription: "Oval white tablet",
                  pillsRemaining: 14,
                }}
                onMarkTaken={handleMedicationTaken}
              />
              <MedicationCard 
                medication={{
                  id: "3",
                  name: "Lisinopril",
                  dosage: "10 mg, Once daily",
                  time: "9:00 PM",
                  pillDescription: "Round pink tablet",
                  pillsRemaining: 2,
                }}
                onMarkTaken={handleMedicationTaken}
              />
            </div>
          </section>
        );

      case "health":
        return (
          <section className="mb-24">
            <h2 className="text-elder-xl font-bold text-foreground mb-6">
              Health Profile
            </h2>
            <EmergencyProfileCard profile={mockProfile} />
          </section>
        );

      case "contacts":
        return (
          <section className="mb-24">
            <h2 className="text-elder-xl font-bold text-foreground mb-6">
              Emergency Contacts
            </h2>
            <div className="space-y-4">
              <div className="elder-card p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full coral-soft-bg flex items-center justify-center">
                      <Users className="w-7 h-7 text-secondary-foreground" />
                    </div>
                    <div>
                      <p className="text-elder-lg font-semibold text-foreground">
                        Fatema Hassan
                      </p>
                      <p className="text-elder-sm text-muted-foreground">
                        Daughter
                      </p>
                    </div>
                  </div>
                  <a
                    href="tel:5550199"
                    className="touch-target px-5 py-3 bg-accent text-accent-foreground rounded-xl font-medium text-elder-base"
                  >
                    Call
                  </a>
                </div>
              </div>
              <div className="elder-card p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full coral-soft-bg flex items-center justify-center">
                      <Users className="w-7 h-7 text-secondary-foreground" />
                    </div>
                    <div>
                      <p className="text-elder-lg font-semibold text-foreground">
                        Dr. Sarah Johnson
                      </p>
                      <p className="text-elder-sm text-muted-foreground">
                        Primary Physician
                      </p>
                    </div>
                  </div>
                  <a
                    href="tel:5550200"
                    className="touch-target px-5 py-3 bg-accent text-accent-foreground rounded-xl font-medium text-elder-base"
                  >
                    Call
                  </a>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="max-w-lg mx-auto px-5 pt-6 pb-24">
        {/* Sign Out Button */}
        <div className="flex justify-end mb-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleSignOut}
            className="text-muted-foreground"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <Header 
          userName={user?.email?.split('@')[0] || "Friend"} 
          fallDetectionActive={fallDetectionActive}
        />
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Chatbot */}
      <ChatBot />

      {/* Overlays */}
      <SOSCountdownOverlay
        isOpen={showSOSCountdown}
        onCancel={handleCancelSOS}
        onCallEmergency={handleCallEmergency}
      />

      <FallAlertOverlay
        isOpen={showFallAlert}
        onDismiss={handleDismissFallAlert}
        onEmergencyCall={handleCallEmergency}
      />
    </div>
  );
};

export default Index;
