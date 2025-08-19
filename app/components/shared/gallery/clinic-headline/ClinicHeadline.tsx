import styled from '@emotion/styled';
import React from 'react'


const Wrapper = styled.div`
background: white;
padding: 1em 0;
`;


const Headline = styled.div`
color: var(--color-black);
display: flex;
gap: 4px;
justify-content: center;
font-size: 20px;
font-weight: 600;
`;

const Description = styled.div`
background: white;
font-size: 12px;
text-align: center;
color: var(--text-secondary);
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