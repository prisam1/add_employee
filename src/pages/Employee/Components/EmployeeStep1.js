import React, { useState } from "react";
import "../../styles/form.css";

function EmployeeStep1() {
  const [formData, setFormData] = useState({
    employeeId: "83686398",
    fullName: "",
    profileImage: "",
    gender: "",
    dob: "",
    age: "0",
    joiningDate: "",
    mobile: "",
    altMobile: "",
    email: "",
    department: "",
    designation: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "dob") {
      const birthDate = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setFormData({ ...formData, dob: value, age });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  return (
    <div className="form">
      <div className="form-row-emp-container">
        <div className="employeeID">
          <label>Employee ID : {formData.employeeId} </label>
        </div>

        <div className="form-row-emp-container2">
          <div className="form-row-emp">
            <label>Full Name</label>
            <input
              className="full-name"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-row-emp2">
            <label>Profile Image</label>
            <input
              type="text"
              value={formData.profileImage}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="form-row">
        <div className="radio-group">
          <label>Gender</label>
          <label className="radio-container-gender">
            <input
              className="radio-button"
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
            />
            Male
          </label>
          <label className="radio-container-gender">
            <input
              className="radio-button"
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
            />
            Female
          </label>

          <label className="radio-container-gender">
            <input
              className="radio-button"
              type="radio"
              name="gender"
              value="Other"
              onChange={handleChange}
            />
            Other
          </label>
        </div>

        <div className="form-row-age-container">
          <label>Date of Birth </label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
          />
          <div className="age">
            <label>Age ( Automatic Calculation )</label>
            <label>{formData.age} year</label>
            <label>Date of Joining</label>
          </div>
          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <label>Mobile Number</label>
        <input type="text" value={formData.mobile} onChange={handleChange} />
        <label>Alt. Mobile Number</label>
        <input type="text" value={formData.altMobile} onChange={handleChange} />
        <label>Email ID</label>
        <input type="email" value={formData.email} onChange={handleChange} />
      </div>

      <div className="form-row2">
        <div className="age">
          <label>Department</label>
          <input
            type="text"
            value={formData.department}
            onChange={handleChange}
          />
        </div>

        <label>Designation</label>
        <input
          type="text"
          value={formData.designation}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

export default EmployeeStep1;
