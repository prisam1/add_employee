import { useState } from "react";
import Step1BasicInfo from "./EmployeeStep1";
import Step2AddressFamily from "./EmployeeStep2";
import EmployeeStep3 from "./EmployeeStep3";
import EmployeeStep4 from "./EmployeeStep4";
import EmployeeStep5 from "./EmployeeStep5";
import EmployeeStep6 from "./EmployeeStep6";
import EmployeeStep7 from "./EmployeeStep7";
import EmployeeStep8 from "./EmployeeStep8";
import BottomSheet from "../../../components/bottomSheet/BottomSheet";
import Stepper from "../../../components/stepper/Stepper";
import "../../styles/Employee.css";

const steps = [
  "Basic Info",
  "Address & Family Info",
  "Salary & Bank Info",
  "Company Record",
  "Login Credentials",
  "Personal Profile",
  "Educational Details",
  "Activement",
];

export default function AddEmployeeSheet({ open, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const renderStepForm = () => {
    switch (currentStep) {
      case 0:
        return <Step1BasicInfo />;
      case 1:
        return (
          <Step2AddressFamily formData={formData} setFormData={setFormData} />
        );
      case 2:
        return <EmployeeStep3 />;
      case 3:
        return <EmployeeStep4 />;
      case 4:
        return <EmployeeStep5 />;
      case 5:
        return <EmployeeStep6 />;
      case 6:
        return <EmployeeStep7 />;
      case 7:
        return <EmployeeStep8 />;
      default:
        return <Step1BasicInfo />;
    }
  };

  return (
    <BottomSheet isOpen={open} onClose={onClose}>
      <div className="bottom-sheet-form-container">
        <div className="header-title">
          <h2 className="title">Add Employee</h2>
          <p className="subtitle">
            Fill in the details step by step to create a new employee profile.
            This process has 8 steps.
          </p>
        </div>

        <Stepper steps={steps} currentStep={currentStep} />

        {renderStepForm()}
      </div>

      <div className="actions-container">
        <p className="steps-text">{currentStep + 1}/8</p>
        <div className="actions">
          {currentStep >= 5 && (
            <button disabled={true} className="skipButton">
              Skip
            </button>
          )}
          {currentStep >= 1 && (
            <button
              className="backButton"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              Back
            </button>
          )}

          <button className="nextButton" onClick={nextStep}>
            Next
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
