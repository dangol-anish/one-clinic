import styled from "@emotion/styled";
import { motion } from "framer-motion";

export const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
`;

export const ModalContent = styled(motion.div)`
  padding: 25px;
  padding-bottom: 80px; /* Increased padding to make space for the button */
  border-radius: 8px;
  min-width: 300px;
  min-height: 200px;
  position: relative;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  background: var(--cream);
`;

export const ModalInnerContent = styled(motion.div)`
  background: white;
  padding: 20px;
  border-radius: 8px;
  min-width: 300px;
  min-height: 200px;
  position: relative;
  background: white;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 0px;
  right: 10px;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #333;
`;

export const CompanyLogo = styled(motion.div)`
  color: #000;
  font-family: Urbanist;
  font-size: 48px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 67.2px */
`;
export const CompanySubText = styled(motion.div)`
  color: var(--Sec-text, #8b8b8b);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
export const PhoneInputContainer = styled(motion.div)`
  display: flex;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 8px;
  margin-bottom: 15px;
`;

export const CountryCodeContainer = styled(motion.div)`
  display: flex;
  align-items: center;
  padding: 0 10px;

  font-weight: 500;
`;

export const FlagPlaceholder = styled.span`
  margin-right: 5px;
  font-size: 1.4em;
`;

export const PhoneNumberInput = styled(motion.input)`
  flex-grow: 1;
  border: none;
  padding: 10px;
  font-size: 16px;
  &:focus {
    outline: none;
  }
`;

export const PinInputContainer = styled(motion.div)`
  display: flex;
  gap: 10px;
  margin-top: 8px;
  margin-bottom: 20px;
`;

export const PinInputField = styled(motion.input)`
  width: 40px; /* Adjust as needed */
  height: 40px;
  text-align: center;
  font-size: 24px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

export const LoginButton = styled(motion.button)`
  position: absolute;
  bottom: 1em; /* Same as ModalContent padding */
  right: 25px; /* Same as ModalContent padding */
  width: auto; /* Adjust width as needed */
  padding: 8px 32px;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  border: 1px solid var(--color-primary);

  &:hover {
    background-color: transparent;
    color: var(--color-primary);
    border: 1px solid var(--color-primary);
  }
`;

export const LoginForm = styled(motion.div)`
  margin-top: 20px;
`;

export const Label = styled(motion.label)`
  display: block;
  margin-bottom: 5px;
  font-size: 14px;
  color: #333;
  font-weight: 500;
`;
