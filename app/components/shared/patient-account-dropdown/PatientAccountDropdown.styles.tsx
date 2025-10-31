import styled from "@emotion/styled";
import { AiFillCheckCircle } from "react-icons/ai";
import { BiClinic } from "react-icons/bi";

export const DropdownContainer = styled.div`
  position: absolute;
  top: calc(100% + 10px); // Position below the avatar
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 100;
  min-width: 400px;
`;

export const Container = styled.div`
  max-width: 380px;
  margin: 1rem auto;
  background: #ffffff;
  border-radius: 16px;

  font-family: "Inter", sans-serif;
`;

export const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--stroke);
  margin-bottom: 1em;
  padding-bottom: 0.4em;
`;

export const ProfileIcon = styled(BiClinic)`
  font-size: 42px;
  color: #6c63ff;
`;

export const ProfileText = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 14px;
  font-weight: 500;
  gap: 0.5em;
`;

export const Text = styled.div`
  color: var(--color-primary);
  font-weight: 600;
`;

export const ClinicName = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;
export const ClinicBadges = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
  width: 100%;
`;
export const ClinicBadge = styled.div`
  display: flex;
  gap: 0.5em;

  border: 1px solid var(--stroke);
  border-radius: 8px;
  padding: 1px 4px;
`;
export const ClinicLocation = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;

export const VerifiedIcon = styled(AiFillCheckCircle)`
  color: #4cafef;
  margin-left: 4px;
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 1.5rem;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  border-radius: 12px;
  padding: 20px 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  border: 1px solid var(--stroke);

  &:hover {
    border: 1px solid var(--color-primary);
    background: var(--foundation);
  }
`;

export const PaymentCard = styled.div`
  background: #ffdef4;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
`;

export const ProfileImage = styled.div`
  background: #d9dcf9;
  border-radius: 100%;
`;

export const SeparatorA = styled.div``;

export const Separator = styled.div`
  display: flex;
  gap: 0.5em;
`;

export const PaymentButton = styled.button`
  background: var(--color-primary);
  color: white;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 0.5rem;
  transition: 0.2s ease;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.12);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 1rem;
`;

export const ListItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  background: #ffffff;
  padding: 8px 10px;
  border-radius: 8px;

  transition: 0.2s ease;
  justify-content: space-between;
`;

export const Logout = styled.div`
  color: red;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 1rem;
  padding: 8px 10px;
  border-radius: 8px;
  background: #fff;

  transition: 0.2s ease;
`;
