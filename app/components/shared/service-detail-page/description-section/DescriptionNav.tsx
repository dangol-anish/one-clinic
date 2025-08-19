"use client";

import React, { useState, useRef } from "react";
import styled from "@emotion/styled";
import LikeIcon from "@/public/service-detail/tab/Like.svg";
import DislikeIcon from "@/public/service-detail/tab/Dislike.svg";
import TickIcon from "@/public/service-detail/tab/Tick.svg";
import CrossIcon from "@/public/service-detail/tab/Cross.svg";
import Image from "next/image";

interface NavItemProps {
  active: boolean;
}

interface SectionRefs {
  [key: string]: HTMLDivElement | null;
}


const Wrapper = styled.div`

   @media (min-width: 768px) {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
 
  }
`;

const NavWrapper = styled.div`
  display: flex;
  overflow-x: auto;
  margin: 0 1em;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari */
  }
  border-bottom: 1px solid #e0e0e0;
 


   @media (min-width: 768px) {
   width: 80%;


  }
`;

const NavItem = styled.div<NavItemProps>`
  flex: 0 0 auto;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;


  @media (min-width: 768px) {
  font-size: 16px;
 padding: 10px 24px;

  }

  color: ${(props) => (props.active ? "var(--color-primary)" : "#333")};

  /* Borders when active */
  border-top: ${(props) =>
    props.active ? "1px solid #F2EFF6" : "transparent"};
  border-left: ${(props) =>
    props.active ? "1px solid #F2EFF6" : "transparent"};
  border-right: ${(props) =>
    props.active ? "1px solid #F2EFF6" : "transparent"};
  border-bottom: ${(props) =>
    props.active ? "3px solid var(--color-primary)" : "3px solid transparent"};

  /* Shadow above element when active */
  box-shadow: ${(props) =>
    props.active ? "0 -4px 6px rgba(229, 224, 224, 0.25)" : "none"};

  /* Rounded only at the top */
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;

  white-space: nowrap;
  transition: all 0.3s ease;

  &:hover {
    color: var(--color-primary);
  }
`;

const ContentContainer = styled.div`
  padding: 16px;
  padding-bottom: 0;
  font-size: 15px;
  color: #444;

  @media (min-width: 768px) {
   width: 80%;


  }
`;


const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
 

  @media (min-width: 768px) {
  width: 100%;

    grid-template-columns: 1fr 1fr;
    align-items: stretch; /* equal height */
  
  }
`;



const Section = styled.div`
  margin-top: 1em;

    @media (min-width: 768px) {
 display:flex;
 justify-content: space-between;

 margin-top: 3em;

  }
  
`;

const SectionDirection = styled.div`
  margin-top: 1em;

    @media (min-width: 768px) {
 display:flex;
 justify-content: space-between;
 flex-direction:column;
 

  }
  
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: bold;
  color: var(--color-black);
  margin-bottom: 16px;
`;

const SubTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: 12px;
  padding: 12px;
  border-radius: 8px;
  border-left: 4px solid;
`;


const DosDontsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: 768px) {
  display: flex;
 
  width: 100%;
 

  }
`;


const DosContainer = styled.div`
  background-color: var(--color-secondary);
  padding: 24px 4px;
  border-radius: 16px 0 0 16px;

  @media (min-width: 768px) {
    flex: 1; /* <-- Take equal space */
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  }
`;

const DontsContainer = styled.div`
  background-color: var(--color-secondary);
  padding: 24px 8px;
  border-radius: 0 16px 16px 0;

 @media (min-width: 768px) {
    flex: 1; /* <-- Take equal space */
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;

  }
`;



const DosTitle = styled.h3`
  font-size: 34px;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 4px;
`;

const DontsTitle = styled.h3`
  font-size: 34px;
  font-weight: 600;
  color: var(--color-highlight);
  margin-bottom: 16px;
  display: flex;
  align-items: center;

  font-size: 34px;
  font-weight: 700;

  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 4px;
`;

const List = styled.ul`
  padding: 10px;
  list-style: none;
  border-radius: 12px;
  margin: 0;
`;

const ListCare = styled.ul`
  list-style: none;
  border: 1px solid var(--foundation-violet);
  border-radius: 12px;
  margin: 0;
  padding: 12px 12px;

  @media (min-width: 768px) {
    height: 300px;
    margin-bottom: 1em;
  }
`;

const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 1em;
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 1.5;

   @media (min-width: 768px) {
     font-size: 16px;
  }
`;

const Bullet = styled.span`
  margin-right: 8px;
  margin-top: 2px;
  flex-shrink: 0;
`;

const BlueBullet = styled(Bullet)`
  color: #3b82f6;
`;

const GreenBullet = styled(Bullet)`
  color: #22c55e;
`;


const YellowBullet = styled(Bullet)`
  color: #eab308;
`;


const Box = styled(Bullet)`
width: 50%;
`;


