"use client";
import styled from "@emotion/styled";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/* ------------------- Base Styles ------------------- */
const Wrapper = styled.div`
  min-height: 90vh;
  background: var(--main-linear);

  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;


  /* Large desktops */
  @media (min-width: 1200px) {

  }

  /* Tablets & small laptops */
  @media (max-width: 1024px) {

height: 120vh;
   
  }

  /* Mobile landscape & portrait */
  @media (max-width: 768px) {

    min-height: 60vh;
    justify-content: flex-start; 
  }

  /* Small mobile */
 @media (max-width: 480px) {

  height: 30vh; 
 }
 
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
  font-size: 18px;
  font-weight: 400;
  color: var(--description);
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

const MainContent = styled.div`
  height: 90vh;
  width: 100vw;
  display: flex;
  justify-content: center;
`;

const ContentLeft = styled.div`
  height: 100vh;
  width: 35vw;
  position: relative;
  overflow: hidden;

`;

const ContentRight = styled.div`
  width: 60vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;

`;

const StepsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const StepCard = styled.div<{ isActive?: boolean }>`
  background: ${(props) =>
    props.isActive ? "#ffffff" : "rgba(255, 255, 255, 0.6)"};
  border-radius: 12px;

  position: relative;
  box-shadow: ${(props) =>
    props.isActive ? "0 4px 12px rgba(0, 0, 0, 0.1)" : "none"};
  transition: all 0.3s ease;
  display: flex;
  gap: 2rem;
`;

const StepNumber = styled.div<{ isActive?: boolean }>`
  position: absolute;
  top: 1rem;
  left: 1rem;
  font-size: 48px;
  font-weight: 700;
  color: ${(props) =>
    props.isActive ? "rgba(139, 92, 246, 0.3)" : "rgba(139, 92, 246, 0.1)"};
  line-height: 1;
`;

const StepContent = styled.div`
  margin-left: 4rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const StepTitle = styled.h3<{ isActive?: boolean }>`
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => (props.isActive ? "#1f2937" : "#9ca3af")};
  margin-bottom: 0.5rem;
`;

const StepDescription = styled.p<{ isActive?: boolean }>`
  font-size: 14px;
  color: ${(props) => (props.isActive ? "#4b5563" : "#d1d5db")};
  line-height: 1.5;
`;

const StyledImage = styled(Image)`
  width: 250px;
  height: 700px;
  @media (max-width: 1024px) {
  }
  @media (max-width: 600px) {

    width: 100%;
  height: 500px;
  }
`;
/* ------------------- Responsive Styles ------------------- */
const ResponsiveWrapper = styled(Wrapper)`
    max-height:85vh;
padding-top: 2em;
  @media (max-width: 900px) {
    min-height:95vh;
    
    box-sizing: border-box;
  }
`;

const ResponsiveContent = styled(Content)`

  padding: 2rem 1rem;
  min-width: auto;
  max-height: none;
  box-sizing: border-box;
`;

const ResponsiveContentRight = styled(ContentRight)`
width: 40vw;

 
  @media (max-width: 900px) {
    width: 100%;
    height: 12vh;
    display: flex;

 
  }
    
`;

const ResponsiveText = styled(Text)`
  width: 60%;
  @media (max-width: 900px) {
    width: 80%;
    margin: 0 auto;
    text-align: center;
  }
  @media (max-width: 500px) {
    width: 95%;
  }
`;

const ResponsiveHeading = styled(Heading)`
 font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: var(--heading);
  padding-bottom: 0.5em;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const ResponsiveDescription = styled(Description)`
  @media (max-width: 900px) {
    font-size: 16px;
  }
  @media (max-width: 500px) {
    font-size: 14px;
  }
`;

const ResponsiveMainContent = styled(MainContent)`
  display: flex;
  gap: 2em;


  /* Tablet screens */
  @media (max-width: 1024px) and (min-width: 768px) {
  width: 100%;
    flex-direction: column;
      align-items: center;
    gap: 1.5em;
    padding: 1em;
  
  }

  /* Mobile screens */
  @media (max-width: 767px) and (min-width: 481px) {
    flex-direction: column;
    align-items: center;
    height: 90vh;
    width: 100%;


  }

  /* Small mobile screens (extra small devices) */
  @media (max-width: 480px) {
     height: 70vh;
    flex-direction: column;

 



 width: 100%;

  }
`;



const ResponsiveContentLeft = styled(ContentLeft)`
  width: 50vw;  /* more space for desktop */
  height: 100vh;
  @media (max-width: 900px) {
    width: 100%;
 
  }
`;
const ResponsiveStepCard = styled(StepCard)`
  padding: 1rem 1.2rem;
  gap: 1rem;
  @media (max-width: 900px) {
    padding: 1rem;
  }
  @media (max-width: 500px) {
    
  }
`;

const ResponsiveStepNumber = styled(StepNumber)`
  font-size: 48px;
  @media (max-width: 900px) {
    font-size: 36px;
    top: 0.5rem;
    left: 0.5rem;
  }
  @media (max-width: 500px) {
    font-size: 28px;
    top: 0.25rem;
    left: 0.25rem;
  }
`;

const ResponsiveStepTitle = styled(StepTitle)`
  @media (max-width: 900px) {
    font-size: 16px;
  }
  @media (max-width: 500px) {
    font-size: 14px;
  }
