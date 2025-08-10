import React, { useState } from 'react';
const ToggleButton = ({ text }) => {
  const [isOn, setIsOn] = useState(false);

  const handleClick = () => {
    setIsOn(prev => !prev);
  };

  return (
    <button onClick={handleClick}>
      {isOn ? 'ON' : 'OFF'}
    </button>
  );

};

export default ToggleButton;