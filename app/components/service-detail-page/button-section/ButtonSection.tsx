import styled from '@emotion/styled';
import React from 'react'


const ButtonLayout= styled.div`
    padding: 1em 0;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;


  @media (min-width: 768px) {
display: none;
  }
`;


const OutlineButton= styled.div`
    

padding: 10px 16px;
border: 1px solid var(--primary-color);
border-radius: 16px;
color: var(--primary-color);
font-weight: 600;
transition: all 0.3s ease;   

  &:hover {
background: var(--primary-color);

color: var(--color-white);
  }

  @media (min-width: 768px) {

  }
`;

const PrimaryButton= styled.div`
padding: 10px 16px;
border: 1px solid var(--primary-color);
background: var(--color-primary);
color: var(--color-white);
font-weight: 600;
border-radius: 16px;
transition: all 0.3s ease;   


 &:hover {
background: var(--color-white);

color: var(--primary-color);
  }
  @media (min-width: 768px) {

  }
`;

const ButtonSection = () => {
  return (
    <ButtonLayout>
        <OutlineButton>Talk to our experts</OutlineButton>
        <PrimaryButton>Book a consultation</PrimaryButton>
    </ButtonLayout>
  )
}

export default ButtonSection