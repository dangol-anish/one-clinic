import styled from "@emotion/styled";

import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Image from "next/image";
import { AiOutlineCalendar, AiOutlineClockCircle } from "react-icons/ai";

const appointmentHistoryItems = [
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
  {
    image: ProfileIcon,
    name: "Dr. Inflancer",
    date: "Mon, Feb 3rd",
    time: "12:00 - 1:30pm",
    status: "Completed",
  },
];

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
`;

const Table = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  padding-top: 1em;

  max-height: 400px; /* Set the height you want */
  overflow-y: auto; /* Enable vertical scrolling */
`;

export const AppointmentHistoryItem = () => {
  return (
    <Table>
      {appointmentHistoryItems.map((item, index) => (
        <AppointmentCard key={index}>
          <AppointmentPersonDetailsOuter>
            <Image src={item.image} alt={item.name} width={50} height={50} />

            <AppointmentPersonDetails>
              <AppointmentName>{item.name}</AppointmentName>
              <SecContainer>
                <SecText>
                  <AiOutlineCalendar style={{ marginRight: 4 }} />
                  {item.date}
                </SecText>
                <SecText>
                  <AiOutlineClockCircle style={{ marginRight: 4 }} />
                  {item.time}
                </SecText>
              </SecContainer>
            </AppointmentPersonDetails>
          </AppointmentPersonDetailsOuter>

          <StatusBadge status={item.status}>{item.status}</StatusBadge>
        </AppointmentCard>
      ))}
    </Table>
  );
};
