import React, { useState } from 'react';
import MemoizedGreeting from './reactmemo';

function Memo() {
    const [name, setName] = useState('Alice');

    return (
        <div>
            <MemoizedGreeting name={name} />
            <button onClick={() => setName(name === 'Alice' ? 'Bob' : 'Alice')}>
                Изменить имя
            </button>
        </div>
    );
}

export default Memo;