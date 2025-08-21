"use client";
import styled from "@emotion/styled";
import { useForm } from "react-hook-form";
import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  contactNumber: string;
  subject: string;
  message: string;
  agree: boolean;
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 2rem;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 900px) {
    padding: 3rem 1.5rem;
  }

  @media (max-width: 500px) {
    padding: 2rem 1rem;
  }
`;

// const SubHeading = styled.p`
//   text-align: center;
//   font-size: 16px;
//   color: #777;
//   max-width: 500px;
// `;

const FormWrapper = styled.div`
  display: flex;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  width: 100%;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const LeftPanel = styled.div`
  background: var(--primary-color);
  color: white;
  display: flex;
  flex-direction: column;
  padding: 2em;
  flex: 1;
  min-width: 300px;
  justify-content: flex-end;
  gap: 1em;

  @media (max-width: 900px) {
    padding: 1.5em 1.5em 2em;
    min-width: auto;
  }

  @media (max-width: 500px) {
    padding: 1.2em 1em 1.5em;
  }
`;

const ContactInfo = styled.div`
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 14px;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;
`;

const RightPanel = styled.form`
  flex: 2;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 900px) {
    padding: 1.5rem 1.5rem 2rem;
  }

  @media (max-width: 500px) {
    padding: 1rem 1rem 1.5rem;
  }
`;

const TwoColumn = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
  display: block;
  color: #333;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  width: 100%;
  color: var(--description);

  &::placeholder {
    color: #999;
    opacity: 1;
  }
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  resize: vertical;
  width: 100%;

  &::placeholder {
    color: #999;
    opacity: 1;
  }
`;

const CheckboxWrapper = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 14px;
  color: #555;
  justify-content: space-between;

  @media (max-width: 500px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
`;

const SubmitButton = styled.button`
  background: var(--primary-color);
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  cursor: pointer;
  font-size: 16px;
  min-width: 15vw;

  @media (max-width: 900px) {
    min-width: auto;
    width: 100%;
  }
`;

const Heading = styled.h1`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: black;
  padding-bottom: 0.5em;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const Text = styled.div`
  color: white;
  width: 60%;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  flex-shrink: 0;

  @media (max-width: 900px) {
    width: 100%;
    padding-top: 2%;
  }

  @media (max-width: 500px) {
    padding-top: 1%;
  }
`;

const TextHeading = styled.div`
  color: var(--heading);
  width: 60%;
  z-index: 999;

  @media (max-width: 900px) {
    width: 100%;
  }
`;

const TextHeadingLeft = styled.div`
  color: white;
  width: 60%;
  font-size: 1.2em;
  font-weight: bold;

  @media (max-width: 900px) {
    width: 100%;
  }
`;

const TextDescription = styled.div`
  color: var(--text-light);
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

const CheckboxGap = styled.div`
  display: flex;
  justify-content: 1em;
  width: 100%;
  gap: 1em;

  @media (max-width: 500px) {
    gap: 0.5em;
  }
`;

const Highlight = styled.div`
  color: var(--highlight);
  display: inline;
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

  @media (min-width: 1024px) {
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h4-size);
    color: var(--text-secondary);
    width: 70%;
    line-height: 1.6;
    text-align: center;
  }
`;

const TextContainer = styled.div`
  color: var(--text-primary);

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const HomeForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <Container>
      <TextContainer>
        <MainHeadlineSmall>
          <SoftPeachSpan>Our Impact in </SoftPeachSpan>
          <PrimaryDarkSpan>Real Time</PrimaryDarkSpan>
        </MainHeadlineSmall>

        <Description>
          We are a dedicated dermatology clinic committed to delivering advanced
          skin, hair, and aesthetic care in a comfortable and professional
          environment.
        </Description>
      </TextContainer>

      <FormWrapper>
        <LeftPanel>
          <div>
            <TextHeadingLeft>Let’s Talk</TextHeadingLeft>
            <p>Whether it’s feedback or support, we’d love to hear from you.</p>
          </div>
          <ContactInfo>
            <ContactItem>
              <FaEnvelope /> Mail us: Inflancer@gmail.com
            </ContactItem>
            <ContactItem>
              <FaPhone /> Call us: +977 9845098450
            </ContactItem>
            <ContactItem>
              <FaMapMarkerAlt /> Visit us: Gwarko-Lalitpur, Nepal
            </ContactItem>
          </ContactInfo>
          <SocialIcons>
            <SocialIconPlaceholder>
              <Image
                src="/contact/facebook.svg"
                alt=""
                width="20"
                height="20"
              />
            </SocialIconPlaceholder>
            <SocialIconPlaceholder>
              <Image
                src="/contact/instagram.svg"
                alt=""
                width="20"
                height="20"
              />
            </SocialIconPlaceholder>
            <SocialIconPlaceholder>
              <Image
                src="/contact/whatsapp.svg"
                alt=""
                width="20"
                height="20"
              />
            </SocialIconPlaceholder>
          </SocialIcons>
        </LeftPanel>

        <RightPanel onSubmit={handleSubmit(onSubmit)}>
          <TextHeading>24x7 Support at your Service</TextHeading>
          <TextDescription>
            Our friendly team would love to hear from you.
          </TextDescription>

          <TwoColumn>
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                placeholder="Enter first name"
                {...register("firstName")}
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                placeholder="Enter last name"
                {...register("lastName")}
              />
            </div>
          </TwoColumn>

          <TwoColumn>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="Enter email"
                {...register("email")}
              />
            </div>
            <div>
              <Label htmlFor="contactNumber">Contact Number</Label>
              <Input
                id="contactNumber"
                placeholder="+977"
                {...register("contactNumber")}
              />
            </div>
          </TwoColumn>

          <div>
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="Enter your Subject"
              {...register("subject")}
            />
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <TextArea
              id="message"
              placeholder="Your Message goes here..."
              rows={4}
              {...register("message")}
            />
          </div>

          <CheckboxWrapper htmlFor="agree">
            <CheckboxGap>
              <input type="checkbox" id="agree" {...register("agree")} />I agree
              to terms of services and privacy policy
            </CheckboxGap>

            <SubmitButton type="submit">
              {" "}
              <Link href="/register">Get Started</Link>
            </SubmitButton>
          </CheckboxWrapper>
        </RightPanel>
      </FormWrapper>
    </Container>
  );
};

export default HomeForm;
