import React, {useState, useEffect} from 'react';

const Typewriter = ({ text }) => {

  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if(currentIndex < text.length){
      const timeout = setTimeout(() => {
      setDisplayText(prev => prev + text[currentIndex]);
      setCurrentIndex(prev => prev + 1);
    }, 500);
    return () => clearTimeout(timeout);
    }

  }, [currentIndex, text]);

  const isTyping = currentIndex < text.length;

  return (
    <div style={{ fontFamily: 'monospace', fontSize: '1.5rem' }}>
      {displayText}
      <span className="cursor">{isTyping ? '|' : ''}</span>
    </div>
  );


}

export default Typewriter;