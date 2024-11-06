import React from 'react';
import Stars from './Stars';

const ProductItem = ({ product, onRemove }) => {
    return (
        <div className="product-item" onDoubleClick={onRemove}>
            <img src={product.thumbnail} alt={product.title} />
            <h2>{product.title}</h2>
            <p>Price: ${product.price}</p>
            <Stars rating={product.rating} />
        </div>
    );
};

export default ProductItem;
