import React from "react";
import { Toaster } from "react-hot-toast";

export default function Toasts() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: { borderRadius: 12, padding: "10px 14px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" },
      }}
    />
  );
}
