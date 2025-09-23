import React from 'react';

interface FormProgressProps {
  currentStep: number;
  totalSteps: number;
  stepTitles: string[];
}

const FormProgress: React.FC<FormProgressProps> = ({ currentStep, totalSteps, stepTitles }) => {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm font-semibold text-gray-800">
          Step {currentStep}/{totalSteps}: <span className="font-normal">{stepTitles[currentStep - 1]}</span>
        </p>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div 
          className="bg-black h-1.5 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default FormProgress;
