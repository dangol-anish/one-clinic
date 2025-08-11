"use client"
import React from 'react';
import styled from '@emotion/styled';
import Image from 'next/image';

const Footer = styled.div`
  min-height: 20vh;
  background: black;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  font-family: Arial, sans-serif;
`;

const FooterContent = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  align-items: center;
`;

const FooterLogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const LogoImage = styled.div`
  width: 30px;
  height: 30px;
  background: white;
  border-radius: 50%;
`;

const LogoText = styled.h2`
  color: white;
  font-weight: bold;
  font-size: 1.5rem;
  margin: 0;
`;

const FooterLinkSection = styled.div`
  display: flex;
  gap: 0.5rem;
  color: white;
  font-size: 0.9rem;

  a {
    color: white;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const FooterSocialSection = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: white;
    font-size: 1.2rem;
    text-decoration: none;

    &:hover {
      color: #f0a500;
    }
  }
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: gray;
  margin-bottom: 1rem;
`;

const CopyrightSection = styled.div`
  font-size: 0.8rem;

`;

const SocialIconPlaceholder = styled.div`
  background: white;
  height: 32px;
  color: black;
  border-radius: 100%;
  padding: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;
`;

const HomeFooter = () => {
  return (
    <Footer>
      <FooterContent>
        <FooterLogoSection>
          <LogoImage />
          <LogoText>Logo</LogoText>
        </FooterLogoSection>

        <FooterLinkSection>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <a href="#faq">FAQ</a>
        </FooterLinkSection>

     <SocialIcons>
            <SocialIconPlaceholder>
              <Image
              src="/contact/facebook.svg"
              alt=""
              width="20"
              height="20"
              />
            </SocialIconPlaceholder>
            <SocialIconPlaceholder>        <Image
              src="/contact/instagram.svg"
              alt=""
              width="20"
              height="20"
              /></SocialIconPlaceholder>
            <SocialIconPlaceholder>        <Image
              src="/contact/whatsapp.svg"
              alt=""
              width="20"
              height="20"
              /></SocialIconPlaceholder>
          </SocialIcons>
      </FooterContent>

      <Divider />

      <CopyrightSection>
        &copy; Copyright 2025. All rights reserved by Inflancer
      </CopyrightSection>
    </Footer>
  );
};

export default HomeFooter;
