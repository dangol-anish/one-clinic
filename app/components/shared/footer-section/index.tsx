"use client";
import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background: linear-gradient(135deg, #8b7bb8 0%, #b8a1e6 100%);
  color: white;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
`;

const MainContent = styled.div`
  display: flex;
  width: 80%;
  margin: 0 auto;
  padding: 60px 0 40px 0;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 90%;
    padding: 40px 0 30px 0;
    gap: 40px;
  }
`;

const LeftSection = styled.div`
  flex: 1;
  max-width: 400px;
`;

const Logo = styled.h1`
  font-size: 48px;
  font-weight: 600;
  margin: 0 0 25px 0;
  letter-spacing: -0.5px;
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 35px 0;
  opacity: 0.9;
  font-weight: 400;
`;

const SocialLogos = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

const LogoCircle = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
  color: white;
`;

const MiddleSection = styled.div`
  flex: 0 0 200px;

  @media (max-width: 768px) {
    flex: none;
  }
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 25px 0;
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const LinkItem = styled.li`
  margin-bottom: 12px;
`;

const Link = styled.a`
  color: white;
  text-decoration: none;
  font-size: 16px;

  font-weight: 600;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }
`;

const RightSection = styled.div`
  flex: 0 0 250px;

  @media (max-width: 768px) {
    flex: none;
  }
`;

const ContactInfo = styled.div`
  margin-bottom: 30px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  font-size: 0.9rem;

  font-weight: 600;
`;

const ContactIcon = styled.span`
  margin-right: 10px;
  font-size: 1rem;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 12px;
`;

const SocialIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &.facebook {
    background: #1877f2;
    color: white;
  }

  &.instagram {
    background: linear-gradient(
      45deg,
      #f09433 0%,
      #e6683c 25%,
      #dc2743 50%,
      #cc2366 75%,
      #bc1888 100%
    );
    color: white;
  }

  &.youtube {
    background: #ff0000;
    color: white;
  }

  &.twitter {
    background: #000000;
    color: white;
  }
`;

const LogoImage = styled(Image)`
  max-width: 60px;
  height: auto;
  object-fit: contain;

  @media (max-width: 768px) {
    max-width: 60px;
  }

  @media (max-width: 480px) {
    max-width: 60px;
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 80%;
  margin: 0 auto;
  padding: 25px 0;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 1px;
    background: rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
    width: 90%;
    text-align: center;
  }
`;

const Copyright = styled.div`
  font-size: 14px;

  font-weight: 600;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 25px;

  @media (max-width: 768px) {
    gap: 15px;
  }
`;

const FooterLink = styled.a`
  color: white;
  text-decoration: underline;
  font-size: 14px;

  font-weight: 600;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }
`;

