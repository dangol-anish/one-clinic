import React, { useState } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import { useSwipeable } from "react-swipeable";
import FeatureOne from "@/public/services/laboratory-service/FeatureOne.svg";
import FeatureTwo from "@/public/services/laboratory-service/FeatureTwo.svg";
import FeatureThree from "@/public/services/laboratory-service/FeatureThree.svg";
import FeatureFour from "@/public/services/laboratory-service/FeatureFour.svg";
import FeatureFive from "@/public/services/laboratory-service/FeatureFive.svg";
import BigOne from "@/public/services/laboratory-service/BigImage.svg";
import SmallOne from "@/public/services/laboratory-service/SmallImage.svg";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  background: white;


padding-bottom: 3em;

`;

const Content = styled.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  padding: 2em 0;
  gap: 1.5em;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    gap: 1em;
  }
`;

const GridContainer = styled.div`
  width: 100%;
  display: flex;
  gap: 0.5em;
  overflow-x: auto; /* Allow horizontal scroll on mobile */
  flex-wrap: nowrap; /* Keep all boxes in single row */
  padding-bottom: 8px; /* Optional: space for scrollbar */

  /* Hide scrollbar for Webkit browsers (Chrome, Safari) */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for Firefox */
  scrollbar-width: none;

  /* Hide scrollbar for IE, Edge */
  -ms-overflow-style: none;

  @media (min-width: 768px) {
    flex-wrap: wrap; /* Allow wrapping if needed on bigger screens */
    overflow-x: visible;
    width: 100%;
    display: flex;
    justify-content: center;
    gap: 1em;
  }
`;

const GridBox = styled.div<{ active?: boolean }>`
  border: 1px solid var(--Stroke, #f2eff6);
  box-shadow: 0 2px 10px 0 #f2eff6;
  border-radius: 12px;
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
  justify-content: center;
  align-items: center;
  position: relative; /* Required for ::after positioning */
  background: ${(props) => (props.active ? "var(--color-primary)" : "white")};
  color: ${(props) => (props.active ? "white" : "var(--text-primary)")};
  height: 160px;

  &::after {
    content: "";
    display: ${(props) => (props.active ? "block" : "none")};
    position: absolute;
    bottom: -8px; /* position below the box */
    left: 50%;
    transform: translateX(-50%) rotate(45deg); /* rotate to make triangle */
    width: 16px;
    height: 16px;
    background: var(--color-primary);
  }
`;

const CheckIcon = styled.div`
  width: 20px;
  height: 20px;
  background: var(--color-highlight);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (max-width: 640px) {
    width: 18px;
    height: 18px;
  }
`;

const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h1half-size);
    line-height: 1.2;
    text-align: center;
  }
`;

const FeatureItem = styled.li`

  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: var(--text-primary);
  line-height: 1.5;
  font-weight: var(--font-h2-weight);

  @media (max-width: 640px) {
    font-size: 12px;
    gap: 10px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    font-weight: var(--font-h2-weight);
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h4-size);
    width: 70%;
    line-height: 1.6;
    text-align: center;
  }
`;

const DescriptionDown = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: none;
  }
`;

