import styled from '@emotion/styled';
import React from 'react'


const Wrapper = styled.div`
background: white;
padding: 1em 0;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;

@media (min-width: 768px) {

padding-bottom: 2em;
  }
`;


const Headline = styled.div`
color: var(--color-black);
display: flex;
gap: 4px;
justify-content: center;
font-size: 20px;
font-weight: 600;



@media (min-width: 768px) {

text-align: center;
font-family: Urbanist;
font-size: 34px;
font-style: normal;
font-weight: 700;
line-height: 140%; /* 47.6px */
   
  }
`;

const Description = styled.div`
background: white;
font-size: 12px;
text-align: center;
color: var(--text-secondary);


@media (min-width: 768px) {
color: var(--Sec-text, #8B8B8B);
text-align: center;

/* Body Text */
font-family: Urbanist;
font-size: 16px;
font-style: normal;
font-weight: 400;
line-height: 140%; /* 22.4px */
width: 90%;
   
  }
`;

const Highlight = styled.div`
color: var(--color-highlight);
`;

const ClinicHeadline = () => {
  return (
    <Wrapper>
        <Headline>
            <Highlight>Clinic</Highlight> Gallery
        </Headline>
        <Description>Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.</Description>
    </Wrapper>
  )
}

export default ClinicHeadline