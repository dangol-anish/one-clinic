"use client";
import Facebook from "@/public/contact-us/facebook.svg";
import NepalFlag from "@/public/contact-us/nepal.svg";
import Whatsapp from "@/public/contact-us/whatsapp.svg";
import X from "@/public/contact-us/x.svg";
import Youtube from "@/public/contact-us/youtube.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import { useForm } from "react-hook-form";
import {
  FaChevronDown,
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaSort,
} from "react-icons/fa";

type FormValues = {
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: string;
  age: string;
  category: string;
  message: string;
};

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  background: white;
  padding-bottom: 1em;
`;

const FormWrapper = styled.div`
  display: flex;

  width: 90%;
  background: white;

  overflow: hidden;

  border-radius: 12px;
  @media (max-width: 768px) {
    flex-direction: column;
    max-width: 400px;
  }
`;

const LeftPanel = styled.div`
  background: var(--color-white);
  color: white;
  padding: 40px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 600px;
  display: none;

  @media (min-width: 768px) {
    display: flex;
    background: var(--color-primary);
    max-width: 30vw;
  }
`;

const LeftContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
`;

const WelcomeSection = styled.div`
  h2 {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 12px;
    line-height: 1.2;
  }

  p {
    font-size: 16px;
    line-height: 1.5;
    opacity: 0.9;
  }

  @media (max-width: 768px) {
    h2 {
      font-size: 24px;
    }
    p {
      font-size: 14px;
    }
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;

  svg {
    font-size: 16px;
  }
`;

const SocialSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 12px;
`;

const SocialIcon = styled.div`
  width: 36px;
  height: 36px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: white;
    transform: translateY(-2px);
  }

  svg {
    font-size: 18px;
    color: white;
  }
