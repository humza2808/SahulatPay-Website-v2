import React from "react";
import "../Styles/ProgressBar.css";

export default function ProgressBar({ value }) {
  return (
    <div className="progress-wrapper">
      <div className="progress-bar" style={{ width: `${value}%` }}></div>
    </div>
  );
}