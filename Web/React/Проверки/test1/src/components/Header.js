import React from 'react';

const Header = ({ onScrollToFooter }) => {
    return (
        <header>
            <h1>Product List</h1>
            <button onClick={onScrollToFooter}>Scroll to Footer</button>
        </header>
    );
};

export default Header;
