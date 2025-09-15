import React from "react";
import { IMAGES } from "../../../constants/index.js";
import "../../styles/EmployeeStep6.css";

const EmployeeStep6 = () => {
  return (
    <div className="employee-personal-container">
      <div className="form-row-languages">
        <span className="label">Language</span>
        <input type="text" className="text-input" />
        <span className="label">Blood Group</span>
        <input type="text" className="text-input" />
        <span className="label">Hobbies/Interest</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row-language">
        <button className="language-set">
          <p className="language-delete-text">Hindi</p>
          <img
            src={IMAGES.mage_tag_cross}
            alt="mage_tag_cross"
            className="img_mage_tag_cross"
          />
        </button>
        <button className="language-set">
          <p className="language-delete-text">English</p>
          <img
            src={IMAGES.mage_tag_cross}
            alt="mage_tag_cross"
            className="img_mage_tag_cross"
          />
        </button>
      </div>
      <div className="form-row">
        <span className="label">LinkedIn</span>
        <input type="text" className="text-input" />
        <span className="label">Facebook</span>
        <input type="text" className="text-input" />
        <span className="label">Instagram</span>
        <input type="text" className="text-input" />
      </div>
      <div className="form-row">
        <span className="label">Short Bio / About Me</span>
        <input type="text" className="text-input" />
      </div>
      <div className="status-row">
        <span className="label">Status</span>
        <label className="radio-container">
          <input className="radio-button" type="radio" name="status" /> Married
        </label>
        <label className="radio-container">
          <input className="radio-button" type="radio" name="status" />
          Unmarried
        </label>
      </div>
    </div>
  );
};

export default EmployeeStep6;
