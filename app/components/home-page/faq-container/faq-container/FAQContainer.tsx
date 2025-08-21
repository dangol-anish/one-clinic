"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { Variants, easeIn, easeOut } from "framer-motion";

const Container = styled(motion.div)`
  border: 1px solid #d6cee3;
  width: 60vw;
  border-radius: 20px;
  padding: 24px;
  font-size: 16px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media (max-width: 768px) {
    width: 90vw;
  }
`;

const Title = styled.div`
  font-weight: 600;
  color: black;
`;

const Description = styled.div`
  font-weight: 400;
  color: #737373;
  margin-top: 8px;
`;

const FAQList = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (min-width: 640px) {
    gap: 24px;
  }

  @media (min-width: 1024px) {
    gap: 28px;
  }

  @media (min-width: 1440px) {
    gap: 32px;
  }
`;

const FAQContainer = () => {
  const faqs = [
    {
      question: "What is your return policy?",
      answer:
        "You can return any item within 30 days of purchase for a full refund.",
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order ships, we'll send you a tracking number via email.",
    },
    {
      question: "Can I change or cancel my order?",
      answer:
        "Orders can be changed or cancelled within 24 hours of placing them.",
    },
  ];

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2, // delay between each child
      },
    },
  };

  const variants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as any }, // type override
    },
  };

  return (
    <FAQList
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={listVariants}
    >
      {faqs.map((faq, index) => (
        <Container key={index} variants={variants}>
          <div>
            <Title>{faq.question}</Title>
            <Description>{faq.answer}</Description>
          </div>
          <svg
            width="49"
            height="49"
            viewBox="0 0 49 49"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M31.9406 28.2916H17.9764C15.6291 28.2916 13.7264 26.3889 13.7264 24.0416C13.7263 21.6944 15.6291 19.7916 17.9764 19.7916H31.9406C34.2879 19.7916 36.1906 21.6944 36.1906 24.0416C36.1906 26.3889 34.2879 28.2916 31.9406 28.2916ZM24.5048 26.6109L24.5048 21.5155L18.6498 21.5155C17.2428 21.5155 15.8806 22.6561 15.8806 24.0632C15.8806 25.4703 17.0213 26.6109 18.4283 26.6109L24.5048 26.6109Z"
              fill="#7C61A5"
            />
          </svg>
        </Container>
      ))}
    </FAQList>
  );
};

export default FAQContainer;
