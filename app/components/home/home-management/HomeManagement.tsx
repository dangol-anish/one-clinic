"use client";
import styled from "@emotion/styled";
import React from "react";

import Image from "next/image";
import HomeBannerStills from "../home-banner-stills";
import HomeCarousel from "../home-carousel";
import { motion, TargetAndTransition, TargetResolver } from "framer-motion";

const Wrapper = styled.div`
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;
    margin-bottom: 5vh;


  @media (max-width: 768px) {
    margin-top:
    border-radius: 20px;
      margin-bottom: 2vh;
  }
`;

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
  min-width: 80vw;
  max-height: 45vh;
  margin-top: 2em;

  @media (max-width: 768px) {
    min-width: 95vw;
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
    font-size: var(--font-h2-size); /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--text-secondary);

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Text = styled.div`
  color: black;
  width: 100%;
  max-width: 700px;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    width: 90%;
  }
`;

const BannerImage = styled.div`
  height: 60vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 0;

  @media (max-width: 1024px) {
    height: 50vh;
  }

  @media (max-width: 600px) {
    height: auto;
    flex-direction: column;
    gap: 1.5rem;
  }
`;

const LeftStills = styled.div`
  position: absolute;
  top: 50%;
  left: 5vw;
  transform: translateY(-60%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10;

  @media (max-width: 1024px) {
    display: none;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const RightStills = styled.div`
  position: absolute;
  top: 50%;
  right: 5vw;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10;

  @media (max-width: 1024px) {
    display: none;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const StyledImage = styled(Image)`
  object-fit: contain;
  object-position: center center;
  width: 800px;
  height: 800px;

  @media (max-width: 1024px) {
    width: 600px;
    height: 600px;
  }

  @media (max-width: 600px) {
    width: 100%;
    max-width: 360px;
    height: auto;
  }
`;

const Highlight = styled.div`
  color: var(--highlight);
  display: inline;
`;

const CarouselWrapper = styled.div`
  width: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-height: 90%;

  @media (max-width: 768px) {
    width: 90%;

    margin-bottom: 2em;
  }
`;

const stillsVariants: Record<string, TargetAndTransition | TargetResolver> = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const floatAnimation: TargetAndTransition = {
  y: [0, -5, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    repeatType: "loop",
    ease: "easeInOut",
  },
};

const HomeManagement = () => {
  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>
            <Highlight>Built for seamless </Highlight>
            clinic management
          </Heading>
          <Description>
            Gain full control over matchroom operations, user moderation, wallet
            transactions, and reporting workflows — all in one place.
          </Description>
        </Text>
      </Content>
      <BannerImage>
        <LeftStills>
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="View all registered users" />
          </motion.div>

          <motion.div
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="User Activity Tracking" />
          </motion.div>

          <motion.div
            custom={0.4}
            initial="hidden"
            animate="visible"
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Financial Overview" />
          </motion.div>
        </LeftStills>

        <StyledImage
          src="/home/laptop.svg"
          width={400}
          height={400}
          alt="laptop"
        />

        <RightStills>
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Role & Permission Control" />
          </motion.div>

          <motion.div
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Quick Appointment Booking" />
          </motion.div>

          <motion.div
            custom={0.4}
            initial="hidden"
            animate="visible"
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Staff Management" />
          </motion.div>
        </RightStills>
      </BannerImage>
      <CarouselWrapper>
        <HomeCarousel />
      </CarouselWrapper>
    </Wrapper>
  );
};

export default HomeManagement;