`;

const RightPanel = styled.form`
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 1em;
  width: 100%; /* ensure it spans full width */

  @media (min-width: 768px) {
    padding: 30px;
    gap: 20px;
    border: 1px solid var(--stroke);
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  &.two-column {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  @media (min-width: 768px) {
    &.two-column {
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%; /* Ensure full width */
`;

const InfoText = styled.span`
  font-size: 16px;
  color: white;
`;

const InfoTextBold = styled.span`
  font-weight: 600;
`;

const Label = styled.label`
  font-size: 16px;
  font-weight: 500;
  color: 
  margin-bottom: 4px;
`;

const Input = styled.input`
  padding: 10px 10px;
  border: 1px solid #e1e1e1;
  border-radius: 16px;
  font-size: 14px;
  color: #333;
  background: white;
  transition: border-color 0.3s ease;
  width: 100%; /* Ensure full width */

  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }

  &::placeholder {
    color: #999;
  }
`;

const Select = styled.select`
  width: 100%; /* take full width of wrapper */
  padding: 10px 36px 10px 10px; /* right padding to fit icon */
  border: 1px solid #e1e1e1;
  border-radius: 16px;
  font-size: 14px;
  color: #333;
  background: white;
  cursor: pointer;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
  display: inline-block;

  svg {
    position: absolute;
    right: 12px; /* distance from right border */
    top: 50%; /* vertically center */
    transform: translateY(-50%);
    pointer-events: none; /* click passes through to select */
    color: ;
    font-size: 16px;
  }
`;

const TextArea = styled.textarea`
  padding: 14px 16px;
  border: 1px solid #e1e1e1;
  border-radius: 16px;
  font-size: 14px;
  color: #333;
  background: white;
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }

  &::placeholder {
    color: #999;
  }
`;

const CategoryButtons = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const CategoryButton = styled.button<{ isSelected: boolean }>`
  padding: 8px 16px;
  border: 1px solid
    ${(props) => (props.isSelected ? "var(--primary-color)" : "#e1e1e1")};
  border-radius: 12px;
  background: ${(props) => (props.isSelected ? "F2EFF6" : "white")};
  color: ${(props) =>
    props.isSelected ? "var(--primary-color)" : "var(--text-secondary)"};
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: ${(props) => (props.isSelected ? "600" : "200")};
`;

const SubmitButton = styled.button`
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 16px;
  padding: 10px 32px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-end;

  &:hover {
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
  }
`;

const TextBottom = styled.button`
  font-size: 20px;
  font-weight: 600;
  text-align: start;

  @media (min-width: 768px) {
  }
`;

const ThreeStack = styled.div`
  display: grid;
  width: 100%; /* important! make the grid stretch */
  grid-template-columns: 1fr; /* stack on mobile */
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: 2fr 1fr 1fr; /* Email takes 2 parts, Gender and Age take 1 part each */
    gap: 16px;
  }
`;

const GenderAgeRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 100%;

  @media (min-width: 768px) {
    display: contents; /* This makes the children participate in the parent grid */
  }
`;

const InputWithIconWrapper = styled.div`
  position: relative;
  width: 100%;

  svg,
  img {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    height: 20px;
    width: 20px;
  }
`;

const PhoneInput = styled(Input)`
  padding-left: 40px; /* leave space for the icon */
`;

const ContactForm: React.FC = () => {
  const { register, handleSubmit, watch, setValue } = useForm<FormValues>({
    defaultValues: {
      category: "Procedure",
    },
  });

  const selectedCategory = watch("category");

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  const handleCategorySelect = (category: string) => {
    setValue("category", category);
  };

  return (
    <Container>
      <FormWrapper>
        <LeftPanel>
          <LeftContent>
            <WelcomeSection>
              <h2>One Clinic. Endless Care.</h2>
              <p>
                We bring together expert doctors, advanced facilities, and
                compassionate service under one roof. From routine check-ups to
                specialized treatments, your health is our priority.
              </p>
            </WelcomeSection>

            <ContactInfo>
              <ContactItem>
                <FaEnvelope />
                <InfoText>
                  <InfoTextBold>Mail us</InfoTextBold> clue@gmail.com
                </InfoText>
              </ContactItem>
              <ContactItem>
                <FaPhone />
                <InfoText>
                  <InfoTextBold>Call on:</InfoTextBold> 01-5910034
                </InfoText>
              </ContactItem>
              <ContactItem>
                <FaMapMarkerAlt />
                <InfoText>
                  <InfoTextBold>Reach Us:</InfoTextBold>
                  Ghattekulo, Anamnagar, Nepal
                </InfoText>
              </ContactItem>
              <ContactItem>
                <FaClock />
                <InfoText>
                  <InfoTextBold> Mon - Fri:</InfoTextBold>
                  8:00am - 7:00pm
                </InfoText>
              </ContactItem>
            </ContactInfo>

            <SocialSection>
              <TextBottom>Connect with Us</TextBottom>
              <SocialIcons>
                <SocialIcon>
                  <Image src={Facebook} height={24} width={24} alt="Facebook" />
                </SocialIcon>
                <SocialIcon>
                  <Image src={X} height={24} width={24} alt="X" />
                </SocialIcon>
                <SocialIcon>
                  <Image src={Youtube} height={24} width={24} alt="Youtube" />
                </SocialIcon>
                <SocialIcon>
                  <Image src={Whatsapp} height={24} width={24} alt="Whatsapp" />
                </SocialIcon>
              </SocialIcons>
            </SocialSection>
          </LeftContent>
        </LeftPanel>

        <RightPanel onSubmit={handleSubmit(onSubmit)}>
          <FormGrid className="two-column">
            <FormGroup>
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                placeholder="Laxila Maharjan"
                {...register("fullName")}
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="mobileNumber">Enter Mobile Number</Label>
              <InputWithIconWrapper>
                <Image src={NepalFlag} alt="Nepal" width={20} height={20} />
                <PhoneInput
                  id="mobileNumber"
                  placeholder="9876543210"
                  {...register("mobileNumber")}
                />
              </InputWithIconWrapper>
            </FormGroup>
          </FormGrid>

          <ThreeStack>
            <FormGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="test@gmail.com"
                {...register("email")}
              />
            </FormGroup>

            <GenderAgeRow>
              <FormGroup>
                <Label htmlFor="gender">Gender</Label>
                <SelectWrapper>
                  <Select id="gender" {...register("gender")}>
                    <option value="">Female</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </Select>
                  <FaChevronDown size={12} /> {/* downward arrow for gender */}
                </SelectWrapper>
              </FormGroup>

              <FormGroup>
                <Label htmlFor="age">Age</Label>
                <SelectWrapper>
                  <Select id="age" {...register("age")}>
                    <option value="">32</option>
                    <option value="18-25">18-25</option>
                    <option value="26-35">26-35</option>
                    <option value="36-45">36-45</option>
                    <option value="46-55">46-55</option>
                    <option value="56+">56+</option>
                  </Select>
                  <FaSort size={12} /> {/* up/down icon for age */}
                </SelectWrapper>
              </FormGroup>
            </GenderAgeRow>
          </ThreeStack>

          <FormGroup>
            <Label>Category</Label>
            <CategoryButtons>
              {["Procedure", "Product", "Lab Test"].map((category) => (
                <CategoryButton
                  key={category}
                  type="button"
                  isSelected={selectedCategory === category}
                  onClick={() => handleCategorySelect(category)}
                >
                  {category}
                </CategoryButton>
              ))}
            </CategoryButtons>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="message">Remarks / Subject</Label>
            <TextArea
              id="message"
              placeholder="Write a message"
              {...register("message")}
            />
          </FormGroup>

          <SubmitButton type="submit">Send Message</SubmitButton>
        </RightPanel>
      </FormWrapper>
    </Container>
  );
};

export default ContactForm;
