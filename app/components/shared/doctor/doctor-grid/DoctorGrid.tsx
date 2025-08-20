// DoctorGrid.tsx
import React from 'react';
import styled from '@emotion/styled';


const GridWrapper = styled.div`

width: 100%;
display: flex;
justify-content: center;
padding: 1.5em 0;
  @media (min-width: 768) {

  }
`;

const GridContainer = styled.div`
  display: grid;
  gap:8px;
  width: 90%;

  /* Small screens: 2x2 */
  grid-template-columns: repeat(2, 1fr);

  @media (min-width: 1024px) {
    /* Desktop: 1 row 4 columns */
    grid-template-columns: repeat(4, 1fr);
  }
`;


const DoctorCard = styled.div`
  background-color: #f5f5f5;
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  height: 200px;
`;

const DoctorGrid: React.FC = () => {
  const doctors = ['Doctor 1', 'Doctor 2', 'Doctor 3', 'Doctor 4'];

  return (
    <GridWrapper>
 <GridContainer>
      {doctors.map((doctor) => (
        <DoctorCard key={doctor}>{doctor}</DoctorCard>
      ))}
    </GridContainer>
    </GridWrapper>
   
  );
};

export default DoctorGrid;
