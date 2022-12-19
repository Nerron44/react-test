import React, { useState, useEffect, useRef } from 'react';

const State = ()  =>{
  const [value, setValue] = useState('');
  const prevValue = useRef('');

  useEffect(() => {
    prevValue.current = value; // Обновляем предыдущее значение
  }, [value]);

  return (
    <div>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <h2>Текущее значение: {value}</h2>
      <h2>Предыдущее значение: {prevValue.current}</h2>
    </div>
  );
}
export default State;