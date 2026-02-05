import { Calendar, Clock, MapPin } from "lucide-react";

interface Appointment {
  id: string;
  title: string;
  doctor: string;
  date: string;
  time: string;
  location: string;
}

interface AppointmentCardProps {
  appointment: Appointment;
}

const AppointmentCard = ({ appointment }: AppointmentCardProps) => {
  return (
    <div className="elder-card p-5">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
          <Calendar className="w-7 h-7 text-accent" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-elder-lg font-semibold text-foreground">
            {appointment.title}
          </h3>
          <p className="text-elder-base text-muted-foreground">
            {appointment.doctor}
          </p>

          <div className="flex flex-wrap gap-4 mt-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-elder-sm">
                {appointment.date} at {appointment.time}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-elder-sm">{appointment.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
