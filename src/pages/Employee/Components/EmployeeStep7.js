import React from "react";
import "../../styles/EmployeeStep6.css";

const EmployeeStep7 = () => {
  return (
    <div className="employee-login-container">
      <div className="form-row">
        <span className="label">Title</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Start Date</span>
        <input type="text" className="text-input" />
        <span className="label">End Date</span>
        <input type="text" className="text-input" />
        <span className="label">Grade</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Name Of School / College / Institue</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Description</span>
        <input type="text" className="text-input" />
      </div>
      <p className="status-row-end-educational">+ Add More Educational</p>
    </div>
  );
};

export default EmployeeStep7;
