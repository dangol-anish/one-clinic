/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// Styles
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

// Animation Variants
const containerVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const HeroBadge = () => {
  return (
    <motion.div
      css={containerStyle}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity, // ✅ Will still throw type error!
          // ❌ Fix this below!
          repeatType: "loop", // ✅ Correct way for infinite loop
          ease: "easeInOut",
        }}
      >
        <div css={avatarGroup}>
          {Array(4)
            .fill(0)
            .map((_, index) => (
              <motion.div
                key={index}
                css={avatarWrapper}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Image
                  src={`/hero-badge/person${index + 1}.jpg`}
                  alt={`Person ${index + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                  sizes=""
                />
              </motion.div>
            ))}
          <motion.div
            css={badge}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            8K+
          </motion.div>
        </div>
        <motion.div
          css={textLine}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Satisfied Patients
        </motion.div>
        <motion.div
          css={textLine}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          globally
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HeroBadge;
