import React from "react";

const CategorySelector = ({ value, onChange }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="Volumetrics">Volumetrics</option>
    <option value="TAT">TAT</option>
    <option value="Financial">Financial</option>
    <option value="Platform">Platform</option>
  </select>
);

export default CategorySelector;
