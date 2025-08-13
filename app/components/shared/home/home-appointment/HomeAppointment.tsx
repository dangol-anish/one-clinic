"use client";
import styled from "@emotion/styled";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect } from "react";
import Image from "next/image";

/* ---------------- Styled Components ---------------- */

const Main = styled.span``;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  background: var(--main-linear);
  gap: 4rem;
  padding-bottom: 5em;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 6em;
    align-items: center;
    justify-content: center;
    height:85vh;

  }
`;

const PhoneContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const PhoneImageWrapper = styled.div`
  width: 300px;
  height: 600px;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 900px) {
    width: 280px;
    height: 560px;
  }
`;

/* Desktop/Tablet right column — hidden on mobile */
const StepsViewport = styled.div`
  margin-left: 4em;



  @media (max-width: 900px) {
    display: none;
  }
`;

const StepsTrack = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
`;

const StepCard = styled.div<{ active?: boolean }>`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  opacity: ${({ active }) => (active ? 1 : 0.5)};
  transform: scale(${({ active }) => (active ? 1 : 0.98)});
  transition: all 0.3s ease;
`;

const StepTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--heading);
`;

const StepDesc = styled.p`
  font-size: 1rem;
  color: var(--description);
`;

/* Mobile-only step card — appears below phone */
const MobileStepWrapper = styled.div`
  display: none;
  width: 100%;
  align-items: center;
  justify-content: center;

  @media (max-width: 900px) {
    display: flex;
  }
`;

const MobileStepCard = styled(motion.div)`
  background: white;
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  width: min(680px, 90vw);
  text-align: left;
`;

/* Headline */
const HeadlineContainer = styled.div`
  padding: 4rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: var(--main-linear);

  @media (max-width: 640px) {
    gap: 12px;
  }
`;

const MainHeadline = styled.h2`
  font-size: var(--font-h2-size);
  line-height: 1.3;
  font-weight: var(--font-h1-weight);

  @media (min-width: 768px) {
    font-size: var(--font-h2-size);
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size);
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary) !important;
`;

const Description = styled.p`
  display: none;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto;
  text-align: center;
  padding: 0 12px;
  font-size: var(--font-h4-size);

  @media (min-width: 768px) {
    display: flex;
    font-size: var(--font-h4-size);
    max-width: 70%;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h4-size);
    max-width: 80%;
  }
`;

/* ---------------- Data ---------------- */
const steps = [
  {
    title: "01 Select a Procedure",
    desc: "Choose the treatment, test, or service you're looking for.",
    img: "/home/home-phone/phone1.svg",
  },
  {
    title: "02 Choose a Doctor",
    desc: "Pick from a list of available specialists for your selected procedure.",
    img: "/home/home-phone/phone2.svg",
  },
  {
    title: "03 Pick a Time Slot",
    desc: "Select a convenient date and time from the doctor's calendar.",
    img: "/home/home-phone/phone3.svg",
  },
  {
    title: "04 Confirm & Pay",
    desc: "Review your appointment details and complete the booking process.",
    img: "/home/home-phone/phone4.svg",
  },
  {
    title: "05 Receive Confirmation",
    desc: "You'll receive an SMS/email with your confirmed appointment details.",
    img: "/home/home-phone/phone5.svg",
  },
  {
    title: "06 Visit the Clinic",
    desc: "Arrive on time and meet your doctor for your appointment.",
    img: "/home/home-phone/phone6.svg",
  },
  {
    title: "07 Follow-up Care",
    desc: "Book follow-up appointments and get post-care tips easily.",
    img: "/home/home-phone/phone7.svg",
  },
];

/* ---------------- Component ---------------- */
export default function AppointmentCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-advance every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // The 4 visible steps on desktop/tablet
  const visibleSteps = Array.from({ length: 4 }, (_, i) => {
    return steps[(current + i) % steps.length];
  });

  return (
    <>
      <Main>
        <HeadlineContainer>
          <MainHeadline>
            <SoftPeachSpan>Our Promise </SoftPeachSpan>
            <PrimaryDarkSpan> to you -</PrimaryDarkSpan>
            <br />
            <PrimaryDarkSpan> Why Trust Our Dermatology Clinic?</PrimaryDarkSpan>
          </MainHeadline>
          <Description>
            Lorem ipsum dolor sit amet consectetur. Platea sed in velit
            pellentesque sodales sodales semper. Tempor donec mattis at varius
            aliquam quis tortor.
          </Description>
        </HeadlineContainer>

        <Wrapper>
          {/* Left — Phone */}
          <PhoneContainer>
            <AnimatePresence mode="wait">
              <motion.div
                key={steps[current].img}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
                exit={{ opacity: 0, y: -30, transition: { duration: 0.5 } }}
              >
                <PhoneImageWrapper>
                  <Image
                    src={steps[current].img}
                    alt="phone"
                    width={300}
                    height={600}
                    style={{ objectFit: "contain" }}
                    priority
                  />
                </PhoneImageWrapper>
              </motion.div>
            </AnimatePresence>
          </PhoneContainer>

          {/* Right — Steps list (hidden on mobile) */}
          <StepsViewport>
            <StepsTrack
              key={current}
              initial={{ y: 0 }}
              animate={{ y: 20 }}
              transition={{ duration: 0.5 }}
            >
              {visibleSteps.map((step, i) => (
                <StepCard key={`${step.title}-${i}`} active={i === 0}>
                  <StepTitle>{step.title}</StepTitle>
                  <StepDesc>{step.desc}</StepDesc>
                </StepCard>
              ))}
            </StepsTrack>
          </StepsViewport>

          {/* Mobile — single step below phone (shown only on <=900px) */}
          <MobileStepWrapper>
            <AnimatePresence mode="wait">
              <MobileStepCard
                key={steps[current].title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.35 } }}
                exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
              >
                <StepTitle>{steps[current].title}</StepTitle>
                <StepDesc>{steps[current].desc}</StepDesc>
              </MobileStepCard>
            </AnimatePresence>
          </MobileStepWrapper>
        </Wrapper>
      </Main>
    </>
  );
}