const DescriptionDownBig = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-title-size);

  @media (min-width: 768px) {

text-align: left;
width: 80%;
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const TextContainer = styled.div`
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const GridIcon = styled.div`
  padding: 0.4em;
  background: white;
  border-radius: 100%;
`;

const GridTitle = styled.div`
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
`;

const Features = styled.div`
  width: 100%;
  font-weight: var(--font-h2-weight);

  ul {
    list-style: none;
    padding-left: 0;
  }

  li {
    position: relative;

    margin-bottom: 0.8em;
    font-size: var(--font-small-text-size);
    color: var(--text-primary);
  }

  @media (min-width: 768px) {
    display: none;
  }
`;

const FeaturesBig = styled.div`
  width: 100%;
  font-weight: var(--font-h2-weight);

  ul {
    list-style: none;
    padding-left: 0;
  }

  li {
    position: relative;

    margin-bottom: 0.8em;
    font-size: var(--font-small-text-size);
    color: var(--text-primary);
  }

  @media (min-width: 768px) {
width: 80%;
  }
`;

const FeatureBox = styled.div`
width: 80%;
display: flex;
padding-top: 1em;
`;

const LeftContainer = styled.div`
width: 40vw;
margin-top: 1em;
display: flex;
flex-direction: column;
gap: 24px;
`;

const RightContainer = styled.div`
  position: relative; /* Parent relative for absolute child */

width: 40vw;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (min-width: 768px) {
    margin-top: 0;
  }
`;

const MainImage = styled(Image)`
  width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
`;

const OverlayImage = styled(Image)`
  position: absolute;
  bottom: -60px; /* negative offset to go outside */
  left: -100px; /* negative offset to go outside */
  width: 200px; /* adjust size */
  height: auto;

  z-index: 2; /* make sure it's above the main image */
`;

const gridData = [
  {
    id: 1,
    title: "Wide Range of Test",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eveniet possimus maiores totam porro magnam ab pariatur harum quos architecto.",
    features: ["Feature A1", "Feature A2", "Feature A3"],
    icon: FeatureOne,
  },
  {
    id: 2,
    title: "Quick & Accurate Results",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eveniet possimus maiores totam porro magnam ab pariatur harum quos architecto.",
    features: ["Feature B1", "Feature B2", "Feature B3"],
    icon: FeatureTwo,
  },
  {
    id: 3,
    title: "Certified Lab Technicians",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eveniet possimus maiores totam porro magnam ab pariatur harum quos architecto.",
    features: ["Feature C1", "Feature C2", "Feature C3"],
    icon: FeatureThree,
  },
  {
    id: 4,
    title: "Digital Reports Access",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eveniet possimus maiores totam porro magnam ab pariatur harum quos architecto.",
    features: ["Feature D1", "Feature D2", "Feature D3"],
    icon: FeatureFour,
  },
  {
    id: 5,
    title: "Home Sample Collection",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident eveniet possimus maiores totam porro magnam ab pariatur harum quos architecto.",
    features: ["Feature E1", "Feature E2", "Feature E3"],
    icon: FeatureFive,
  },
];

const LaboratoryService = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlers = useSwipeable({
    onSwipedLeft: () => setActiveIndex((prev) => (prev + 1) % gridData.length),
    onSwipedRight: () =>
      setActiveIndex((prev) => (prev - 1 + gridData.length) % gridData.length),
    trackMouse: true,
  });

  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Reliable & High Quality </SoftPeachSpan>
            <PrimaryDarkSpan>Laboratory Service</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel
            debitis esse, ab repellat eos impedit odit. A, architecto quibusdam.
            Iusto?
          </Description>
        </TextContainer>

        <GridContainer {...handlers} style={{ overflowX: "auto" }}>
          {gridData.map((box, index) => (
            <GridBox
              key={box.id}
              active={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              style={{ minWidth: "200px", flex: "0 0 auto" }}
            >
              <GridIcon>
                <Image src={box.icon} alt={box.title} width={20} height={20} />
              </GridIcon>
              <GridTitle>{box.title}</GridTitle>
            </GridBox>
          ))}
        </GridContainer>

        <FeatureBox>
          <LeftContainer>
            <DescriptionDownBig>
              {gridData[activeIndex].description}
            </DescriptionDownBig>

            <FeaturesBig>
              <ul>
                {gridData[activeIndex].features.map((feat, index) => (
                  <FeatureItem key={index}>
                    <CheckIcon>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </CheckIcon>
                    {feat}
                  </FeatureItem>
                ))}
              </ul>
            </FeaturesBig>
          </LeftContainer>
          <RightContainer>
            <MainImage
              src={BigOne}
              alt="Main Feature"
              width={400}
              height={250}
            />
            <OverlayImage
              src={SmallOne}
              alt="Overlay Feature"
              width={100}
              height={100}
            />
          </RightContainer>
        </FeatureBox>

        <DescriptionDown>{gridData[activeIndex].description}</DescriptionDown>

        <Features>
          <ul>
            {gridData[activeIndex].features.map((feat, index) => (
              <FeatureItem key={index}>
                <CheckIcon>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M10 3L4.5 8.5L2 6"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </CheckIcon>
                {feat}
              </FeatureItem>
            ))}
          </ul>
        </Features>
      </Content>
    </Wrapper>
  );
};

export default LaboratoryService;
