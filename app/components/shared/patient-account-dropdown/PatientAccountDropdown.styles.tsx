import styled from "@emotion/styled";
import { motion } from "framer-motion";

export const DropdownContainer = styled(motion.div)`
  position: absolute;
  top: calc(100% + 10px); // Position below the avatar
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 8px 8px;
  z-index: 100;
  min-width: 150px;
`;

export const DropdownItem = styled.button`
  width: 100%;
  padding: 10px 15px;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  font-size: 16px;
  color: var(--text-primary);

  &:hover {
    background-color: var(--btn-hovered-primary-bg);
  }
`;
