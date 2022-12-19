import { useState, useEffect, useRef } from 'react';

const TrackPreviousValue =() => {
  const [value, setValue] = useState('');
  const prevValue = useRef('');

  useEffect(() => {
    prevValue.current = value; // Сохраняем предыдущее значение
  }, [value]);

  return (
    <div>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <h2>Текущее значение: {value}</h2>
      <h2>Предыдущее значение: {prevValue.current}</h2>
    </div>
  );
}
export default  TrackPreviousValue