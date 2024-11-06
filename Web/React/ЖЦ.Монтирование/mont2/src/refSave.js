import React, { useRef } from 'react';

const ClickCounter = () => {
  const count = useRef(0);

  const handleClick = () => {
    count.current += 1;
    alert(`Вы нажали ${count.current} раз!`);
  };

  return (
    <button onClick={handleClick}>Нажми меня!</button>
  );
}
export default ClickCounter;