/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import React from "react";
import Image from "next/image";

const containerStyle = css`
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(1px);
  border-radius: 20px;
  padding: 24px;
  width: 230px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const avatarGroup = css`
  display: flex;
  align-items: center;
  margin-bottom: 16px;
`;

const avatarWrapper = css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  object-fit: cover;
  margin-left: -12px;
  position: relative;
  &:first-of-type {
    margin-left: 0;
  }
`;

const badge = css`
  width: 40px;
  height: 40px;
  background: linear-gradient(to right, #7c61a5, #cfb4f9);
  color: white;
  font-weight: 600;
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  margin-left: -12px;
  z-index: 1;
`;

const textLine = css`
  color: #f59080;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
`;

const HeroBadge = () => {
  return (
    <div css={containerStyle}>
      <div css={avatarGroup}>
        {Array(4)
          .fill(0)
          .map((_, index) => (
            <div key={index} css={avatarWrapper}>
              <Image
                src={`/hero-badge/person${index + 1}.jpg`}
                alt={`Person ${index + 1}`}
                layout="fill"
                objectFit="cover"
                priority
              />
            </div>
          ))}
        <div css={badge}>8K+</div>
      </div>
      <div css={textLine}>Satisfied Patients</div>
      <div css={textLine}>globally</div>
    </div>
  );
};

export default HeroBadge;
