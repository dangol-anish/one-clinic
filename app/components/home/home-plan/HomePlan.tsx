"use client";
import styled from "@emotion/styled";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ---------------- Styled Components ---------------- */
const Wrapper = styled(motion.div)`
  margin: 0;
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
    width: 100%;
    overflow: hidden;
  }
`;

const Text = styled(motion.div)`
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

const Heading = styled(motion.h1)`
  font-size: var(--font-h2-size);
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: black;
  padding-bottom: 0.5em;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size);
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size);
  }
`;

const Highlight = styled.span`
  color: var(--highlight);
`;

const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h1half-size);
    line-height: 1.2;

    text-align: center;
  }

  @media (min-width: 1024px) {
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h4-size);
    color: var(--text-secondary);
    width: 70%;
    line-height: 1.6;
    text-align: center;
  }
`;

const TextContainer = styled.div`
  color: var(--text-primary);
  padding: 1em 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @media (min-width: 768px) {
    padding-top: 2em;
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const Content = styled(motion.div)`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-width: 80vw;
  height: 100%;
`;

const PlansGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: 100%;
  max-width: 1000px;
  flex-grow: 1;

  @media (max-width: 768px) {
    display: none;
  }
`;

const CarouselWrapper = styled(motion.div)`
  display: none;

  @media (max-width: 768px) {
    display: block;
    width: 100%;
    overflow: hidden;
    padding: 0 8px;
  }
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 1em; /* spacing between cards */
  padding-left: 1em; /* ✅ more breathing room on the left */
`;

const PlanBox = styled(motion.div)<{ selected?: boolean }>`
  flex: 0 0 80%; /* each card takes 80% of viewport width */
  padding: 12px;
  border-radius: 12px;
  background: ${({ selected }) => (selected ? "var(--foundation)" : "white")};
  border: ${({ selected }) =>
    selected
      ? "2px solid var(--primary-color)"
      : "1px solid var(--border-color)"};
  box-shadow: ${({ selected }) =>
    selected ? "0 0 10px rgba(0,0,0,0.1)" : "none"};
  transition: all 0.2s ease-in-out;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 70vh;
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

/* ---------------- Component ---------------- */
const HomePlan = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px 0px -100px 0px",
  });

  const plans = ["Basic Plan", "Standard Plan", "Premium Plan"];
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [constraints, setConstraints] = React.useState({ left: 0, right: 0 });

  React.useEffect(() => {
    if (carouselRef.current) {
      const containerWidth = carouselRef.current.offsetWidth;
      const totalWidth = carouselRef.current.scrollWidth;
      const gap =
        parseFloat(
          getComputedStyle(carouselRef.current).columnGap ||
            getComputedStyle(carouselRef.current).gap ||
            "0"
        ) || 0;

      // Adjust so last card stops perfectly at edge
      setConstraints({
        left: -(totalWidth - containerWidth + gap),
        right: 0,
      });
    }
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        staggerChildren: 0.2,
      },
    },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
        delay: 0.2,
      },
    },
  };

  const descriptionVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
        delay: 0.3,
      },
    },
  };

  const plansGridVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        delay: 0.4,
        staggerChildren: 0.1,
      },
    },
  };

  const planBoxVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const carouselVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        delay: 0.4,
      },
    },
  };

  const mobileCardVariants = {
    hidden: {
      opacity: 0,
      x: 30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <Wrapper
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <Content variants={contentVariants}>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Our Impact in </SoftPeachSpan>
            <PrimaryDarkSpan>Real Time</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            We are a dedicated dermatology clinic committed to delivering
            advanced skin, hair, and aesthetic care in a comfortable and
            professional environment.
          </Description>
        </TextContainer>

        {/* Desktop / Tablet */}
        <PlansGrid variants={plansGridVariants}>
          {plans.map((plan, i) => (
            <PlanBox key={i} selected={i === 0} variants={planBoxVariants}>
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
        <CarouselWrapper variants={carouselVariants}>
          <CarouselTrack
            ref={carouselRef}
            drag="x"
            dragConstraints={constraints}
            whileTap={{ cursor: "grabbing" }}
          >
            {plans.map((plan, i) => (
              <PlanBox
                key={i}
                selected={i === 0}
                variants={mobileCardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ delay: 0.1 * i }}
              >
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
          </CarouselTrack>
        </CarouselWrapper>
      </Content>
    </Wrapper>
  );
};

export default HomePlan;
