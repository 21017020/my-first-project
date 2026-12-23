import {useEffect, useState} from 'react';

 export default function useKeyPress(targetKey) 
 {
  const [keyPressed, setKeyPressed] = useState(false);

  useEffect(() => {
    const down = (e) => { if (e.key === targetKey)
    setKeyPressed(true); };
    
    const up = (e) => { if (e.key === targetKey)
    setKeyPressed(false); };

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);

    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };

  },[targetKey]);

    return keyPressed;
 }

 