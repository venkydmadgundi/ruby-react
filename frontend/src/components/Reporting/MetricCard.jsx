import React from "react";

const getTrendIcon = (trend) => {
  switch (trend) {
    case "up":
      return "⬆️";
    case "down":
      return "⬇️";
    case "neutral":
    default:
      return "➖";
  }
};

const MetricCard = ({ metric }) => {
  const trend =
    metric.current_value > metric.previous_value
      ? "up"
      : metric.current_value < metric.previous_value
      ? "down"
      : "neutral";

  return (
    <div className="p-4 border rounded shadow">
      <h3 className="text-lg font-bold">{metric.name}</h3>
      <p className="text-sm">{metric.description}</p>
      <p>
        Current: {metric.current_value} | Previous: {metric.previous_value}
      </p>
      <p>Trend: {getTrendIcon(trend)}</p>
    </div>
  );
};

export default MetricCard;
