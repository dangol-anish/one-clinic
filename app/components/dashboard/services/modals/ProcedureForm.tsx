import React from "react";

interface ProcedureFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
}

const ProcedureForm: React.FC<ProcedureFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
}) => {
  const handleNext = () => {
    onNext({ step: currentStep, value: "example" });
  };

  const handleFinalSubmit = () => {
    onSubmit({ finalStep: currentStep, value: "final" });
  };

  return (
    <div>
      <p>Procedure Form - Step {currentStep + 1}</p>
      {currentStep < 1 ? (
        <button onClick={handleNext}>Next</button>
      ) : (
        <button onClick={handleFinalSubmit}>Submit</button>
      )}
    </div>
  );
};

export default ProcedureForm;
