import React from "react";

interface LabTestFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
}

const LabTestForm: React.FC<LabTestFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
}) => {
  const handleNext = () => {
    // Example: collect step data
    onNext({ step: currentStep, labTestName: "Example Lab Test" });
  };

  const handleFinalSubmit = () => {
    onSubmit({ finalStep: currentStep, labTestName: "Final Lab Test" });
  };

  return (
    <div>
      <p>Lab Test Form - Step {currentStep + 1}</p>
      {currentStep < 1 ? (
        <button onClick={handleNext}>Next</button>
      ) : (
        <button onClick={handleFinalSubmit}>Submit</button>
      )}
    </div>
  );
};

export default LabTestForm;
