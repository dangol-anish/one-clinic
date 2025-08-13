"use client";
import styled from "@emotion/styled";
import React from "react";
import { motion } from "framer-motion";

const Wrapper = styled.div`
  margin: 0 0vw;

  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;

  height: 100vh;

  @media (max-width: 768px) {
    margin-top: 2vh;
    height: 95vh;
width: 100vw;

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
  padding-top: 5%;
  margin-bottom: 2vh;

  @media (max-width: 768px) {
    width: 90%;
    padding-top: 3%;
  }
`;

const Heading = styled.h1`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: var(--heading);
  padding-bottom: 0.5em;
   color: black;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;


     const Highlight = styled.div`
  color: var(--highlight);
  display: inline; 
`;

const Description = styled.p`
   color: var(--description);
  font-size: 16px;

  @media (max-width: 768px) {
    text-align: center;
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
  height: 100%;
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: 100%;
  max-width: 1000px;
  flex-grow: 1;

  @media (max-width: 768px) {
    display: none; /* hide grid on mobile */
    gap: 0;
  }
`;

const CarouselWrapper = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    overflow: hidden;
    width: 100%;
    padding: 0 8px;
  }
`;

const Carousel = styled(motion.div)`
  display: flex;
  gap: 0px;
`;

const PlanBox = styled.div<{ selected?: boolean }>`
  min-width: 80%;
  flex-shrink: 0;
  padding: 12px;
  margin-left: 1em;
  border-radius: 12px;
  background: ${({ selected }) => (selected ? "var(--foundation)" : "white")};
  border: ${({ selected }) =>
    selected
      ? "2px solid var(--primary-color)"
      : "1px solid var(--border-color)"};
  box-shadow: ${({ selected }) =>
    selected ? "0 0 10px rgba(0,0,0,0.1)" : "none"};
  transition: all 0.2s ease-in-out;

  /* Match desktop height */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 70vh;
  
  @media (min-width: 768px) {
    min-width: auto;
  }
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
  const plans = ["Basic Plan", "Standard Plan", "Premium Plan"];
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [constraints, setConstraints] = React.useState({ left: 0, right: 0 });

  React.useEffect(() => {
    if (carouselRef.current) {
      const containerWidth = carouselRef.current.offsetWidth;
      const totalWidth = carouselRef.current.scrollWidth;
      setConstraints({
        left: -(totalWidth - containerWidth),
        right: 0,
      });
    }
  }, []);

  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading><Highlight>Simple Plans.</Highlight> Powerful Features.</Heading>
          <Description>
            No hidden fees. Just scalable pricing designed for gamers,
            communities, and competitive organizers.
          </Description>
        </Text>

        {/* Desktop/Tablet Grid */}
        <PlansGrid>
          {plans.map((plan, i) => (
            <PlanBox key={i} selected={i === 0}>
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: "600" }}>{plan}</h3>
                <p style={{ fontSize: "14px", color: "#555" }}>
                  This is some basic plan content.
                </p>
              </div>
              <SelectButton>Select & Continue</SelectButton>
            </PlanBox>
          ))}
        </PlansGrid>

        {/* Mobile Carousel */}
        <CarouselWrapper>
          <Carousel
            ref={carouselRef}
            drag="x"
            dragConstraints={constraints}
            whileTap={{ cursor: "grabbing" }}
          >
            {plans.map((plan, i) => (
              <PlanBox key={i} selected={i === 0}>
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600" }}>
                    {plan}
                  </h3>
                  <p style={{ fontSize: "14px", color: "#555" }}>
                    This is some basic plan content.
                  </p>
                </div>
                <SelectButton>Select & Continue</SelectButton>
              </PlanBox>
            ))}
          </Carousel>
        </CarouselWrapper>
      </Content>
    </Wrapper>
  );
};

export default HomePlan;
