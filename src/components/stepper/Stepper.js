import { IMAGES } from "../../constants/index.js";
import "./Stepper.css";

export default function Stepper({ steps, currentStep }) {
  return (
    <div className="stepper">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;

        return (
          <div key={index} className="stepper-item">
            <div
              className={`stepper-icon ${
                isCompleted ? "completed" : isActive ? "active" : ""
              }`}
            >
              <div className="img-container">
                <img
                  src={
                    isCompleted || isActive ? IMAGES.fill : IMAGES.without_fill
                  }
                  alt={step.title}
                  className="icon-img"
                />
              </div>
              <div className="text-container">
                <p className="step-label">Step {index + 1}</p>
                <p className="step-label">{step}</p>
              </div>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`step-connector ${
                  index < currentStep ? "filled" : ""
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
