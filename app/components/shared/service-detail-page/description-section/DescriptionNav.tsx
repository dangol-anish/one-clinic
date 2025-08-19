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
  margin-bottom: 0em;
`;

const NavItem = styled.div<NavItemProps>`
  flex: 0 0 auto;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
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
`;

const Section = styled.div`
  margin-top: 1em;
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

const PreCareTitle = styled(SubTitle)`
  background-color: #eff6ff;
  border-left-color: #3b82f6;
`;

const PostCareTitle = styled(SubTitle)`
  background-color: #f0fdf4;
  border-left-color: #22c55e;
`;

const DosDontsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;

  margin-top: 1.5em;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DosContainer = styled.div`
  background-color: var(--color-secondary);
  padding: 24px 4px;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`;

const DontsContainer = styled.div`
  background-color: var(--color-secondary);
  padding: 24px 8px;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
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
`;

const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 1em;
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 1.5;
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

const CheckBullet = styled(Bullet)`
  color: #3b82f6;
`;

const CrossBullet = styled(Bullet)`
  color: #dc2626;
`;

const YellowBullet = styled(Bullet)`
  color: #eab308;
`;

const RedBullet = styled(Bullet)`
  color: #dc2626;
`;

const Paragraph = styled.p`
  line-height: 1.6;
  margin-bottom: 0px;
  color: var(--text-secondary);
  font-size: var(--font-body-size);
  text-align: justify;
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
const visibleText = showMore ? overviewText : (isLong ? overviewText.slice(0, MAX_CHARS) + "..." : overviewText);


  const scrollToSection = (sectionKey: string): void => {
    setActiveTab(sectionKey);
    const element = sectionRefs.current[sectionKey];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div>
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
        <Paragraph>{visibleText} {isLong && (
  <ReadMoreButton type="button" onClick={() => setShowMore(!showMore)}>
    {showMore ? "Read less" : "Read more"}
  </ReadMoreButton>
)}</Paragraph>


        </Section>

        {/* Pre & Post Care Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["prepost"] = el;
          }}
        >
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
        </Section>

        {/* Do's & Don'ts Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["dos"] = el;
          }}
        >
          <DosDontsContainer>
            <DosContainer>
              <DosTitle>
                <Image src={LikeIcon} height={36} width={46} alt="" />
                <Text>Do's</Text>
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
                  <Text>Dont's</Text>
                </DontsTitle>
                {sections[2]?.donts?.map((item, idx) => (
                  <ListItem key={idx}>
                    <Image src={CrossIcon} height={24} width={24} alt="Cross" />
                    <span>{item}</span>
                  </ListItem>
                ))}
              </List>
            </DontsContainer>
          </DosDontsContainer>
        </Section>

        {/* Symptoms Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["symptoms"] = el;
          }}
        >
          <SectionTitle>Symptoms</SectionTitle>
          <ListCare>
            {sections[3]?.symptoms?.map((item, idx) => (
              <ListItem key={idx}>
                <YellowBullet>•</YellowBullet>
                <span>{item}</span>
              </ListItem>
            ))}
          </ListCare>
        </Section>

        {/* Risks Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["risks"] = el;
          }}
        >
          <SectionTitle>Risks</SectionTitle>
          <ListCare>
            {sections[4]?.risks?.map((item, idx) => (
              <ListItem key={idx}>
                <YellowBullet>•</YellowBullet>
                <span>{item}</span>
              </ListItem>
            ))}
          </ListCare>
        </Section>

        {/* Direction to Use Section */}
        <Section
          ref={(el: HTMLDivElement | null) => {
            sectionRefs.current["direction"] = el;
          }}
        >
          <SectionTitle>Direction to Use</SectionTitle>
          <Paragraph>{sections[5]?.directionToUse}</Paragraph>
        </Section>
      </ContentContainer>
    </div>
  );
};

export default DescriptionNav;
