import React from "react";

const PeriodSelector = ({ value, onChange }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="Year">Year</option>
    <option value="Month">Month</option>
    <option value="Week">Week</option>
    <option value="Day">Day</option>
  </select>
);

export default PeriodSelector;
