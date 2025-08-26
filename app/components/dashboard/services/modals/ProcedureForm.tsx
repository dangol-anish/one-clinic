import React from "react";
import { useForm } from "react-hook-form";
import styled from "@emotion/styled";
import { AiOutlineCheck } from "react-icons/ai";

interface ProcedureFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
}

const steps = [
  { title: "Basic Info" },
  { title: "Available Doctors" },
  { title: "Pricing & Duration" },
  { title: "Preparation Info" },
];

// Styled Components
const Container = styled.div`
  width: 100%;
`;

const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 1em;
`;

const StepItem = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
  font-weight: ${({ active }) => (active ? "700" : "600")};
  font-size: 12px;
`;

const StepCircle = styled.div<{ active: boolean; completed: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid
    ${({ active, completed }) =>
      active || completed ? "var(--color-primary)" : "#c0bfc7"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  background: #fff;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
`;

const StepLine = styled.div<{ completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 8px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: white;
  padding: 1rem;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
`;

const FormField = styled.input`
  padding: 0.5rem;
  border: 1px solid #c0bfc7;
  border-radius: 4px;
  font-size: 14px;
`;

const Label = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  justify-content: flex-end;
`;

const Button = styled.button<{ variant: "primary" | "outline" }>`
  padding: 8px 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  border: 1px solid var(--color-primary);
  background-color: ${(props) =>
    props.variant === "primary" ? "var(--color-primary)" : "white"};
  color: ${(props) =>
    props.variant === "primary" ? "white" : "var(--color-primary)"};
`;

const ProcedureForm: React.FC<ProcedureFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
}) => {
  const { register, handleSubmit } = useForm();

  const handleNextStep = (data: any) => {
    onNext(data);
  };

  const handleFinalSubmit = (data: any) => {
    onSubmit(data);
  };

  const isLastStep = currentStep === steps.length - 1;

  return (
    <Container>
      {/* Step Header */}
      <StepHeader>
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <StepItem
              active={idx === currentStep}
              completed={idx < currentStep}
            >
              <StepCircle
                active={idx === currentStep}
                completed={idx < currentStep}
              >
                {idx < currentStep ? <AiOutlineCheck size={12} /> : idx + 1}
              </StepCircle>
              {step.title}
            </StepItem>
            {idx < steps.length - 1 && (
              <StepLine completed={idx < currentStep} />
            )}
          </React.Fragment>
        ))}
      </StepHeader>

      {/* Form */}
      <Form
        id="procedureForm"
        onSubmit={handleSubmit(isLastStep ? handleFinalSubmit : handleNextStep)}
      >
        <Label>
          Step {currentStep + 1}: {steps[currentStep].title}
        </Label>
        <FormField
          {...register(`step${currentStep}`, { required: true })}
          placeholder={`Enter info for ${steps[currentStep].title}`}
        />
      </Form>

      {/* Buttons outside the form */}
      <ButtonGroup>
        {currentStep > 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            Back
          </Button>
        )}
        <Button variant="primary" type="submit" form="procedureForm">
          {isLastStep ? "Submit" : "Next"}
        </Button>
      </ButtonGroup>
    </Container>
  );
};

export default ProcedureForm;
