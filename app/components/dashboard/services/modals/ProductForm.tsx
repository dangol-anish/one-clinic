import React from "react";

interface ProductFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
}

const ProductForm: React.FC<ProductFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
}) => {
  const handleNext = () => {
    // Example: collect step data
    onNext({ step: currentStep, productName: "Example Product" });
  };

  const handleFinalSubmit = () => {
    onSubmit({ finalStep: currentStep, productName: "Final Product" });
  };

  return (
    <div>
      <p>Product Form - Step {currentStep + 1}</p>
      {currentStep < 1 ? (
        <button onClick={handleNext}>Next</button>
      ) : (
        <button onClick={handleFinalSubmit}>Submit</button>
      )}
    </div>
  );
};

export default ProductForm;
