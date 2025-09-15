import React from "react";
import "../../styles/EmployeeStep5.css";

const EmployeeStep5 = () => {
  return (
    <div className="employee-login-container">
      <div className="form-row">
        <span className="label">Username</span>
        <input type="text" className="text-input" />
        <span className="label">Email</span>
        <input type="text" className="text-input" />
        <span className="label">Password</span>
        <input type="text" className="text-input" />
      </div>

      <div className="status-row">
        <span className="label">Status</span>
        <label className="radio-container">
          <input className="radio-button" type="radio" name="status" />
          Active
        </label>
        <label className="radio-container">
          <input className="radio-button" type="radio" name="status" />
          Inactive
        </label>
      </div>
    </div>
  );
};

export default EmployeeStep5;
