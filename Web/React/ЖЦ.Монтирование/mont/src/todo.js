import React, { useMemo, memo } from 'react';

const List = memo(({ items }) => {
    return <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>;
});

function TodoList({ todos, filter }) {
    const visibleTodos = useMemo(() => {
        return todos.filter(todo => todo.completed === filter);
    }, [todos, filter]);

    return <List items={visibleTodos} />;
}
export default TodoList;