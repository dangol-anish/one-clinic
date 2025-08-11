// "use client";
// import styled from "@emotion/styled";
// import React, { useState, useEffect } from "react";
// import HomeImpactCards from "./home-impact-cards/HomeImpactCards";



// type HomeImpactCardsProps = {
//   cardsToShow: CardType[];
// };

// const Wrapper = styled.div`
//   min-height: 70vh;
//   margin: 0 2vw;
//   border-radius: 50px;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   position: relative;
//   color: black;
//   gap: 1rem;
// `;


// const Heading = styled.h1`
//   font-size: 28px;
//   font-weight: 600;
//   color: var(--heading);

//   @media (max-width: 900px) {
//     font-size: 24px;
//   }

//   @media (max-width: 500px) {
//     font-size: 20px;
//   }
// `;

// const Description = styled.p`
//   font-size: 20px;
//   font-weight: 400;
//   color: var(--description);

//   @media (max-width: 900px) {
//     font-size: 18px;
//   }

//   @media (max-width: 500px) {
//     font-size: 16px;
//   }
// `;

// const Text = styled.div`
//   color: black;
//   width: 60%;
//   height: 100%;
//   z-index: 999;
//   display: flex;
//   flex-direction: column;

//   @media (max-width: 900px) {
//     width: 80%;
//     margin: 0 auto;
//     text-align: center;
//   }

//   @media (max-width: 500px) {
//     width: 95%;
//   }
// `;

// const Content = styled.div`
//   z-index: 1;
//   position: relative;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   padding: 2rem;
//   text-align: center;
//   min-width: 80vw;
//   max-height: 45vh;
// `;

// const CardsContainer = styled.div`
//   display: flex;
//   gap: 2rem;
//   width: 100%;
//   justify-content: center;

//   @media (max-width: 480px) {
//     /* center the single card on mobile */
//     justify-content: center;
//   }
// `;

// const cardsData = [
//   {
//     icon: "/home/home-cards/card1.svg",
//     heading: "Appointments Managed",
//     description: "Gamers and creators who engage with your platform everyday",
//     badge: "+2500 Appointment",
//   },
//   {
//     icon: "/home/home-cards/card2.svg",
//     heading: "New Users",
//     description: "Fresh gamers joining daily",
//     badge: "+1800 Users",
//   },
//   {
//     icon: "/home/home-cards/card3.svg",
//     heading: "Games Played",
//     description: "Count of games played by community",
//     badge: "+3000 Games",
//   },
//   {
//     icon: "/home/home-cards/card4.svg",
//     heading: "Positive Reviews",
//     description: "Happy players sharing their experience",
//     badge: "+1200 Reviews",
//   },
// ];

// const HomeImpact = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth <= 480);
//     };

//     checkMobile();
//     window.addEventListener("resize", checkMobile);

//     return () => window.removeEventListener("resize", checkMobile);
//   }, []);

//   // Handle auto slide only on mobile
//   useEffect(() => {
//     if (!isMobile) {
//       setActiveIndex(0);
//       return;
//     }

//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % cardsData.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [isMobile]);

//   return (
//     <Wrapper>
//       <Content>
//         <Text>
//           <Heading>Our Impact in Real Time</Heading>
//           <Description>
//             Track the growth, engagement, and reliability of your clinic — from
//             appointments booked to daily active patients and team activity.
//           </Description>
//         </Text>
//       </Content>

//       <CardsContainer>
//         {isMobile ? (
//           // Show only one card at a time on mobile (carousel)
//           <HomeImpactCards cardsToShow={[cardsData[activeIndex]]} />
//         ) : (
//           // Show all cards side by side on desktop/tablet
//           <HomeImpactCards cardsToShow={cardsData} />
//         )}
//       </CardsContainer>
//     </Wrapper>
//   );
// };

// export default HomeImpact;



import React from 'react'

const HomeImpact = () => {
  return (
    <div>HomeImpact</div>
  )
}

export default HomeImpact