const Paragraph = styled.p`
  line-height: 1.6;
  margin-bottom: 0px;
  color: var(--text-secondary);
  font-size: var(--font-body-size);
  text-align: justify;

    @media (min-width: 768px) {
    font-family: Urbanist;
font-size: 16px;
font-style: normal;
font-weight: 400;
line-height: 140%;


  }
`;

const Text = styled(Bullet)``;

const ReadMoreButton = styled.button`
  color: var(--color-primary);
  font-weight: 600;
  background: none;
  border: none;
  cursor: pointer;
  margin-top: 8px;
  font-size: 14px;
  padding: 0;

  
`;


const sections = [
  {
    key: "overview",
    label: "Overview",
    description1:
      "Botox (Botulinum toxin type A) is FDA-approved and commonly used in aesthetic medicine. Botox is a quick, non-surgical injectable that relaxes facial muscles to reduce wrinkles and fine lines. It's ideal for treating forehead creases, crow's feet, and frown lines. The treatment takes about 10–15 minutes, with minimal discomfort and no downtime. Results begin appearing within 3–5 days and last up to 3–4 months. It is one of the safest and most effective ways to soften dynamic wrinkles.",
    description2:
      "Botox (Botulinum toxin type A) is FDA-approved and commonly used in aesthetic medicine. Botox is a quick, non-surgical injectable that relaxes facial muscles to reduce wrinkles and fine lines. It's ideal for treating forehead creases, crow's feet, and frown lines. The treatment takes about 10–15 minutes, with minimal discomfort and no downtime. Results begin appearing within 3–5 days and last up to 3–4 months. It is one of the safest and most effective ways to soften dynamic wrinkles.",
  },
  {
    key: "prepost",
    label: "Pre & Post Care",
    preInstructions: [
      "Avoid alcohol for at least 24 hours before the procedure.",
      "Do not take blood-thinning medications (aspirin, ibuprofen) for 3–5 days prior, unless prescribed.",
      "Avoid using Retinol, AHAs, or exfoliants on the treatment area 2–3 days before.",
      "Let your provider know if you are pregnant, breastfeeding, or have a neurological condition.",
      "Avoid scheduling during active skin infections or cold sores near the treatment area.",
      "Stay hydrated and arrive with a clean, makeup-free face.",
    ],
    postInstructions: [
      "Do not lie down or bend over for 4 hours after treatment.",
      "Avoid touching, rubbing, or massaging the treated areas for at least 24 hours.",
      "Avoid intense physical activity or workouts for 24 hours.",
      "Refrain from facials, saunas, or steam rooms for 48 hours.",
      "Avoid alcohol and blood-thinners for another 24 hours post-procedure.",
      "Results typically appear in 3–7 days; avoid evaluating too early.",
      "Contact the clinic if you experience swelling, bruising, or headaches beyond 2–3 days.",
    ],
  },
  {
    key: "dos",
    label: "Do's & Don'ts",
    dos: [
      "Stay upright for 4–6 hours after treatment",
      "Gently move your facial muscles to help Botox settle",
      "Apply sunscreen regularly",
      "Return for follow-up if needed",
      "Use gentle skincare products post-treatment",
    ],
    donts: [
      "Don't touch, massage, or press the treated area",
      "Avoid strenuous exercise for 24 hours",
      "Don't consume alcohol right before or after",
      "Avoid facial treatments (e.g., facials or peels) for 48 hours",
      "Don't lie flat immediately after the procedure",
    ],
  },
  {
    key: "symptoms",
    label: "Symptoms",
    symptoms: [
      "Swelling or minor redness near the injection",
      "Avoid the blood thinning medications (aspirin, ibuprofen) for 3–5 days prior, unless prescribed",
      "Temporary bruising (rare but possible) for a few days",
      "Let your provider know if you are pregnant, breastfeeding, or have neurological condition",
      "Avoid scheduling during active skin infections or cold sores near the treatment area",
      "Stay hydrated and arrive with a clean, makeup-free face",
    ],
  },
  {
    key: "risks",
    label: "Risks",
    risks: [
      "Do not lie down or bend over for 4 hours after treatment",
      "Avoid touching, rubbing, or massaging the treated areas for at least 24 hours",
      "Avoid intense physical activity or workouts for 24 hours",
      "Refrain from facials, saunas, or steam rooms for 48 hours",
      "Avoid alcohol and blood-thinners for another 24 hours post-procedure",
      "Results typically appear in 3–7 days; avoid evaluating too early",
      "Contact the clinic if you experience swelling, bruising, or headaches beyond 2–3 days",
    ],
  },
  {
    key: "direction",
    label: "Direction to Use",
    directionToUse:
      "Botox (Botulinum toxin type A) is FDA-approved and commonly used in aesthetic medicine. Botox is a quick, non-surgical injectable that relaxes facial muscles to reduce wrinkles and fine lines. It's ideal for treating forehead creases, crow's feet, and frown lines. The treatment takes about 10–15 minutes, with minimal discomfort and no downtime. Results begin appearing within 3–5 days and last up to 3–4 months. It is one of the safest and most effective ways to soften dynamic wrinkles.",
  },
];

