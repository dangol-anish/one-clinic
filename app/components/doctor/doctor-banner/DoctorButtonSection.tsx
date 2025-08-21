import styled from '@emotion/styled';
import React from 'react'


const ButtonLayout = styled.div`
display: none;

  @media (min-width: 768px) {
    display: flex;
    gap: 1em;
    width:80%;
  }
`;

const OutlineButton = styled.div`
  flex: 1; // make button take equal space
  padding: 10px 16px;
  border: 1px solid var(--primary-color);
  border-radius: 16px;
  color: var(--primary-color);
  font-weight: 600;
  text-align: center; // center the text
  transition: all 0.3s ease;

  &:hover {
    background: var(--primary-color);
    color: var(--color-white);
  }
`;

const PrimaryButton = styled.div`
  flex: 1; // make button take equal space
  padding: 10px 16px;
  border: 1px solid var(--primary-color);
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 600;
  border-radius: 16px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    background: var(--color-white);
    color: var(--primary-color);
  }
`;


const DoctorButtonSection = () => {
  return (
    <ButtonLayout>
        <OutlineButton>Talk to our experts</OutlineButton>
        <PrimaryButton>Book a consultation</PrimaryButton>
    </ButtonLayout>
  )
}

export default DoctorButtonSection;