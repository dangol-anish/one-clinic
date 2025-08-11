"use client";
import styled from "@emotion/styled";
import React from "react";
// import Image from "next/image";

const Wrapper = styled.div`
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;
  margin-bottom: 10vh;
  height: 100vh;

  @media (max-width: 768px) {
    margin-top: 5vh;  /* adjust this value as needed */
  }
`;


const Text = styled.div`
  color: white;
  width: 60%;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  flex-shrink: 0; /* don’t shrink heading area */
  padding-top: 5%;

  @media (max-width: 768px) {
    width: 90%;
    padding-top: 3%;
  }
`;

const Heading = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--heading);

  @media (max-width: 768px) {
    font-size: 22px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--text-light);
  max-width: 600px;

  @media (max-width: 768px) {
    font-size: 16px;
    max-width: 100%;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-width: 80vw;
  height: 100%; /* take all Wrapper height */
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  width: 100%;
  max-width: 1000px;
  flex-grow: 1; /* this will fill remaining space */
  align-content: start;

  /* optional: make all boxes equal height */
  grid-auto-rows: 1fr;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const PlanBox = styled.div<{ selected?: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px;
  border-radius: 12px;
  margin-top: 8%;
  background: ${({ selected }) => (selected ? "var(--foundation)" : "white")};
  border: ${({ selected }) =>
    selected
      ? "2px solid var(--primary-color)"
      : "1px solid var(--border-color)"};
  box-shadow: ${({ selected }) =>
    selected ? "0 0 10px rgba(0,0,0,0.1)" : "none"};
  cursor: default;
  transition: all 0.2s ease-in-out;
`;

const SelectButton = styled.button`
  margin-top: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--primary-color);
  color: white;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
`;

const HomePlan = () => {
  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>Simple Plans. Powerful Features.</Heading>
          <Description>
            No hidden fees. Just scalable pricing designed for gamers,
            communities, and competitive organizers.
          </Description>
        </Text>

        <PlansGrid>
          {["Basic Plan", "Standard Plan", "Premium Plan"].map((plan, i) => (
            <PlanBox key={i} selected={i === 0}>
              <div style={{ flexGrow: 1 }}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  {plan}
                </h3>
                <p style={{ fontSize: "14px", color: "#555" }}>
                  This is some basic plan content. You can change this later.
                </p>
              </div>
              <SelectButton>Select & Continue</SelectButton>
            </PlanBox>
          ))}
        </PlansGrid>
      </Content>
    </Wrapper>
  );
};

export default HomePlan;
