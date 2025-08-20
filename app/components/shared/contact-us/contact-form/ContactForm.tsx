"use client";
import styled from "@emotion/styled";
import { useForm } from "react-hook-form";
import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp, FaSort, FaChevronDown } from "react-icons/fa";
import Link from "next/link";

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
`;

const FormWrapper = styled.div`
  display: flex;

  width: 90%;
  background: white;

  overflow: hidden;
  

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

  @media (max-width: 768px) {
  display: none;
  }
`;

const LeftContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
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
    opacity: 0.8;
  }
`;

const SocialSection = styled.div`
  h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 12px;
`;

const SocialIcon = styled.div`
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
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

  @media (min-width: 768px) {
    padding: 30px;
    gap: 20px;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  &.two-column {
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  /* Remove the mobile override to keep two columns on mobile */
  @media (max-width: 768px) {
    &.two-column {
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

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

  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }

  &::placeholder {
    color: #999;
  }
`;

const Select = styled.select`
  width: 100%;            /* take full width of wrapper */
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
    right: 12px;           /* distance from right border */
    top: 50%;              /* vertically center */
    transform: translateY(-50%);
    pointer-events: none;  /* click passes through to select */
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
  border: 1px solid ${props => props.isSelected ? 'var(--primary-color)' : '#e1e1e1'};
  border-radius: 12px;
  background: ${props => props.isSelected ? 'F2EFF6' : 'white'};
  color: ${props => props.isSelected ? 'var(--primary-color)' : 'var(--text-secondary)'};
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
 font-weight: ${props => props.isSelected ? '600' : '200'};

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

const ContactForm: React.FC = () => {
  const { register, handleSubmit, watch, setValue } = useForm<FormValues>({
    defaultValues: {
      category: 'Procedure'
    }
  });
  
  const selectedCategory = watch('category');

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  const handleCategorySelect = (category: string) => {
    setValue('category', category);
  };

  return (
    <Container>
      <FormWrapper>
        <LeftPanel>
          <LeftContent>
            <WelcomeSection>
              <h2>Get Clue. Endless Care.</h2>
              <p>
                Together, we've helped clients find success and potential
                and get back on track to living healthier lives.
              </p>
            </WelcomeSection>

            <ContactInfo>
              <ContactItem>
                <FaEnvelope />
                <span>Mail us: clue@gmail.com</span>
              </ContactItem>
              <ContactItem>
                <FaPhone />
                <span>Call us: 01-5910034</span>
              </ContactItem>
              <ContactItem>
                <FaMapMarkerAlt />
                <span>Route 1D: Ghattekulo, Anamnagar, Nepal</span>
              </ContactItem>
            </ContactInfo>

            <SocialSection>
              <h3>Connect with Us</h3>
              <SocialIcons>
                <SocialIcon>
                  <FaFacebook />
                </SocialIcon>
                <SocialIcon>
                  <FaInstagram />
                </SocialIcon>
                <SocialIcon>
                  <FaWhatsapp />
                </SocialIcon>
              </SocialIcons>
            </SocialSection>
          </LeftContent>
        </LeftPanel>

        <RightPanel onSubmit={handleSubmit(onSubmit)}>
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
            <Input
              id="mobileNumber"
              placeholder="9876543210"
              {...register("mobileNumber")}
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="test@gmail.com"
              {...register("email")}
            />
          </FormGroup>

<FormGrid className="two-column">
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
</FormGrid>


          <FormGroup>
            <Label>Category</Label>
            <CategoryButtons>
              {['Procedure', 'Product', 'Lab Test'].map((category) => (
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

          <SubmitButton type="submit">
            Send Message
          </SubmitButton>
        </RightPanel>
      </FormWrapper>
    </Container>
  );
};

export default ContactForm;