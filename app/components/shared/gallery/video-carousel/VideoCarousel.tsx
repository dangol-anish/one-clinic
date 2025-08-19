"use client";

import React, { useState, useRef } from "react";
import styled from "@emotion/styled";
import { useSwipeable } from "react-swipeable";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import LeftArrowImg from "@/public/gallery/LeftArrow.svg";
import RightArrowImg from "@/public/gallery/RightArrow.svg";
import PlayButtonImg from "@/public/gallery/PlayButton.svg"; // Your custom play button image

const videos = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4"
];


const Wrapper = styled.div`
  width: 100%;
  overflow: hidden;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;


const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 800px;
  margin: auto;
  overflow: hidden;
  height: 0;
  padding-top: 56.25%;
`;

const VideoContainer = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  
  padding: 1em 0;
  display: flex;
  justify-content: center;
  
  video {
    width: 90%;
    height: 100%;
    object-fit: cover;
    border-radius: 12px;
  }
`;

const Arrow = styled.div<{ position: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${(props) => (props.position === "left" ? "left: 25px;" : "right: 25px;")}
  transform: translateY(-50%);
  width: 100px;   // bigger arrow
  height: 100px;  // bigger arrow
  cursor: pointer;
  z-index: 10;

  @media(max-width: 480px){
    width: 45px;   // slightly smaller on mobile
    height: 45px;
  }
`;

const PlayButton = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
  cursor: pointer;

  img {
    width: 50px;   // smaller play button
    height: 50px;

    @media(max-width: 480px){
      width: 25px;  // smaller on mobile
      height: 25px;
    }
  }
`;


const CarouselHeading = styled.div`
  width: 90%;
  font-size: 16px;
  font-weight: 600;
`;


const VideoCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const prev = () => setCurrent((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  const next = () => setCurrent((prev) => (prev === videos.length - 1 ? 0 : prev + 1));

  const handlers = useSwipeable({
    onSwipedLeft: () => next(),
    onSwipedRight: () => prev(),
    trackMouse: true,
    preventScrollOnSwipe: true
  });

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <Wrapper>
     <CarouselHeading>
        Visual Tour
      </CarouselHeading>
       <CarouselWrapper {...handlers}>
      <Arrow position="left" onClick={prev}>
        <Image src={LeftArrowImg} alt="Left" width={100} height={100} />
      </Arrow>
      <Arrow position="right" onClick={next}>
        <Image src={RightArrowImg} alt="Right" width={40} height={40} />
      </Arrow>

      <AnimatePresence initial={false}>
        <VideoContainer
          key={current}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <video ref={videoRef} src={videos[current]} />
          {!isPlaying && (
            <PlayButton onClick={togglePlay}>
              <Image src={PlayButtonImg} alt="Play" width={60} height={60} />
            </PlayButton>
          )}
        </VideoContainer>
      </AnimatePresence>
    </CarouselWrapper>
    </Wrapper>
 
  );
};

export default VideoCarousel;
