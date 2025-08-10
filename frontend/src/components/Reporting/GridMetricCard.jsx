import React from "react";
import { Tooltip } from "@mui/material";
import { FaArrowUp, FaArrowDown, FaMinus } from "react-icons/fa";
import "./GridMetricCard.css";

const GridMetricCard = ({ name, description, category, currentValue, previousValue }) => {
  const trend =
    currentValue > previousValue
      ? "up"
      : currentValue < previousValue
      ? "down"
      : "neutral";
  const diff = currentValue - previousValue;
  const diffPercent = previousValue ? ((diff / previousValue) * 100).toFixed(1) : "N/A";

  let changeIcon = <FaMinus color="yellow" />;
  let changeColor = "text-yellow-500";

  if (diff > 0) {
    changeIcon = <FaArrowUp color="green" />;
    changeColor = "text-green-600";
  } else if (diff < 0) {
    changeIcon = <FaArrowDown color="red" />;
    changeColor = "text-red-600";
  }

  return (
    <div className="metric-card">
      <div className="metric-header">
        <h3>{name}</h3>
        <span className="tooltip" title={description}>?</span>
      </div>

      <div className={`metric-trend ${trend}`}>{currentValue}</div>

      <div className={`flex items-center gap-1 ${changeColor}`}>
        {changeIcon}
        <span>{diffPercent}% ({diff})</span>
      </div>

      <div className="metric-category">{category}</div>
    </div>
  );
};

export default GridMetricCard;
