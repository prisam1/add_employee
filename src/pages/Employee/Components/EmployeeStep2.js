import { IMAGES } from "../../../constants";
import "../../styles/form.css";

function EmployeeStep2() {
  return (
    <form className="employee-form">
      <div className="row">
        <div className="input-group">
          <label>Father’s Name</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>Mother’s Name</label>
          <input type="text" />
        </div>
      </div>

      <div className="row">
        <div className="input-group">
          <label>Father’s Contact Number</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>Emergency Contact Number</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>Contact Person Name</label>
          <input type="text" />
        </div>
      </div>

      <div className="address_container">
        <h4 className="section-title">Permanent Address</h4>
        <img
          className="right_arrow_icon"
          src={IMAGES.right_arrow}
          alt="right_arrow"
        />
      </div>
      <div className="input-group-add">
        <label>Address Line 1</label>
        <input type="text" />
      </div>
      <div className="row">
        <div className="input-group">
          <label>State</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>District</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>Pin Code</label>
          <input type="text" />
        </div>
      </div>

      <div>
        <div className="address_container">
          <h4 className="section-title">Current Address</h4>
          <img
            className="right_arrow_icon"
            src={IMAGES.right_arrow}
            alt="right_arrow"
          />
        </div>
        <label className="checkbox-container">
          Current Address is Same as Permanent Address
          <input type="checkbox" id="sameAddress" />
        </label>
      </div>

      <div className="input-group">
        <label>Address Line 1</label>
        <input type="text" />
      </div>
      <div className="row">
        <div className="input-group">
          <label>State</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>District</label>
          <input type="text" />
        </div>
        <div className="input-group">
          <label>Pin Code</label>
          <input type="text" />
        </div>
      </div>
    </form>
  );
}

export default EmployeeStep2;
