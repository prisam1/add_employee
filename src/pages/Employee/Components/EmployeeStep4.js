import React from "react";
import "../../styles/EmployeeStep4.css";

const EmployeeStep4 = () => {
  return (
    <div className="employee-form-container">
      <div className="form-row-company">
        <div className="form-group-company">
          <span className="label">Employment Type</span>
          <label className="radio-container">
            <input
              className="radio-button"
              type="radio"
              name="employmentType"
            />
            Full - Time
          </label>
          <label className="radio-container">
            <input
              className="radio-button"
              type="radio"
              name="employmentType"
            />
            Part - Time
          </label>
          <label className="radio-container">
            <input
              className="radio-button"
              type="radio"
              name="employmentType"
            />
            Internship
          </label>
        </div>
        <div className="form-group-company">
          <span className="label">Work Mode</span>
          <label className="radio-container">
            <input className="radio-button" type="radio" name="workMode" /> Work
            From Home
          </label>
          <label className="radio-container">
            <input className="radio-button" type="radio" name="workMode" /> Work
            From Office
          </label>
          <label className="radio-container">
            <input className="radio-button" type="radio" name="workMode" />{" "}
            Hybrid
          </label>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group-company_2">
          <span className="label">Employee Status</span>
          <label className="radio-container">
            <input className="radio-button" type="radio" name="status" /> Active
          </label>
          <label className="radio-container">
            <input className="radio-button" type="radio" name="status" />
            Probation
          </label>
          <label className="radio-container">
            <input className="radio-button" type="radio" name="status" />
            Resigned
          </label>
          <label className="checkbox-label">
            Offer Letter (auto - generate)
            <input className="radio-button" type="checkbox" />
          </label>
          <div className="terms-conditions-group">
            <span className="label">Terms & Conditions</span>
            <input type="text" className="text-input" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeStep4;
