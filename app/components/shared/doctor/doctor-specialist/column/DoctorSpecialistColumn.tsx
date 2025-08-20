import styled from '@emotion/styled';
import React from 'react'
import DoctorSpecialistLeft from './DoctorSpecialistLeft';
import DoctorSpecialistRight from './DoctorSpecialistRight';


const Wrapper = styled.div`


  display: none;

  @media (min-width: 768px) {
    max-width: 100%;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 2em 0;
  }
`;

const Content = styled.div`

  @media (min-width: 768px) {
    min-width: 80%;

    display: flex;
    flex-direction: column;
    justify-content: center;
align-items: center;
    gap: 1em;
    height: 100%;
    margin: 1em 0;
  }`;



const DoctorSpecialistColumn = () => {
  return (
    <Wrapper>
        <Content>
 <DoctorSpecialistLeft/>
        <DoctorSpecialistRight/>
        <DoctorSpecialistLeft/>
        <DoctorSpecialistRight/>
        </Content>
       
    </Wrapper>
  )
}

export default DoctorSpecialistColumn