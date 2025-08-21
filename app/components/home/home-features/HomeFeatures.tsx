"use client";
import styled from "@emotion/styled";
import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import FeatureBadge from "./feature-badges/FeatureBadge";
import Image from "next/image";

// ========== Styled Components ==========

const Wrapper = styled(motion.div)`
  min-height: 100vh;
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;

  @media (max-width: 768px) {
    margin: 0 1rem;
    border-radius: 20px;
  }
`;

const Heading = styled(motion.h1)`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: var(--heading);
  padding-bottom: 0.5em;
  color: black;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const Text = styled(motion.div)`
  color: black;
  width: 60%;
  height: 100%;
  z-index: 999;
  display: flex;
  flex-direction: column;
  margin-top: 2em;

  @media (max-width: 768px) {
    width: 80%;
    align-items: center;
    text-align: center;
  }

  @media (max-width: 480px) {
    width: 95%;
    color: black;
  }
`;

const FeatureHeading = styled(motion.div)`
  font-size: 24px;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 22px;
  }

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

const FeatureDescription = styled(motion.div)`
  color: var(--text-light);
  font-size: 18px;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 17px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const FeatureListItem = styled(motion.li)`
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.75rem;
  font-size: 18px;
  line-height: 1.4;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.7em;
    width: 10px;
    height: 10px;
    background-color: var(--primary-color);
    border-radius: 50%;
    transform: translateY(-50%);
  }

  @media (max-width: 768px) {
    font-size: 17px;
    padding-left: 1.3rem;

    &::before {
      width: 9px;
      height: 9px;
    }
  }

  @media (max-width: 480px) {
    font-size: 16px;
    padding-left: 1.2rem;

    &::before {
      width: 8px;
      height: 8px;
    }
  }
`;

const FeatureContainer = styled(motion.div)`
  display: flex;
  gap: 20px;
  padding-top: 1em;

  @media (max-width: 480px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
`;

const FeaturesDescription = styled(motion.div)`
  display: flex;
  margin-top: 3vh;
  width: 80%;
  flex-direction: row;

  justify-content: space-between;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 90%;
  }
`;

const FeaturesDescriptionText = styled(motion.div)`
  flex: 1;
  width: 100vw;
  color: black;

  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    text-align: justify;
    width: 100%;
  }
`;

const FeaturesDescriptionImage = styled(motion.div)`
  display: flex;
  justify-content: flex-end;
  margin-top: 1em;
  @media (max-width: 768px) {
    width: 100%;
    display: flex;
    justify-content: center;
    border-radius: 15px;
  }
`;

const StyledImage = styled(Image)`
  object-fit: contain;
  border-radius: 20px;
`;

const FeatureList = styled(motion.ul)`
  list-style: none;
  margin-top: 1rem;
`;

const Content = styled(motion.div)`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
  min-width: 80vw;
  max-height: 45vh;

  @media (max-width: 768px) {
    min-width: 95vw;
  }
`;

const Highlight = styled.div`
  color: var(--highlight);
  display: inline;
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

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    padding-top: 1em;
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

// ========== Component Logic ==========

const featureList = [
  "Track daily appointments, cancellations, and no-shows instantly",
  "Monitor revenue, outstanding payments, and transactions in real time",
  "View lab test activity and report readiness status live",
  "Measure doctor availability, workload, and consultation history",
  "Identify peak hours and optimize clinic scheduling accordingly",
];

const features = [
  {
    id: 0,
    heading: "Built for seamless clinic management",
    description:
      "Designed to simplify operations, elevate patient care, and empower your clinic team — all with ease and precision.",
    list: [
      "Track daily appointments, cancellations, and no-shows instantly",
      "Monitor revenue, outstanding payments, and transactions in real time",
      "View lab test activity and report readiness status live",
      "Measure doctor availability, workload, and consultation history",
      "Identify peak hours and optimize clinic scheduling accordingly",
    ],
    image: "/home/mobile.svg",
  },
  {
    id: 1,
    heading: "Smart Scheduling",
    description:
      "Optimize appointments and reduce patient wait times with intelligent scheduling tools.",
    list: [
      "Auto-detect overlapping bookings",
      "View doctor workload in real time",
      "Notify patients instantly about reschedules",
    ],
    image: "/home/mobile.svg", // reuse same image
  },
  {
    id: 2,
    heading: "Financial Insights",
    description:
      "Track revenue and expenses with precision for better financial decisions.",
    list: [
      "Monitor transactions live",
      "Get insights on outstanding payments",
      "Simplify monthly financial reports",
    ],
    image: "/home/mobile.svg", // same image again
  },
  {
    id: 3,
    heading: "Patient Care",
    description:
      "Elevate patient experience with personalized care and instant updates.",
    list: [
      "Access patient history instantly",
      "Share lab results securely",
      "Track follow-ups and reminders",
    ],
    image: "/home/mobile.svg", // same image
  },
  {
    id: 4,
    heading: "Team Productivity",
    description:
      "Empower your staff with tools that streamline collaboration and reduce workload.",
    list: [
      "Assign tasks easily",
      "Measure doctor and nurse workload",
      "Enable smooth communication",
    ],
    image: "/home/mobile.svg", // same image
  },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px 0px -100px 0px",
  });

  const [activeFeature, setActiveFeature] = useState(0);
  const currentFeature = features[activeFeature];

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
        staggerChildren: 0.15,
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

  const badgesVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        delay: 0.4,
      },
    },
  };

  const featureContentVariants = {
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
        delay: 0.5,
      },
    },
  };

  const listItemVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      x: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.7,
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
      </Content>

      {/* Badges */}
      <FeatureContainer variants={badgesVariants}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.9 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  duration: 0.5,
                  ease: "easeOut" as const,
                  delay: 0.1 * index,
                },
              },
            }}
          >
            <FeatureBadge
              variant={activeFeature === index ? "full" : "outline"}
              onClick={() => setActiveFeature(index)}
            />
          </motion.div>
        ))}
      </FeatureContainer>

      {/* Content below */}
      <FeaturesDescription variants={featureContentVariants}>
        <FeaturesDescriptionText>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" as const }}
            >
              <FeatureHeading>{currentFeature.heading}</FeatureHeading>
              <FeatureDescription>
                {currentFeature.description}
              </FeatureDescription>
              <FeatureList>
                {currentFeature.list.map((item, i) => (
                  <FeatureListItem
                    key={i}
                    variants={listItemVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{
                      delay: 0.1 * i,
                    }}
                  >
                    {item}
                  </FeatureListItem>
                ))}
              </FeatureList>
            </motion.div>
          </AnimatePresence>
        </FeaturesDescriptionText>

        <FeaturesDescriptionImage>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeOut" as const }}
            >
              <StyledImage
                src={currentFeature.image}
                width={220}
                height={10}
                alt="mobile"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </FeaturesDescriptionImage>
      </FeaturesDescription>
    </Wrapper>
  );
};

export default FeaturesSection;
