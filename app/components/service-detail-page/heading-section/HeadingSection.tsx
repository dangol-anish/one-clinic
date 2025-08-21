import React from 'react'
import styled from "@emotion/styled";
import Image from 'next/image';
import Rupees from "@/public/service-detail/Rs.svg";

const Layout = styled.div`

  padding: 1em;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (min-width: 768px) {
  display: none;
  }
`;

const Heading = styled.div`
  font-size: var(--font-h2-size);
  font-weight: var(--font-h2-weight);
  @media (min-width: 768px) {
  }
`;

const Container = styled.div`
  background: linear-gradient(90deg, #FDEDDA 0%, #F5EDFC 100%);
  padding: 12px 8px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
`;

const ContainerBlock = styled.div`
  display: flex;
  gap: 0.2em;
 
  align-items: center;
  background: var(--primary-text);
  width: 35%;
  padding: 0 0.4em;
  clip-path: polygon(0 0, 100% 0, calc(100% - 20px) 100%, 0 100%);
  border-radius: 8px;
`;

const Text = styled.div`
  font-size: var(--font-h3-size);
  font-weight: var(--font-h3-weight);
  color: white;
`;

const Block = styled.div`
 border-radius: 16px;
border: 1px solid var(--Primary-Color, #7C61A5);
box-shadow: 0 2px 10px 0 #F2EFF6;
padding: 0 8px;
font-size: 12px;
display: flex;
justify-content: center;
align-items: center;

`;

const Blocks = styled.div`
display: flex;
gap: 8px;
`;

const HeadingSection = () => {
  return (
    <Layout>
      <Heading>Botox Treatment</Heading>
      <Container>
        <ContainerBlock>
          <Image
            src={Rupees}
            height={24}
            width={24}
            alt=''
          />
          <Text>5000</Text>
        </ContainerBlock>
        <Blocks>
  <Block>
          Procedure
        </Block>
         <Block>
          Category
        </Block>
         <Block>
          3 hrs
        </Block>
        </Blocks>
      
      </Container>
    </Layout>
  )
}

export default HeadingSection