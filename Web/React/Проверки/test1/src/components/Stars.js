import React from 'react';

const Stars = ({ rating }) => {
    const stars = [];
    const roundedRating = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
        stars.push(<span key={i} className={`fa fa-star ${i <= roundedRating ? 'active' : ''}`}></span>);
    }
    return <div className="stars">{stars}</div>;
};

export default Stars;
