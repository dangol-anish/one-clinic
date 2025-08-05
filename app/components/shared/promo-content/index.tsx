"use client";

import React from "react";
import styled from "@emotion/styled";
import PromoButton from "../promo-button";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as any,
    },
  },
};

const ContentContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  width: 100%;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: start;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;

  @media (max-width: 640px) {
    gap: 24px;
  }
`;

const HeadlineContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 640px) {
    gap: 12px;
  }
`;

const MainHeadline = styled.h2`
  font-size: 34px;
  line-height: 1.3;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 28px;
  }

  @media (max-width: 640px) {
    font-size: 24px;
    line-height: 1.4;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const SoftPeachSpan = styled.span`
  color: #f5917e !important;
`;

const PrimaryDarkSpan = styled.span`
  color: #352944 !important;
`;

const Description = styled.p`
  font-size: 16px;
  color: #8b8b8b;
  line-height: 1.6;

  @media (max-width: 640px) {
    font-size: 15px;
    line-height: 1.5;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 640px) {
    gap: 12px;
  }
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: #352944;
  line-height: 1.5;
  font-weight: 600;

  @media (max-width: 640px) {
    font-size: 15px;
    gap: 10px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    font-weight: 500;
  }
`;

const CheckIcon = styled.div`
  width: 20px;
  height: 20px;
  background: #f5917e;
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

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

const StyledButton = styled.button`
  background: linear-gradient(135deg, #7c61a5 0%, #cfb4f9 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(124, 97, 165, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(124, 97, 165, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 640px) {
    padding: 14px 28px;
    font-size: 15px;
  }

  @media (max-width: 480px) {
    padding: 12px 24px;
    font-size: 14px;
  }
`;

// === UPDATED RIGHT COLUMN ===
const RightColumn = styled.div`
  display: flex;
  height: 480px; /* fixed height to demo, adjust as needed */
  gap: 16px;

  @media (max-width: 1023px) {
    height: 400px;
    gap: 12px;
  }

  @media (max-width: 768px) {
    height: 350px;
  }

  @media (max-width: 640px) {
    height: 300px;
    gap: 10px;
  }

  @media (max-width: 480px) {
    height: 250px;
    gap: 8px;
  }
`;

// Bento box container splits right column horizontally 50%/50%
const BentoContainer = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  gap: 16px;

  @media (max-width: 1023px) {
    gap: 12px;
  }

  @media (max-width: 640px) {
    gap: 10px;
  }

  @media (max-width: 480px) {
    gap: 8px;
  }
