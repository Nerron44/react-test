import React, {useState} from 'react'

function ParentComponent() {
    const [count, setCount] = useState(0);
    function handleClick() {
        setCount(count + 1);
    }
    return(
        <div>
            <h1> Количество: {count}</h1>
               <ChildComponent onClick={handleClick} />
        </div>

    )
}
function ChildComponent({onClick}) {
    return  <button onClick={onClick}>Click me Anjelika</button>
}

export default ParentComponent;