const DescriptionNav: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(sections[0].key);
  const sectionRefs = useRef<SectionRefs>({});

  const [showMore, setShowMore] = useState(false);
const MAX_CHARS = 280; // tweak as you like

// Join both overview paragraphs into one string
const overviewText = [sections[0]?.description1, sections[0]?.description2].join(" ").trim();

const isLong = overviewText.length > MAX_CHARS;

const [isMobile, setIsMobile] = useState(false);

React.useEffect(() => {
  const checkScreen = () => setIsMobile(window.innerWidth < 768);
  checkScreen(); // run on first load
  window.addEventListener("resize", checkScreen);
  return () => window.removeEventListener("resize", checkScreen);
}, []);

const visibleText = isMobile
  ? (showMore
      ? overviewText
      : (isLong ? overviewText.slice(0, MAX_CHARS) + "..." : overviewText))
  : overviewText; // always full text on desktop





  const scrollToSection = (sectionKey: string): void => {
    setActiveTab(sectionKey);
    const element = sectionRefs.current[sectionKey];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Wrapper>
      <NavWrapper>
        {sections.map((section) => (
          <NavItem
            key={section.key}
            active={activeTab === section.key}
            onClick={() => scrollToSection(section.key)}
          >
            {section.label}
          </NavItem>
        ))}
      </NavWrapper>

      <ContentContainer>
        {/* Overview Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["overview"] = el;
          }}
        >
   <Paragraph>
  {visibleText}
  {isMobile && isLong && (
    <ReadMoreButton type="button" onClick={() => setShowMore(!showMore)}>
      {showMore ? "Read less" : "Read more"}
    </ReadMoreButton>
  )}
</Paragraph>


        </Section>

        {/* Pre & Post Care Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["prepost"] = el;
          }}
        >
            <TwoCol>
          <div style={{ marginBottom: "24px" }}>
            <SectionTitle>Pre Care Instructions</SectionTitle>


            <ListCare>
              {sections[1]?.preInstructions?.map((item, idx) => (
                <ListItem key={idx}>
                  <BlueBullet>•</BlueBullet>
                  <span>{item}</span>
                </ListItem>
              ))}
            </ListCare>
          </div>

          <div>
            <SectionTitle>Post Care Instructions</SectionTitle>
            <ListCare>
              {sections[1]?.postInstructions?.map((item, idx) => (
                <ListItem key={idx}>
                  <GreenBullet>•</GreenBullet>
                  <span>{item}</span>
                </ListItem>
              ))}
            </ListCare>
          </div>
            </TwoCol>

        </Section>

        {/* Do&apos;s & Don&apos;ts Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["dos"] = el;
          }}
        >
           <TwoCol>

            <DosContainer>
              <DosTitle>
                <Image src={LikeIcon} height={36} width={46} alt="" />
                <Text>Do&apos;s</Text>
              </DosTitle>
              <List>
                {sections[2]?.dos?.map((item, idx) => (
                  <ListItem key={idx}>
                    <Image src={TickIcon} height={24} width={24} alt="Tick" />
                    <span>{item}</span>
                  </ListItem>
                ))}
              </List>
            </DosContainer>
            <DontsContainer>
              <List>
                <DontsTitle>
                  <Image src={DislikeIcon} height={36} width={46} alt="" />
                  <Text>Dont&apos;s</Text>
                </DontsTitle>
                {sections[2]?.donts?.map((item, idx) => (
                  <ListItem key={idx}>
                    <Image src={CrossIcon} height={24} width={24} alt="Cross" />
                    <span>{item}</span>
                  </ListItem>
                ))}
              </List>
            </DontsContainer>
   
          </TwoCol>
        </Section>

        {/* Symptoms Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["symptoms"] = el;
          }}
        >
          <Box>
          <SectionTitle>Symptoms</SectionTitle>
          <ListCare>
            {sections[3]?.symptoms?.map((item, idx) => (
              <ListItem key={idx}>
                <YellowBullet>•</YellowBullet>
                <span>{item}</span>
              </ListItem>
            ))}
          </ListCare>
          </Box>
  
     <Box>
          <SectionTitle>Risks</SectionTitle>
          <ListCare>
            {sections[4]?.risks?.map((item, idx) => (
              <ListItem key={idx}>
                <YellowBullet>•</YellowBullet>
                <span>{item}</span>
              </ListItem>
            ))}
          </ListCare>
          </Box>
        </Section>

        {/* Direction to Use Section */}
        <SectionDirection
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["direction"] = el;
          }}
        >
          <SectionTitle>Direction to Use</SectionTitle>
          <Paragraph>{sections[5]?.directionToUse}</Paragraph>
        </SectionDirection>
      </ContentContainer>
    </Wrapper>
  );
};

export default DescriptionNav;
