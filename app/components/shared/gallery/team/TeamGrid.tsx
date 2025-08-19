"use client";

import React, { useRef, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { motion, useAnimation } from "framer-motion";

const clinics = Array.from({ length: 3}, (_, i) => ({
  id: i,
  name: `Clinic ${i + 1}`,
}));

      const directionTop = "left"; // or "right"
      const directionBottom = "right";

const Wrapper = styled.div`
  width: 100%;
  overflow: hidden;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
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
const CarouselHeading = styled.div`
  width: 90%;
  font-size: 16px;
  font-weight: 600;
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

const TeamGrid: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    if (trackRef.current) {
      const width = trackRef.current.scrollWidth / 2; // half, because we will duplicate
      setTrackWidth(width);
    }
  }, []);

  return (
    <Wrapper>
          <CarouselHeading>
        Our Team in Action
      </CarouselHeading>
      <CarouselContainer>
        
        <CarouselTrack
          ref={trackRef}
    

animate={{ x: directionTop === "left" ? [-trackWidth, 0] : [0, -trackWidth] }}

          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 10,
              ease: "linear",
            },
          }}
        >
          {/* Original items */}
          {clinics.map((clinic) => (
            <CarouselItem key={clinic.id}>{clinic.name}</CarouselItem>
          ))}
          {/* Duplicate items for seamless scroll */}
          {clinics.map((clinic) => (
            <CarouselItem key={`dup-${clinic.id}`}>{clinic.name}</CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselContainer>
          <CarouselContainer>
        <CarouselTrack
          ref={trackRef}
    

animate={{ x: directionBottom === "right" ? [0, -trackWidth]: [-trackWidth, 0]   }}

          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 10,
              ease: "linear",
            },
          }}
        >
          {/* Original items */}
          {clinics.map((clinic) => (
            <CarouselItem key={clinic.id}>{clinic.name}</CarouselItem>
          ))}
          {/* Duplicate items for seamless scroll */}
          {clinics.map((clinic) => (
            <CarouselItem key={`dup-${clinic.id}`}>{clinic.name}</CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselContainer>
    </Wrapper>
  );
};

export default TeamGrid;
