import React from 'react';

const Greeting = ({ name }) => {
    console.log('Rendering Greeting');
    return <h1>Hello, {name}!</h1>;
};

const MemoizedGreeting = React.memo(Greeting);

export default MemoizedGreeting;