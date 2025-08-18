"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import BannerImage from "../../../../../public/about-us/banner.svg";
import ServicesHeroSection from "./ServicesHeroSection";
import Image from "next/image";

const Container = styled(motion.div)`
  width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
  padding-top: 2rem;
  padding-bottom: 2rem;
  position: relative;


  /* Mobile (< 640px) */
  @media (max-width: 639px) {
    padding: 0 0.5rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  /* Tablet (≥ 640px and < 1024px) */
  @media (min-width: 640px) and (max-width: 1023px) {
    padding: 0 2rem;
    padding-top: 2rem;
    padding-bottom: 2rem;
  }

  /* Large (≥ 1024px) */
  @media (min-width: 1024px) {
    padding: 0 4rem;
    padding-top: 1.5rem;
    padding-bottom: 2rem;
    display: flex;
    justify-content: center;
 
   

  }
`;


const GridContainer = styled.div`
  display: grid;
  gap: 3rem;
  align-items: stretch; /* <-- ensures children take full height of grid row */


  /* Mobile (default) - 1 column */
  grid-template-columns: 1fr;

  /* Tablet (≥ 768px and < 1024px) - 2 columns */
  @media (min-width: 768px) and (max-width: 1023px) {
    grid-template-columns: 1fr 1fr;
  }

  /* Large screens (≥ 1024px) */
  @media (min-width: 1024px) {
  
    grid-template-columns: 1fr 1fr;
    width: 90%;
    justify-content: center;
    align-items: center;
  }
`;



const ImageWrapper = styled(motion.div)`
  position: relative;
  display: none; /* Hidden on mobile */
  height: 100%; /* Take full height of the grid row */

  /* Tablet (≥ 768px) */
  @media (min-width: 768px) {
    display: flex;
    justify-content: flex-end;
    align-items: flex-end; /* Align image to bottom */

    border-radius: 100%;
    overflow: hidden;
  }

  /* Large (≥ 1024px) */
  @media (min-width: 1024px) {
    justify-content: flex-end;
    align-items: flex-end;
   
  }
`;



// More subtle animation variants
const containerVariants = {
  hidden: {
    opacity: 0,
    y: 30, // Reduced from 100
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    x: 20, // Reduced from 50
    scale: 0.95, // Reduced from 0.9
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
};




export default function ServicesHeroContainer() {
  return (
    <Container
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6, ease: "easeOut" }} // Reduced duration from 0.8
    >
 
  
      <GridContainer>
        <ServicesHeroSection/>
        <ImageWrapper
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3, duration: 0.6 }} // Reduced delay and duration
        >
         <Image
         src={BannerImage}
         width={600}
         height={600}
         alt="Banner Image"
         />
        
        </ImageWrapper>
      </GridContainer>
    </Container>
  );
}
