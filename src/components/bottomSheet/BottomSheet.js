import React from "react";
import { useBottomSheet } from "../../context/BottomSheetContext";
import "./BottomSheet.css";

function BottomSheet({ children }) {
  const { isOpen, closeSheet } = useBottomSheet();
  if (!isOpen) return null;
  return (
    <div className="bottom-sheet-overlay">
      <div className="bottom-sheet">
        <button className="close-btn" onClick={closeSheet}>
          ✖
        </button>
        <div className="bottom-sheet-content">{children}</div>
      </div>
    </div>
  );
}

export default BottomSheet;
