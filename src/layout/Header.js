import { IMAGES } from "../constants/index.js";
import { useBottomSheet } from "../context/BottomSheetContext.js";
import "./Header.css";

export const Header = () => {
  const { openSheet } = useBottomSheet();

  return (
    <div className="top-header">
      <div className="header-left">
        <img className="logo" src={IMAGES.optimizaum} alt="optimizaum" />
        <h2>Optimizaum</h2>
      </div>
      <div className="time-display">
        <p className="time">5 : 10</p>
        <h3 className="timeline">AM</h3>
      </div>
      <div className="header-right">
        <button className="add-employee-btn" onClick={openSheet}>
          <img className="add_team_icon" src={IMAGES.add_team} alt="add_team" />
          Add Employee
        </button>
      </div>
    </div>
  );
};