const FooterSection = () => {
  return (
    <Wrapper>
      <MainContent>
        <LeftSection>
          <Logo>Logo.</Logo>
          <Description>
            Lorem ipsum dolor sit amet consectetur. Eu semper non sagittis
            congue elementum est cras varius. Urna blandit vitae sed magna. Amet
            cursus tortor cursus purus.
          </Description>
          <SocialLogos>
            <LogoImage
              src="/footer/footer1.png"
              alt="Footer Logo 1"
              width={150}
              height={80}
              priority
            />
            <LogoImage
              src="/footer/footer2.png"
              alt="Footer Logo 2"
              width={150}
              height={80}
              priority
            />
            <LogoImage
              src="/footer/footer3.png"
              alt="Footer Logo 3"
              width={150}
              height={80}
              priority
            />
          </SocialLogos>
        </LeftSection>

        <MiddleSection>
          <SectionTitle>Quick Links</SectionTitle>
          <LinkList>
            <LinkItem>
              <Link href="#">Home</Link>
            </LinkItem>
            <LinkItem>
              <Link href="#">Services</Link>
            </LinkItem>
            <LinkItem>
              <Link href="#">About Us</Link>
            </LinkItem>
            <LinkItem>
              <Link href="#">Doctors</Link>
            </LinkItem>
            <LinkItem>
              <Link href="#">Blog</Link>
            </LinkItem>
          </LinkList>
        </MiddleSection>

        <RightSection>
          <SectionTitle>Clinic address</SectionTitle>
          <ContactInfo>
            <ContactItem>
              <ContactIcon>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.2552 10.3294L12.5754 10.011L11.8317 9.26304L11.5115 9.58149L12.2552 10.3294ZM13.6509 9.87758L14.9942 10.6078L15.498 9.68126L14.1546 8.951L13.6509 9.87758ZM15.2529 12.0592L14.254 13.0524L14.9976 13.8003L15.9965 12.8071L15.2529 12.0592ZM13.6454 13.3722C12.6259 13.4672 9.98835 13.3825 7.13266 10.543L6.38901 11.2909C9.5053 14.3895 12.4713 14.5408 13.7432 14.4223L13.6454 13.3722ZM7.13266 10.543C4.4106 7.8364 3.95969 5.55993 3.90356 4.57232L2.85057 4.63217C2.92121 5.87517 3.47954 8.39799 6.38901 11.2909L7.13266 10.543ZM8.09968 6.1975L8.30134 5.99697L7.55771 5.24908L7.35605 5.4496L8.09968 6.1975ZM8.46186 3.44097L7.57526 2.25662L6.73095 2.88869L7.61755 4.07304L8.46186 3.44097ZM4.59329 1.99884L3.48966 3.0962L4.23332 3.8441L5.33694 2.74674L4.59329 1.99884ZM7.72787 5.82355C7.35605 5.4496 7.35554 5.4501 7.35504 5.4506C7.35487 5.45077 7.35436 5.45128 7.35402 5.45163C7.35333 5.45233 7.35263 5.45303 7.35192 5.45375C7.35049 5.45521 7.34901 5.45672 7.34749 5.4583C7.34445 5.46145 7.34123 5.46487 7.33784 5.46855C7.33105 5.47592 7.32361 5.48434 7.31563 5.49385C7.2997 5.51287 7.28163 5.53629 7.26265 5.56431C7.22459 5.62048 7.18312 5.69476 7.14793 5.78816C7.07612 5.97874 7.03762 6.22997 7.08588 6.54107C7.18027 7.14947 7.59927 7.95312 8.67259 9.02033L9.41621 8.27241C8.4118 7.27369 8.17253 6.66591 8.12809 6.37938C8.10693 6.24302 8.12886 6.17591 8.13491 6.16002C8.13857 6.15019 8.14032 6.14919 8.13582 6.1559C8.13357 6.15918 8.12985 6.16432 8.12401 6.17125C8.12113 6.17472 8.11768 6.17864 8.11368 6.18301C8.11164 6.1852 8.10953 6.1875 8.10714 6.18991C8.10601 6.19112 8.10482 6.19235 8.10355 6.19362C8.10292 6.19425 8.10228 6.19489 8.10165 6.19554C8.10137 6.19586 8.10088 6.19635 8.10067 6.19651C8.10018 6.19701 8.09968 6.1975 7.72787 5.82355ZM8.67259 9.02033C9.74626 10.0879 10.5537 10.5034 11.1631 10.5969C11.4745 10.6446 11.7256 10.6065 11.916 10.5356C12.0094 10.5008 12.0838 10.4598 12.14 10.4221C12.1682 10.4032 12.1917 10.3853 12.2107 10.3695C12.2203 10.3616 12.2287 10.3542 12.2361 10.3475C12.2398 10.3441 12.2433 10.3409 12.2464 10.3379C12.248 10.3364 12.2495 10.3349 12.251 10.3335L12.2531 10.3314C12.2535 10.331 12.254 10.3305 12.2542 10.3304C12.2547 10.3299 12.2552 10.3294 11.8833 9.95541C11.5115 9.58149 11.512 9.581 11.5125 9.58051L11.5135 9.57952L11.5154 9.57762C11.5167 9.57643 11.5179 9.57523 11.5191 9.57404C11.5216 9.57172 11.5239 9.56961 11.5261 9.56757C11.5304 9.56363 11.5344 9.56019 11.5379 9.55737C11.5448 9.55161 11.5499 9.54795 11.5531 9.54577C11.5596 9.54141 11.5583 9.54338 11.5479 9.54725C11.5307 9.55365 11.4617 9.57565 11.323 9.55435C11.0324 9.50984 10.4203 9.27078 9.41621 8.27241L8.67259 9.02033ZM7.57526 2.25662C6.85855 1.29925 5.44922 1.14777 4.59329 1.99884L5.33694 2.74674C5.71078 2.37502 6.37473 2.41286 6.73095 2.88869L7.57526 2.25662ZM3.90356 4.57232C3.88973 4.32896 4.00134 4.07476 4.23332 3.8441L3.48966 3.0962C3.11186 3.47186 2.81485 4.00364 2.85057 4.63217L3.90356 4.57232ZM14.254 13.0524C14.0608 13.2446 13.8536 13.3528 13.6454 13.3722L13.7432 14.4223C14.2598 14.3741 14.683 14.1132 14.9976 13.8003L14.254 13.0524ZM8.30134 5.99697C8.99357 5.30867 9.04503 4.21995 8.46186 3.44097L7.61755 4.07304C7.90126 4.452 7.85907 4.94943 7.55771 5.24908L8.30134 5.99697ZM14.9942 10.6078C15.5693 10.9205 15.6588 11.6555 15.2529 12.0592L15.9965 12.8071C16.9389 11.8701 16.6483 10.3066 15.498 9.68126L14.9942 10.6078ZM12.5754 10.011C12.8454 9.74251 13.28 9.67599 13.6509 9.87758L14.1546 8.951C13.3927 8.53679 12.4472 8.65119 11.8317 9.26304L12.5754 10.011Z"
                    fill="white"
                  />
                </svg>
              </ContactIcon>
              +977 9849836347
            </ContactItem>
            <ContactItem>
              <ContactIcon>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.5 9C1.5 6.17157 1.5 4.75736 2.37868 3.87868C3.25736 3 4.67157 3 7.5 3H10.5C13.3284 3 14.7427 3 15.6213 3.87868C16.5 4.75736 16.5 6.17157 16.5 9C16.5 11.8284 16.5 13.2427 15.6213 14.1213C14.7427 15 13.3284 15 10.5 15H7.5C4.67157 15 3.25736 15 2.37868 14.1213C1.5 13.2427 1.5 11.8284 1.5 9Z"
                    stroke="white"
                  />
                  <path
                    d="M4.5 6L6.11918 7.34931C7.49665 8.4972 8.18543 9.07118 9 9.07118C9.81457 9.07118 10.5034 8.4972 11.8808 7.34931L13.5 6"
                    stroke="white"
                    strokeLinecap="round"
                  />
                </svg>
              </ContactIcon>
              info@yourdomain.com
            </ContactItem>
            <ContactItem>
              <ContactIcon>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.75 6.38598C3.75 3.68752 6.10051 1.5 9 1.5C11.8995 1.5 14.25 3.68752 14.25 6.38598C14.25 9.0633 12.5743 12.1874 9.96007 13.3047C9.35062 13.5651 8.64938 13.5651 8.03993 13.3047C5.42562 12.1874 3.75 9.0633 3.75 6.38598Z"
                    stroke="white"
                  />
                  <path
                    d="M10.5 6.75C10.5 7.57845 9.82845 8.25 9 8.25C8.17155 8.25 7.5 7.57845 7.5 6.75C7.5 5.92157 8.17155 5.25 9 5.25C9.82845 5.25 10.5 5.92157 10.5 6.75Z"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M15.7204 11.625C16.2194 12.0769 16.5 12.5862 16.5 13.125C16.5 14.989 13.1421 16.5 9 16.5C4.85786 16.5 1.5 14.989 1.5 13.125C1.5 12.5862 1.78059 12.0769 2.2796 11.625"
                    stroke="white"
                    strokeLinecap="round"
                  />
                </svg>
              </ContactIcon>
              New Baneshwor, Kathmandu
            </ContactItem>
          </ContactInfo>
          <SocialIcons>
            <SocialIcon>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_242_24384)">
                  <path
                    d="M23.75 12C23.75 5.51065 18.4893 0.25 12 0.25C5.51065 0.25 0.25 5.51065 0.25 12C0.25 17.8648 4.5468 22.7258 10.1641 23.6073V15.3965H7.18068V12H10.1641V9.41133C10.1641 6.46648 11.9182 4.83985 14.6022 4.83985C15.8877 4.83985 17.2324 5.06932 17.2324 5.06932V7.96095H15.7508C14.2911 7.96095 13.8359 8.86668 13.8359 9.7959V12H17.0947L16.5738 15.3965H13.8359V23.6073C19.4532 22.7258 23.75 17.8648 23.75 12Z"
                    fill="#1877F2"
                  />
                  <path
                    d="M16.5738 15.3965L17.0947 12H13.8359V9.79589C13.8359 8.86667 14.2911 7.96094 15.7508 7.96094H17.2324V5.06932C17.2324 5.06932 15.8877 4.83984 14.6022 4.83984C11.9182 4.83984 10.164 6.46647 10.164 9.41132V12H7.18066V15.3965H10.164V23.6072C10.7623 23.7011 11.3754 23.75 12 23.75C12.6246 23.75 13.2377 23.7011 13.8359 23.6072V15.3965H16.5738Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_242_24384">
                    <rect width="24" height="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4.81175 0.348633C2.34657 0.348633 0.348145 2.34706 0.348145 4.81225V16.7152C0.348145 19.1804 2.34657 21.1789 4.81175 21.1789H16.7148C19.1799 21.1789 21.1783 19.1804 21.1783 16.7152V4.81225C21.1783 2.34706 19.1799 0.348633 16.7148 0.348633H4.81175ZM17.9996 4.81872C17.9996 5.52879 17.424 6.10443 16.7139 6.10443C16.0038 6.10443 15.4282 5.52879 15.4282 4.81872C15.4282 4.10863 16.0038 3.533 16.7139 3.533C17.424 3.533 17.9996 4.10863 17.9996 4.81872ZM10.7635 7.19782C8.79412 7.19782 7.19764 8.7943 7.19764 10.7636C7.19764 12.733 8.79412 14.3295 10.7635 14.3295C12.7328 14.3295 14.3293 12.733 14.3293 10.7636C14.3293 8.7943 12.7328 7.19782 10.7635 7.19782ZM5.48336 10.7636C5.48336 7.84752 7.84734 5.48353 10.7635 5.48353C13.6796 5.48353 16.0436 7.84752 16.0436 10.7636C16.0436 13.6798 13.6796 16.0437 10.7635 16.0437C7.84734 16.0437 5.48336 13.6798 5.48336 10.7636Z"
                  fill="white"
                />
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M23.2314 6.3482C22.9571 5.3345 22.1652 4.54265 21.1515 4.26835C19.3279 3.771 11.9881 3.771 11.9881 3.771C11.9881 3.771 4.64833 3.78607 2.8247 4.28342C1.81099 4.55772 1.01914 5.34957 0.744833 6.36327C0.19322 9.60362 -0.0207945 14.541 0.759905 17.6518C1.03421 18.6655 1.82607 19.4573 2.83975 19.7316C4.6634 20.229 12.0032 20.229 12.0032 20.229C12.0032 20.229 19.343 20.229 21.1666 19.7316C22.1803 19.4573 22.9722 18.6655 23.2465 17.6518C23.8282 14.4069 24.0076 9.47252 23.2314 6.3482Z"
                  fill="#FF0000"
                />
                <path
                  d="M9.65234 15.5266L15.7412 11.9998L9.65234 8.47314V15.5266Z"
                  fill="white"
                />
              </svg>
            </SocialIcon>
            <SocialIcon>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <rect width="24" height="24" fill="url(#pattern0_242_24393)" />
                <defs>
                  <pattern
                    id="pattern0_242_24393"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      xlinkHref="#image0_242_24393"
                      transform="scale(0.0208333)"
                    />
                  </pattern>
                  <image
                    id="image0_242_24393"
                    width="48"
                    height="48"
                    preserveAspectRatio="none"
                    xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAMKADAAQAAAABAAAAMAAAAADbN2wMAAADlklEQVRoBe1Yr28UURA+gUCcQFRUVKw4UVmBQK5AVlZUIO4PqDhRUYGo5wQCiSChggRcm7QJJD1HBQk4SBAVCAQCgahA0O8jvHT6Zd7u7N3eHmInmezMe9/8eG/nvbm9waCnfgf6HbA7sAnlCvynIR9bJy3JW/DzS/L4Db0EV9I+ZpsugPhxpddmkyPAv4M1j52ImzsAXTjG6kz1n7DZiASowaxj/jNY/U9q7G5NF9D09alDT397y0tzZQiT92D1PW3uajDYcxxxzFIEY/FVMt/8KViTP6oyqpubiUO+lQJsaQbFBvUwFp+TX4of+jwDc2FzUwFLLaVz8ZbDNAnMErGbQJnncAhemMbwoM55U1kaQ6nDWLyVeTjVloeYh7k1OoEnG4S9gj3DUgRj8ZR5LVq/lHl9jsCtEq9HXpM2GG8LWyYRjE2qhMLGZH2yXNnAlkKP4NUGo6yl5GEOnGxyXfahg2116A282UVwB3XH6jAsD6/L7raaacbZGsZ/gO0iPkK3pVSF4cFcuMvCx0LkHbxD8ehhngDjddmnYtuJ+gpR7FtgKd2XyIqx+CQTsxK6h6jfwCkRPlkad8GJPIzFvwPQll6y6+y5jUg2IcpTie5hiPsAHgp2JeoLRLWLYCk9kEwUQzwX9l8Qd/ESbBfxFbrd3QhmpYspZQFczDPJKIIRk25VJmzfAuVSUohgxKQ71SuTS4SvKyXFdJexE2kbY/oWnguOB5wH3eIUIybdqNxpr8syUS7M0hSKXYCHsfily2xGp05SKUk2PDa1RGx2X8Bpnk/FJGwnT+9b1iZHmRhLXikpxuKXJnvlcIFo3viOZHEIXReqGDFpV504CfD30DqYZfVJ5vkzfA2cKIJJ2Naf3CndPX6kjEykLch647w28xQjGDFZXC3hQhPLfcs+BlYXuispHAQwYjK/yh3T/4m4mDLjkmXCM2EXof+hRjAZ982GWR7et2zdwduE3RXYLuJYQkcwYtJM5cHkAbVJUJ4E3ew7tmOxjWDEJKYOAfO6LK/KKLFMZmC7ASylApwogknY8JNOvS57FPZwAywg6vk5v5n+K0UwYlKtel32DCZc2Dy0ByP7FihzzFIEY/FZmSWiwXijDLMWsYkZYOq3TuebK8Bh4uFUp6nLhp1kgBsY1/9ZNZan8xyG3nyky2ZyCw+PgfSSrBvjTVVJJWajXbbSUWDyBJi6hHWe/YQ9o6d+B/od+LcD16hYSei003sqAAAAAElFTkSuQmCC"
                  />
                </defs>
              </svg>
            </SocialIcon>
          </SocialIcons>
        </RightSection>
      </MainContent>

      <Footer>
        <Copyright>©2025 Clinic Name. All Rights Reserved</Copyright>
        <FooterLinks>
          <FooterLink href="#">Privacy Policy</FooterLink>
          <FooterLink href="#">Terms of Service</FooterLink>
          <FooterLink href="#">Cookies Settings</FooterLink>
        </FooterLinks>
      </Footer>
    </Wrapper>
  );
};

export default FooterSection;
