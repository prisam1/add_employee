import React from "react";
import "../../styles/EmployeeStep6.css";

const EmployeeStep8 = () => {
  return (
    <div className="employee-login-container">
      <div className="form-row">
        <span className="label">Title</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Date</span>
        <input type="text" className="text-input" />
        <span className="label">Location</span>
        <input type="text" className="text-input" />
        <span className="label">Certificates</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Description</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Gallery</span>
        <input type="text" className="text-input" />
      </div>
      <p className="status-row-end-educational">+ Add More Educational</p>
    </div>
  );
};

export default EmployeeStep8;
