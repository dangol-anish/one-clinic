import { format } from "date-fns";
import styled from "@emotion/styled";

import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Image from "next/image";
import { AiOutlineCalendar, AiOutlineClockCircle } from "react-icons/ai";

interface AppointmentHistoryItemProps {
  appointments: any[]; // This will be the array from the API response
  onAppointmentClick: (appointmentId: string) => void;
}

const AppointmentName = styled.div`
  font-weight: 600;
`;
const SecText = styled.div`
  display: flex;
  align-items: center;
  color: var(--color-primary);
`;

const SecContainer = styled.div`
  display: flex;
  gap: 0.5em;
  background: var(--color-secondary);
  border-radius: 12px;
  padding: 0em 0.5em;
`;

interface StatusBadgeProps {
  status: string;
}

const StatusBadge = styled.div<StatusBadgeProps>`
  border-radius: 20px;
  font-size: 12px;
  padding: 0.5em 1em;
  font-weight: 500;
  background: ${(props) => {
    switch (props.status) {
      case "Completed":
        return "#e8f5e8";
      case "Upcoming":
        return "#f3e8ff";
      case "Cancelled":
        return "#ffeaea";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Completed":
        return "#2d5a2d";
      case "Upcoming":
        return "#7b1fa2";
      case "Cancelled":
        return "#d32f2f";
      default:
        return "#666";
    }
  }};
`;

const AppointmentPersonDetails = styled.div``;

const AppointmentPersonDetailsOuter = styled.div`
  display: flex;
  gap: 0.5em;
`;

const AppointmentCard = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5em;
  border: 1px solid var(--stroke);
  align-items: center;
  border-radius: 16px;
  cursor: pointer;
`;

const Table = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  padding-top: 1em;

  max-height: 400px; /* Set the height you want */
  overflow-y: auto; /* Enable vertical scrolling */
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera*/
  }
`;

export const AppointmentHistoryItem: React.FC<AppointmentHistoryItemProps> = ({
  appointments,
  onAppointmentClick,
}) => {
  // Helper to format date
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      return format(new Date(dateString), "MMM dd, yyyy");
    } catch (e) {
      console.error("Error formatting date:", dateString, e);
      return dateString; // Fallback to original string if invalid
    }
  };

  // Helper to format time (assuming timeSlot has a displayable time string)
  const formatTime = (timeSlot: any) => {
    if (!timeSlot || !timeSlot.slotName) return "N/A";
    return timeSlot.slotName;
  };

  return (
    <Table>
      {appointments.map((item, index) => (
        <AppointmentCard key={item.id || index} onClick={() => onAppointmentClick(item.id)}>
          <AppointmentPersonDetailsOuter>
            <Image
              src={ProfileIcon}
              alt={item.doctor?.fullName || "Doctor"}
              width={50}
              height={50}
            />{" "}
            {/* Using ProfileIcon as a placeholder */}
            <AppointmentPersonDetails>
              <AppointmentName>{item.doctorName || "N/A"}</AppointmentName>
              <SecContainer>
                <SecText>
                  <AiOutlineCalendar style={{ marginRight: 4 }} />
                  {formatDate(item.appointmentDate)}
                </SecText>
                <SecText>
                  <AiOutlineClockCircle style={{ marginRight: 4 }} />
                  {item.appointmentTime}
                </SecText>
              </SecContainer>
            </AppointmentPersonDetails>
          </AppointmentPersonDetailsOuter>

          <StatusBadge status={item.status}>
            {item.appointmentStatus}
          </StatusBadge>
        </AppointmentCard>
      ))}
    </Table>
  );
};
