"use client";

import React from "react";
import styled from "@emotion/styled";

const Card = styled.div`
  background-color: white;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 400px;
  border: 1px solid #dee0ed;
  border-radius: 20px;
  width: 100%;
  min-width: 0;

`;

const ImageWrapper = styled.div`
  position: relative;
  height: 85%;
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
`;

const StyledImage = styled.img`
  object-fit: cover;
  width: 100%;
  height: 100%;
  border-radius: 12px;
`;

const QuoteOverlay = styled.div`
  position: absolute;
  bottom: 8px;
  left: 8px;
  right: 8px;
  padding: 12px 16px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  color: white;
  font-size: 14px;
  border-radius: 0 0 12px 12px;
  line-height: 1.4;
`;

const InfoSection = styled.div`
  height: 15%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 0 12px;
  font-size: 14px;
  align-items: center;
`;

const Name = styled.div`
  color: var(--text);
  font-weight: 600;
  font-size: 18px;
`;

const Service = styled.div`
  color: #666;
  font-size: 16px;
`;

type Props = {
  name: string;
  service: string;
  image: string;
  quote: string;
  hasVideo?: boolean;
};

export default function LargeTestimonialCard({
  name,
  service,
  image,
  quote,
}: Props) {
  return (
    <Card>
      <ImageWrapper>
        <StyledImage src={image} alt={`${name}'s testimonial`} />
        {quote && <QuoteOverlay>{quote}</QuoteOverlay>}
      </ImageWrapper>
      <InfoSection>
        <div>
          <Name>{name}</Name>
          <Service>{service}</Service>
        </div>
        <svg
          width="44"
          height="43"
          viewBox="0 0 44 43"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M28.684 38.109C29.7879 37.6893 31.5106 36.7675 32.7572 35.9295C34.2487 34.927 36.298 33.0148 37.3185 31.6734C39.1515 29.264 40.1104 26.8135 40.6614 23.1299C41.032 20.6529 41.0583 20.024 41.0925 12.8345C41.1289 5.18828 41.162 5.66822 40.5561 5.06242C39.9715 4.47774 40.3174 4.50402 33.1966 4.50402C26.319 4.50402 26.5598 4.48998 25.9916 4.92341C25.8465 5.03405 25.6371 5.27891 25.5262 5.46748L25.4616 5.57729C25.3719 5.72998 25.3243 5.90377 25.3238 6.08087L25.3044 12.325L25.2847 18.632C25.2843 18.7689 25.312 18.9045 25.3661 19.0303L25.4454 19.2146C25.6348 19.6548 26.1546 20.1454 26.5472 20.2545C26.7081 20.2991 28.0493 20.3297 29.8597 20.33L32.4324 20.3303C32.6917 20.3304 32.9019 20.5406 32.9019 20.7998C32.9019 21.8686 32.5971 23.6825 32.2156 24.8842C31.7085 26.4819 30.9347 27.7701 29.8139 28.8827C28.8995 29.7904 27.8406 30.5112 26.3521 31.2396C25.2637 31.7721 25.1004 31.9042 24.8014 32.4948C24.7221 32.6512 24.6694 32.9299 24.6668 33.2055C24.663 33.6043 24.7127 33.7663 25.0804 34.5532C26.4795 37.5476 26.594 37.7376 27.1784 38.0358C27.607 38.2545 28.2225 38.2843 28.684 38.109ZM6.60824 38.1637C7.02197 38.0873 8.96735 37.1353 10.0208 36.4938C13.2167 34.5473 15.7113 31.9397 17.1712 29.0195C18.2386 26.8842 18.7674 24.7271 19.1398 20.9881C19.2387 19.9945 19.2671 18.5088 19.2938 12.9098C19.3308 5.17962 19.3642 5.66912 18.7575 5.06241C18.1729 4.47781 18.5183 4.50401 11.4019 4.50401C4.46534 4.50401 4.70848 4.48893 4.1444 4.95387C3.99644 5.07585 3.78839 5.35027 3.68201 5.56371L3.59367 5.74099C3.5246 5.8796 3.48868 6.03236 3.48872 6.18722L3.49029 12.4132C3.49194 18.7522 3.49485 18.881 3.64401 19.2106C3.81877 19.5968 4.08535 19.8976 4.45914 20.1303C4.71438 20.2893 4.79455 20.294 7.92945 20.3304L10.5409 20.3608C10.8683 20.3646 11.1282 20.6377 11.1157 20.9649C11.0568 22.5075 10.6844 24.3433 10.1672 25.6402C9.63549 26.9736 8.99863 27.9463 8.03217 28.9009C7.15261 29.7697 6.25461 30.3888 4.84502 31.098C3.49373 31.7779 3.11606 32.0912 2.96309 32.6592C2.78206 33.3314 2.8774 33.6701 3.76838 35.5222C4.26564 36.5559 4.70691 37.3697 4.87712 37.5671C5.30951 38.0686 5.94226 38.2866 6.60824 38.1637Z"
            fill="url(#paint0_linear_242_24468)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_242_24468"
              x1="41.1094"
              y1="21.3632"
              x2="2.88706"
              y2="21.3632"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#7C61A5" />
              <stop offset="1" stopColor="#CFB4F9" />
            </linearGradient>
          </defs>
        </svg>
      </InfoSection>
    </Card>
  );
}
