import ProductCard from "./ProductCard";
import React from "react";

const ProductList = ({products}) => {
    //2. Condition: Display message when no products are in stock
    if (products.length === 0) {
        return <p>No products available at this time</p>;
    }
    return (
        <>
            {products.map(product => (
                <ProductCard 
                key={product.id} 
                product={product} 
                isOutOfStock={product.quantity === 0}
            />
            ))}
        </>
    );
};

export default ProductList;