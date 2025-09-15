import React, { createContext, useContext, useState } from "react";

const BottomSheetContext = createContext();

export function BottomSheetProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openSheet = () => setIsOpen(true);
  const closeSheet = () => setIsOpen(false);

  return (
    <BottomSheetContext.Provider value={{ isOpen, openSheet, closeSheet }}>
      {children}
    </BottomSheetContext.Provider>
  );
}

export function useBottomSheet() {
  return useContext(BottomSheetContext);
}