`;

// Left side: first image full height and 50% width
const LeftImageWrapper = styled.div`
  width: 50%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  @media (max-width: 640px) {
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const LeftImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

// Right side container: stacked images + stats vertically
const RightSide = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;

  @media (max-width: 1023px) {
    gap: 12px;
  }

  @media (max-width: 640px) {
    gap: 10px;
  }

  @media (max-width: 480px) {
    gap: 8px;
  }
`;

// Top right image 70% height
const TopRightImageWrapper = styled.div`
  height: 70%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  @media (max-width: 640px) {
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const TopRightImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

// Bottom stats container 30% height
const BottomStatsContainer = styled.div`
  height: 30%;
  background: white;
  display: flex;
  align-items: center;
  gap: 16px;

  @media (max-width: 1023px) {
    gap: 12px;
  }

  @media (max-width: 640px) {
    gap: 8px;
    padding: 8px;
  }

  @media (max-width: 480px) {
    gap: 6px;
    padding: 6px;
  }
`;

const ProgressCircle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    @media (max-width: 1023px) {
      width: 60px;
      height: 60px;
    }

    @media (max-width: 640px) {
      width: 50px;
      height: 50px;
    }

    @media (max-width: 480px) {
      width: 40px;
      height: 40px;
    }
  }
`;

const StatsText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 60%;
  min-width: 0;

  @media (max-width: 640px) {
    gap: 2px;
  }
`;

const StatsTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  color: #352944;
  margin: 0;

  @media (max-width: 1023px) {
    font-size: 14px;
  }

  @media (max-width: 640px) {
    font-size: 12px;
    font-weight: 500;
  }

  @media (max-width: 480px) {
    font-size: 11px;
  }
`;

const StatsDescription = styled.p`
  font-size: 12px;
  color: #8b8b8b;
  margin: 0;
  line-height: 1.4;

  @media (max-width: 1023px) {
    font-size: 11px;
  }

  @media (max-width: 640px) {
    font-size: 10px;
    line-height: 1.3;
  }

  @media (max-width: 480px) {
    font-size: 9px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const features = [
  "Board-certified dermatologists",
  "Advanced technology & treatments",
  "Personalized care plans",
  "Comfortable, hygienic environment",
  "Board-certified dermatologists",
];

export default function PromoContent() {
  return (
    <ContentContainer>
      <LeftColumn>
        <HeadlineContainer>
          <MainHeadline>
            <SoftPeachSpan>Our Promise </SoftPeachSpan>

            <PrimaryDarkSpan> to you -</PrimaryDarkSpan>
            <br />
            <PrimaryDarkSpan>
              {" "}
              Why Trust Our Dermatology Clinic?
            </PrimaryDarkSpan>
          </MainHeadline>
          <Description>
            Lorem ipsum dolor sit amet consectetur. Platea sed in velit
            pellentesque sodales sodales semper. Tempor donec mattis at varius
            aliquam quis tortor.
          </Description>
        </HeadlineContainer>

        <FeatureList>
          {features.map((feature, index) => (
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
              {feature}
            </FeatureItem>
          ))}
        </FeatureList>

        <PromoButton />
      </LeftColumn>

      <RightColumn>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <BentoContainer>
            <LeftImageWrapper>
              <LeftImage
                src="/promo/promo1.jpg"
                alt="Doctor examining patient"
              />
            </LeftImageWrapper>

            <RightSide>
              <TopRightImageWrapper>
                <TopRightImage
                  src="/promo/promo2.jpg"
                  alt="Doctor consultation"
                />
              </TopRightImageWrapper>

              <BottomStatsContainer>
                <ProgressCircle>
                  <svg
                    width="70"
                    height="70"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50C100 77.6142 77.6142 100 50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0C77.6142 0 100 22.3858 100 50ZM7.5 50C7.5 73.4721 26.5279 92.5 50 92.5C73.4721 92.5 92.5 73.4721 92.5 50C92.5 26.5279 73.4721 7.5 50 7.5C26.5279 7.5 7.5 26.5279 7.5 50Z"
                      fill="#F2EFF6"
                    />
                    <path
                      d="M96.25 50C98.3211 50 100.015 48.3187 99.8594 46.2534C99.3392 39.3304 97.3817 32.5771 94.0961 26.4302C90.22 19.1785 84.6153 12.9947 77.7785 8.42652C70.9417 3.85832 63.0838 1.04671 54.9009 0.240764C46.7179 -0.565187 38.4625 0.65939 30.8658 3.80602C23.2692 6.95266 16.5658 11.9242 11.3495 18.2803C6.13315 24.6364 2.56488 32.1809 0.960737 40.2455C-0.643404 48.31 -0.233897 56.6457 2.15298 64.5142C4.17624 71.184 7.56735 77.3436 12.0948 82.6067C13.4455 84.1768 15.8318 84.1682 17.2963 82.7037C18.7608 81.2392 18.7463 78.8747 17.4166 77.2869C13.7502 72.9088 10.9951 67.8262 9.33004 62.3371C7.30119 55.6489 6.95311 48.5635 8.31663 41.7087C9.68015 34.8538 12.7132 28.441 17.1471 23.0383C21.5809 17.6356 27.2788 13.4098 33.736 10.7351C40.1931 8.06048 47.2102 7.01959 54.1657 7.70465C61.1212 8.38971 67.8005 10.7796 73.6117 14.6625C79.423 18.5455 84.187 23.8017 87.4817 29.9656C90.1856 35.0244 91.8315 40.5665 92.3347 46.2548C92.5172 48.3178 94.1789 50 96.25 50Z"
                      fill="#7C61A5"
                    />
                    <path
                      d="M20.76 62L31.432 43.504H19.64V39.6H35.96V43.504L25.256 62H20.76ZM46.2738 62.416C44.9724 62.416 43.7884 62.1173 42.7218 61.52C41.6551 60.912 40.7324 60.0747 39.9538 59.008C39.1858 57.9413 38.5938 56.7093 38.1778 55.312C37.7618 53.904 37.5538 52.4 37.5538 50.8C37.5538 49.2 37.7618 47.7013 38.1778 46.304C38.5938 44.896 39.1858 43.6587 39.9538 42.592C40.7324 41.5253 41.6551 40.6933 42.7218 40.096C43.7884 39.488 44.9724 39.184 46.2738 39.184C47.5751 39.184 48.7591 39.488 49.8258 40.096C50.8924 40.6933 51.8044 41.5253 52.5618 42.592C53.3298 43.6587 53.9218 44.896 54.3378 46.304C54.7644 47.7013 54.9778 49.2 54.9778 50.8C54.9778 52.4 54.7644 53.904 54.3378 55.312C53.9218 56.7093 53.3298 57.9413 52.5618 59.008C51.8044 60.0747 50.8924 60.912 49.8258 61.52C48.7591 62.1173 47.5751 62.416 46.2738 62.416ZM46.2738 58.512C47.4151 58.512 48.3591 58.1493 49.1058 57.424C49.8524 56.6987 50.4071 55.7493 50.7698 54.576C51.1324 53.4027 51.3138 52.144 51.3138 50.8C51.3138 49.3813 51.1218 48.0907 50.7378 46.928C50.3538 45.7547 49.7884 44.8213 49.0418 44.128C48.2951 43.4347 47.3724 43.088 46.2738 43.088C45.4098 43.088 44.6578 43.3013 44.0178 43.728C43.3884 44.144 42.8658 44.7147 42.4498 45.44C42.0338 46.1653 41.7244 46.992 41.5218 47.92C41.3191 48.8373 41.2178 49.7973 41.2178 50.8C41.2178 52.1333 41.3991 53.392 41.7618 54.576C42.1351 55.7493 42.6951 56.6987 43.4418 57.424C44.1991 58.1493 45.1431 58.512 46.2738 58.512ZM59.2815 62L72.2095 39.6H76.7215L63.7935 62H59.2815ZM62.0335 49.312C61.1588 49.312 60.3535 49.104 59.6175 48.688C58.8922 48.2613 58.3108 47.6853 57.8735 46.96C57.4362 46.2347 57.2175 45.424 57.2175 44.528C57.2175 43.6107 57.4362 42.7893 57.8735 42.064C58.3215 41.3387 58.9082 40.768 59.6335 40.352C60.3695 39.936 61.1695 39.728 62.0335 39.728C62.9082 39.728 63.7082 39.9413 64.4335 40.368C65.1588 40.7947 65.7348 41.3707 66.1615 42.096C66.5988 42.8213 66.8175 43.632 66.8175 44.528C66.8175 45.4347 66.5935 46.2507 66.1455 46.976C65.7082 47.7013 65.1268 48.272 64.4015 48.688C63.6762 49.104 62.8868 49.312 62.0335 49.312ZM62.0335 46.64C62.6095 46.64 63.1055 46.4373 63.5215 46.032C63.9375 45.616 64.1455 45.1147 64.1455 44.528C64.1455 43.9307 63.9375 43.4293 63.5215 43.024C63.1055 42.6187 62.6095 42.416 62.0335 42.416C61.4468 42.416 60.9402 42.6187 60.5135 43.024C60.0975 43.4293 59.8895 43.9307 59.8895 44.528C59.8895 45.1147 60.0975 45.616 60.5135 46.032C60.9402 46.4373 61.4468 46.64 62.0335 46.64ZM73.9695 61.888C73.0842 61.888 72.2788 61.6693 71.5535 61.232C70.8282 60.784 70.2522 60.1973 69.8255 59.472C69.3988 58.736 69.1855 57.9467 69.1855 57.104C69.1855 56.1867 69.4042 55.3653 69.8415 54.64C70.2895 53.9147 70.8762 53.344 71.6015 52.928C72.3375 52.5013 73.1268 52.288 73.9695 52.288C74.8868 52.288 75.7082 52.512 76.4335 52.96C77.1588 53.408 77.7295 54 78.1455 54.736C78.5722 55.4613 78.7855 56.2507 78.7855 57.104C78.7855 57.9787 78.5668 58.7787 78.1295 59.504C77.7028 60.2293 77.1215 60.8107 76.3855 61.248C75.6602 61.6747 74.8548 61.888 73.9695 61.888ZM73.9695 59.216C74.5668 59.216 75.0735 59.008 75.4895 58.592C75.9055 58.176 76.1135 57.68 76.1135 57.104C76.1135 56.5067 75.9055 56 75.4895 55.584C75.0735 55.168 74.5668 54.96 73.9695 54.96C73.3935 54.96 72.8975 55.168 72.4815 55.584C72.0655 56 71.8575 56.5067 71.8575 57.104C71.8575 57.68 72.0655 58.176 72.4815 58.592C72.8975 59.008 73.3935 59.216 73.9695 59.216Z"
                      fill="#C3B6D6"
                    />
                  </svg>
                </ProgressCircle>
                <StatsText>
                  <StatsTitle>Improvement within 3 months</StatsTitle>
                  <StatsDescription>
                    Lorem ipsum dolor sit amet consectetur. Platea sed in velit
                    pellentesque sodales sodales semper.
                  </StatsDescription>
                </StatsText>
              </BottomStatsContainer>
            </RightSide>
          </BentoContainer>
        </motion.div>
      </RightColumn>
    </ContentContainer>
  );
}
