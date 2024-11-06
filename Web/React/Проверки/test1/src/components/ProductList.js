import React, { useEffect, useState } from 'react';
import ProductItem from './ProductItem';

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(response => response.json())
            .then(data => {
                console.log(data.products); // Отладочное сообщение
                setProducts(data.products);
            })
            .catch(error => console.error('Error fetching data:', error));
    }, []);

    const handleRemove = (id) => {
        setProducts(products.filter(product => product.id !== id));
    };

    return (
        <div id="product-list">
            {products.map(product => (
                <ProductItem key={product.id} product={product} onRemove={() => handleRemove(product.id)} />
            ))}
        </div>
    );
};

export default ProductList;
