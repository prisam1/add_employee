import React from "react";
import "../../styles/EmployeeStep3.css";

const EmployeeStep3 = () => {
  return (
    <form className="employee-form">
      <div className="form-row">
        <label>Salary (CTC / In - Hand)</label>
        <input type="text" />
        <label>Bank Name</label>
        <input type="text" />
      </div>

      <div className="form-row">
        <label>Account Number</label>
        <input type="text" />
        <label>Confirm Account Number</label>
        <input type="text" />
        <label>IFSC Code</label>
        <input type="text" />
      </div>

      <div className="form-row documents-label">
        <span>Documents</span>
      </div>

      <div className="form-row">
        <label>Aadhar Number</label>
        <input type="text" />
        <label>Aadhar Card (Front Side)</label>
        <input type="text" />
        <label>Aadhar Card (Back Side)</label>
        <input type="text" />
      </div>

      <div className="form-row-pan">
        <label>PAN Number</label>
        <input type="text" />
        <label>PAN Card</label>
        <input className="pan" type="text" />
        <label>Cancel Cheque</label>
        <input className="pan" type="text" />
      </div>
    </form>
  );
};

export default EmployeeStep3;
