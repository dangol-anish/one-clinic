/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { motion } from 'framer-motion';
import Image from 'next/image';

import Face1 from "../../../../../public/home-page/faces/face1.svg";
import Face2 from "../../../../../public/home-page/faces/face2.svg";
import Face3 from "../../../../../public/home-page/faces/face3.svg";
import Face4 from "../../../../../public/home-page/faces/face4.svg";

export default function FloatingBadge() {
  const faces = [Face1, Face2, Face3, Face4];

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      css={cardStyle}
    >
      <h2 css={numberStyle}>500+</h2>
      <p css={labelStyle}>Active Users</p>
      <div css={avatarsStyle}>
        {faces.map((face, i) => (
          <div key={i} css={avatarWrapper}>
            <Image
              src={face}
              alt={`User ${i + 1}`}
              css={avatarStyle}
              width={40}
              height={40}
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Emotion styles
const cardStyle = css`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 8px;
  width: 220px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const numberStyle = css`
  font-size: 28px;
  font-weight: bold;
  color: white;
  margin: 0;
`;

const labelStyle = css`
  font-size: 16px;
  color: white;
  margin: 4px 0 12px;
`;

const avatarsStyle = css`
  display: flex;
  justify-content: center;
`;

const avatarWrapper = css`
  margin-left: -8px;
  &:first-of-type {
    margin-left: 0;
  }
`;

const avatarStyle = css`
  border-radius: 50%;

  overflow: hidden;
`;