`;

const ResponsiveStepDescription = styled(StepDescription)`
  @media (max-width: 900px) {
    font-size: 12px;
  }
  @media (max-width: 500px) {
    font-size: 11px;
  }
`;

const ResponsiveStepContent = styled(StepContent)`
  margin-left: 4rem;
  @media (max-width: 900px) {
    margin-left: 3rem;
  }
`;

/* ------------------- Slider Styles ------------------- */
const StepsWrapper = styled.div`
  overflow: hidden;

  width: 100%;
  @media (max-width: 900px) {
    height: 200px;
    box-sizing: border-box;
    


  }
`;

const SliderRow = styled(motion.div)`
  display: flex;
  gap: 10px;
`;

const MotionCard = styled(ResponsiveStepCard)`
  flex: 0 0 100%; /* each card takes full container width */
  box-sizing: border-box;
`;


 const steps = [
    {
      title: "1. Select a Procedure",
      desc: "Choose the treatment, test, or service you're looking for.",
    },
    {
      title: "Choose a Doctor",
      desc: "Pick from a list of available specialists for your selected procedure.",
    },
    {
      title: "Pick a Time Slot",
      desc: "Select a convenient date and time from the doctor's calendar.",
    },
    {
      title: "Confirm & Pay",
      desc: "Review your appointment details and complete the booking process.",
    },
  ];






/* ------------------- Component ------------------- */
const HomeAppointment = () => {
 

  const loopSteps = [...steps, ...steps];

  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
 const wrapperRef = React.useRef<HTMLDivElement>(null);
const [cardWidth, setCardWidth] = useState(0);

useEffect(() => {
  if (!wrapperRef.current) return;

  const firstCard = wrapperRef.current.querySelector(".slider-card");
  if (firstCard) {
    const gap = 10; // matches gap in SliderRow
    setCardWidth(firstCard.getBoundingClientRect().width + gap);
  }
}, [isMobile]);




  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 1000);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

useEffect(() => {
  if (!isMobile) return;
  const id = setInterval(() => {
    setIndex((prev) => (prev + 1) % steps.length);
  }, 3000);
  return () => clearInterval(id);
}, [isMobile, steps.length]);


  return (
    <ResponsiveWrapper>
      <ResponsiveContent>
        <ResponsiveText>
          <ResponsiveHeading>
            Built for seamless clinic management
          </ResponsiveHeading>
          <ResponsiveDescription>
            Designed to simplify operations elevate patient care and empower
            your clinic team - all with ease and precision.
          </ResponsiveDescription>
        </ResponsiveText>
      </ResponsiveContent>

      <ResponsiveMainContent>
   
       <StyledImage
  src="/home/mobile.svg"
  alt="mobile"
  width={100}   // or actual original width
  height={100}  // or actual original height
  style={{ objectFit: "contain" }}
/>

  

        <ResponsiveContentRight>
          {isMobile ? (
            // <StepsWrapper>
            //   <SliderRow
            //     animate={{ x: `-${(index % steps.length) * 90}%` }}
            //     transition={{ duration: 0.6, ease: "easeInOut" }}
            //   >
            //     {loopSteps.map((step, i) => (
            //       <MotionCard key={i} isActive>
            //         <ResponsiveStepNumber isActive>
            //           {String((i % steps.length) + 1).padStart(2, "0")}
            //         </ResponsiveStepNumber>
            //         <ResponsiveStepContent>
            //           <ResponsiveStepTitle isActive>
            //             {step.title}
            //           </ResponsiveStepTitle>
            //           <ResponsiveStepDescription isActive>
            //             {step.desc}
            //           </ResponsiveStepDescription>
            //         </ResponsiveStepContent>
            //       </MotionCard>
            //     ))}
            //   </SliderRow>
            // </StepsWrapper>

<StepsWrapper ref={wrapperRef}>
  <SliderRow
    animate={{ x: -index * cardWidth }}
    transition={{ duration: 0.6, ease: "easeInOut" }}
  >
    {loopSteps.map((step, i) => (
      <MotionCard key={i} className="slider-card" isActive>
        <ResponsiveStepNumber isActive>
          {String((i % steps.length) + 1).padStart(2, "0")}
        </ResponsiveStepNumber>
        <ResponsiveStepContent>
          <ResponsiveStepTitle isActive>
            {step.title}
          </ResponsiveStepTitle>
          <ResponsiveStepDescription isActive>
            {step.desc}
          </ResponsiveStepDescription>
        </ResponsiveStepContent>
      </MotionCard>
    ))}
  </SliderRow>
</StepsWrapper>


          ) : (
            <StepsContainer>
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: i === currentStep ? 1.02 : 1,
                    opacity: i === currentStep ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <ResponsiveStepCard isActive={i === currentStep}>
                    <ResponsiveStepNumber isActive={i === currentStep}>
                      {String(i + 1).padStart(2, "0")}
                    </ResponsiveStepNumber>
                    <ResponsiveStepContent>
                      <ResponsiveStepTitle isActive={i === currentStep}>
                        {step.title}
                      </ResponsiveStepTitle>
                      <ResponsiveStepDescription isActive={i === currentStep}>
                        {step.desc}
                      </ResponsiveStepDescription>
                    </ResponsiveStepContent>
                  </ResponsiveStepCard>
                </motion.div>
              ))}
            </StepsContainer>
          )}
        </ResponsiveContentRight>
      </ResponsiveMainContent>
    </ResponsiveWrapper>
  );
};

export default HomeAppointment;
