"use client";
import styled from "@emotion/styled";
import React from "react";
import FeatureBadge from "./feature-badges/FeatureBadge";

const Wrapper = styled.div`
  min-height: 80vh;
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;

  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;
`;

const Text = styled.div`
  color: white;

  width: 60%;
  height: 100%;
  z-index: 999;
  display: flex;
  flex-direction: column;
`;

const Heading = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--heading);
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--description);
`;

const ButtonRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 380px;
`;

const FeatureContainer = styled.div`
  display: flex;
  gap: 20px;
`;

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  min-width: 80vw;
  max-height: 45vh;
`;

const FeaturesSection = () => {
  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>Built for seamless clinic management</Heading>
          <Description>
            Designed to simplify operations elevat patient care and empower your
            clinic team - all with ease and precision.
          </Description>
        </Text>
      </Content>
      <FeatureContainer>
        <FeatureBadge variant="full" />
        <FeatureBadge variant="outline" />
        <FeatureBadge variant="outline" />
        <FeatureBadge variant="outline" />
        <FeatureBadge variant="outline" />
      </FeatureContainer>
    </Wrapper>
  );
};

export default FeaturesSection;
