import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { RegisterProvider } from "./context/RegisterContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <RegisterProvider>
    <App />
  </RegisterProvider>
);
