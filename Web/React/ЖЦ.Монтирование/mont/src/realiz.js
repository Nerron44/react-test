import React, { useState } from 'react';
import TodoList from './todo';

function List() {
    const [filter, setFilter] = useState(true); // true для завершенных задач
    const todos = [
        { id: 1, name: 'Задача 1', completed: true },
        { id: 2, name: 'Задача 2', completed: false },
        { id: 3, name: 'Задача 3', completed: true },
    ];

    return (
        <div>
            <button onClick={() => setFilter(!filter)}>
                Показать {filter ? 'незавершенные' : 'завершенные'} задачи
            </button>
            <TodoList todos={todos} filter={filter} />
        </div>
    );
}

export default List;