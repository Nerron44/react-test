import React, { useRef } from 'react';

const MyComponent = () =>{
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
    console.log(inputRef)// Устанавливаем фокус на input
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Сфокусироваться</button>
    </div>
  );
}
export default  MyComponent;