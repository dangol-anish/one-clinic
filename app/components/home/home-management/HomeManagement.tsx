"use client";
import styled from "@emotion/styled";
import React, { useRef } from "react";
import {
  motion,
  TargetAndTransition,
  TargetResolver,
  useInView,
} from "framer-motion";
import Image from "next/image";
import HomeBannerStills from "../home-banner-stills";
import HomeCarousel from "../home-carousel";

const Wrapper = styled(motion.div)`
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
    border-radius: 20px;
    margin-bottom: 2vh;
  }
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
  margin-top: 2em;

  @media (max-width: 768px) {
    min-width: 95vw;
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
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const Text = styled(motion.div)`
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

const BannerImage = styled(motion.div)`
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

const LeftStills = styled(motion.div)`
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

const RightStills = styled(motion.div)`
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

const ImageContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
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

const CarouselWrapper = styled(motion.div)`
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
      ease: "easeOut" as const,
    },
  }),
};

const floatAnimation: TargetAndTransition = {
  y: [0, -5, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    repeatType: "loop" as const,
    ease: "easeInOut" as const,
  },
};

const HomeManagement = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px 0px -100px 0px",
  });

  // Animation variants for scroll-triggered animations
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

  const bannerVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        delay: 0.4,
      },
    },
  };

  const laptopVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut" as const,
        delay: 0.6,
      },
    },
  };

  const stillsContainerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        delay: 0.8,
        staggerChildren: 0.15,
      },
    },
  };

  const carouselVariants = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        delay: 1.2,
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

      <BannerImage variants={bannerVariants}>
        <LeftStills variants={stillsContainerVariants}>
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="View all registered users" />
          </motion.div>

          <motion.div
            custom={0.2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="User Activity Tracking" />
          </motion.div>

          <motion.div
            custom={0.4}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Financial Overview" />
          </motion.div>
        </LeftStills>

        <ImageContainer
          variants={laptopVariants}
          whileInView={{
            ...floatAnimation,
            transition: {
              ...floatAnimation.transition,
              delay: 1,
            },
          }}
          viewport={{ once: true }}
        >
          <StyledImage
            src="/home/laptop.svg"
            width={400}
            height={400}
            alt="laptop"
          />
        </ImageContainer>

        <RightStills variants={stillsContainerVariants}>
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Role & Permission Control" />
          </motion.div>

          <motion.div
            custom={0.2}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Quick Appointment Booking" />
          </motion.div>

          <motion.div
            custom={0.4}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stillsVariants}
            whileInView={floatAnimation}
            viewport={{ once: true }}
          >
            <HomeBannerStills text="Staff Management" />
          </motion.div>
        </RightStills>
      </BannerImage>

      <CarouselWrapper variants={carouselVariants}>
        <HomeCarousel />
      </CarouselWrapper>
    </Wrapper>
  );
};

export default HomeManagement;
