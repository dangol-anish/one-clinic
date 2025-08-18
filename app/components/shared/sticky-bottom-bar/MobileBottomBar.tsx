/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { color, motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import Image from 'next/image';

// Import your SVGs
import AccountIcon from '../../../../public/home-page/account.svg';
import DoctorIcon from '../../../../public/home-page/doctors.svg';
import ServiceIcon from '../../../../public/home-page/services.svg';
import HomeIcon from "../../../../public/home-page/home.svg";
import AddIcon from "../../../../public/home-page/add.svg";


const BottomBarWrapper = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: var(--color-white);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1.5rem;
  z-index: 50;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1); /* subtle top shadow */

  @media (min-width: 768px) {
    display: none;
  }
`;


const LinksContainer = styled.div`
  display: flex;
  gap: 2em;

`;

const LinkItem = styled.a`
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
 

  &:hover {
    color: var(--primary-color);
  }
`;

const CenterButton = styled(motion.button)`
  position: absolute;
  top: -1.5rem;
  left: 50%;
  transform: translateX(-50%);
  
  color: white;
  border: none;
  border-radius: 9999px;  
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
background: var(--violet-linear);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);

  cursor: pointer;
`;

const buttonVariants = {
  tap: { scale: 0.9 },
  hover: { scale: 1.1 },
};

export const MobileBottomBar: React.FC = () => {
  return (
    <BottomBarWrapper>
      <LinksContainer>
        <LinkItem href="#"  style={{ color: "var(--primary-color)" }} >
 <Image 
  src={HomeIcon} 
  alt="Home" 
  width={24} 
  height={24} 
  style={{ color: "var(--primary-color)" }} 
/>
          Home
        </LinkItem>
        <LinkItem href="#">
          <Image src={ServiceIcon} alt="Doctors" width={24} height={24} />
          Services
        </LinkItem>
      </LinksContainer>

      <CenterButton
        whileTap="tap"
        whileHover="hover"
        variants={buttonVariants}
      >
        <Image src={AddIcon} alt="Notifications" width={24} height={24} />
      </CenterButton>

      <LinksContainer>
        <LinkItem href="#">
          <Image src={DoctorIcon} alt="Notifications" width={24} height={24} />
          Doctors
        </LinkItem>
        <LinkItem href="#">
          <Image src={AccountIcon} alt="Account" width={24} height={24} />
          Account
        </LinkItem>
      </LinksContainer>
    </BottomBarWrapper>
  );
};
