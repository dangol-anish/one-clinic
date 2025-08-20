"use client";

import React, { useRef, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { motion, useAnimation } from "framer-motion";
import ClinicOne from "@/public/gallery/ClinicGallery/ClinicOne.svg";
import ClinicTwo from "@/public/gallery/ClinicGallery/ClinicTwo.svg";
import ClinicThree from "@/public/gallery/ClinicGallery/ClinicThree.svg";
import ClinicFour from "@/public/gallery/ClinicGallery/ClinicFour.svg";
import ClinicFive from "@/public/gallery/ClinicGallery/ClinicFive.svg";
import ClinicSix from "@/public/gallery/ClinicGallery/ClinicSix.svg";
import Image from "next/image";

const clinics = [
  { id: 1, img: ClinicOne },
  { id: 2, img: ClinicTwo },
  { id: 3, img: ClinicThree },
  { id: 4, img: ClinicFour },
  { id: 5, img: ClinicFive },
  { id: 6, img: ClinicSix },
];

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
  margin-bottom: 16px;

   @media (min-width: 768px) {
    width: 80%;
font-family: Urbanist;
font-size: 28px;
font-style: normal;
font-weight: 600;
line-height: 140%; /* 39.2px */
  }
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 16px;
  padding: 16px;
  flex-wrap: nowrap;
  will-change: transform;

  @media (min-width: 768px) {
    display: none; // hide mobile carousel on desktop
  }
`;

const DesktopGrid = styled.div`
  display: none;

  @media (min-width: 768px) {

  width: 80%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 24px;

  }
`;

const CarouselItem = styled.div`
  position: relative;  /* REQUIRED for <Image fill /> */
  min-width: 200px;
  height: 150px;
  border-radius: 12px;
  overflow: hidden; /* crop image */
  flex-shrink: 0;

  @media (min-width: 768px) {
    min-width: auto;
    min-height: 300px;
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
            duration: 40,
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
            duration: 40,
            ease: "linear",
          },
        },
      });
    }
  }, [controlsTop, controlsBottom]);

  return (
    <Wrapper>
      <CarouselHeading>Inside Our Clinic</CarouselHeading>

      {/* Mobile Carousel */}
      <CarouselTrack
        ref={trackRef}
        drag="x"
        dragConstraints={{ left: -trackWidth, right: 0 }}
        dragElastic={0.1}
        onDragStart={() => controlsTop.stop()}
        onDragEnd={() =>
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
          })
        }
        animate={controlsTop}
      >
        {clinics.map((clinic) => (
          <CarouselItem key={clinic.id}>
               <Image src={clinic.img} alt={`Clinic ${clinic.id}`} fill />
          </CarouselItem>
        ))}
        {clinics.map((clinic) => (
          <CarouselItem key={`dup-${clinic.id}`}>   <Image src={clinic.img} alt={`Clinic ${clinic.id}`} fill /></CarouselItem>
        ))}
      </CarouselTrack>

      <CarouselTrack
        ref={trackRef}
        drag="x"
        dragConstraints={{ left: -trackWidth, right: 0 }}
        dragElastic={0.1}
        onDragStart={() => controlsBottom.stop()}
        onDragEnd={() =>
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
          })
        }
        animate={controlsBottom}
      >
        {clinics.map((clinic) => (
          <CarouselItem key={clinic.id}>   <Image src={clinic.img} alt={`Clinic ${clinic.id}`} fill /></CarouselItem>
        ))}
        {clinics.map((clinic) => (
          <CarouselItem key={`dup-${clinic.id}`}>   <Image src={clinic.img} alt={`Clinic ${clinic.id}`} fill /></CarouselItem>
        ))}
      </CarouselTrack>

      {/* Desktop Grid */}
      <DesktopGrid>
        {clinics.map((clinic) => (
          <CarouselItem key={clinic.id}>   <Image src={clinic.img} alt={`Clinic ${clinic.id}`} fill /></CarouselItem>
        ))}
      </DesktopGrid>
    </Wrapper>
  );
};

export default ClinicGrid;
