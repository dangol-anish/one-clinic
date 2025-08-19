"use client";

import React, { useRef, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { motion, useAnimation } from "framer-motion";

const clinics = Array.from({ length: 3 }, (_, i) => ({
  id: i,
  name: `Clinic ${i + 1}`,
}));

const Wrapper = styled.div`
  width: 100%;
  overflow: hidden;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const CarouselHeading = styled.div`
  width: 90%;
  font-size: 16px;
  font-weight: 600;
`;

const CarouselContainer = styled.div`
  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 24px;
    overflow: visible;
  }
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 16px;
  padding: 16px;
  flex-wrap: nowrap;
  will-change: transform;

  @media (min-width: 768px) {
    display: contents;
  }
`;

const CarouselItem = styled.div`
  min-width: 200px;
  height: 150px;
  background-color: #eee;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (min-width: 768px) {
    min-width: auto;
  }
`;


const ClinicGrid: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const controlsTop = useAnimation();
  const controlsBottom = useAnimation();

  useEffect(() => {
    if (trackRef.current) {
      const width = trackRef.current.scrollWidth / 2; // because we duplicate items
      setTrackWidth(width);

      // Start auto-scroll
      controlsTop.start({
        x: [-width, 0],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 10,
            ease: "linear",
          },
        },
      });

      controlsBottom.start({
        x: [0, -width],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 10,
            ease: "linear",
          },
        },
      });
    }
  }, [controlsTop, controlsBottom]);

  return (
    <Wrapper>
      <CarouselHeading>
        Inside Our Clinic
      </CarouselHeading>
      <CarouselContainer>
        <CarouselTrack
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -trackWidth, right: 0 }}
          dragElastic={0.1}
          onDragStart={() => controlsTop.stop()}
          onDragEnd={() => {
            controlsTop.start({
              x: [-trackWidth, 0],
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 10,
                  ease: "linear",
                },
              },
            });
          }}
          animate={controlsTop}
        >
          {clinics.map((clinic) => (
            <CarouselItem key={clinic.id}>{clinic.name}</CarouselItem>
          ))}
          {clinics.map((clinic) => (
            <CarouselItem key={`dup-${clinic.id}`}>{clinic.name}</CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselContainer>

      <CarouselContainer>
        <CarouselTrack
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -trackWidth, right: 0 }}
          dragElastic={0.1}
          onDragStart={() => controlsBottom.stop()}
          onDragEnd={() => {
            controlsBottom.start({
              x: [0, -trackWidth],
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 10,
                  ease: "linear",
                },
              },
            });
          }}
          animate={controlsBottom}
        >
          {clinics.map((clinic) => (
            <CarouselItem key={clinic.id}>{clinic.name}</CarouselItem>
          ))}
          {clinics.map((clinic) => (
            <CarouselItem key={`dup-${clinic.id}`}>{clinic.name}</CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselContainer>
    </Wrapper>
  );
};

export default ClinicGrid;
