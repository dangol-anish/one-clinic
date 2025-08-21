import React from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus } from "react-icons/ai"; // React icon

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  margin: 1em 0;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BottomRow = styled.div``;

const GreetingText = styled.div``;

const GreetingTextHeading = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
`;

const GreetingTextDescription = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-secondary);
`;

const AddAppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 10px 16px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
  color: var(--color-primary);
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: var(--color-primary);
    color: white; /* text and icon color */
    border-color: var(--color-primary);
  }

  svg {
    transition: color 0.3s;
    color: inherit; /* inherit from text color */
  }
`;

const DashboardStats = () => {
  return (
    <Wrapper>
      <TopRow>
        <GreetingText>
          <GreetingTextHeading>Good Morning!</GreetingTextHeading>
          <GreetingTextDescription>
            Good luck for an Eventful Day Ahead
          </GreetingTextDescription>
        </GreetingText>
        <AddAppointmentButton>
          <AiOutlinePlus size={20} />
          New Appointment
        </AddAppointmentButton>
      </TopRow>
      <BottomRow>hello</BottomRow>
    </Wrapper>
  );
};

export default DashboardStats;
