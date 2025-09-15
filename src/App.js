import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { BottomSheetProvider } from "./context/BottomSheetContext";
import "./App.css";

function App() {
  return (
    <BottomSheetProvider>
      <AppRoutes />
    </BottomSheetProvider>
  );
}

export default App;
