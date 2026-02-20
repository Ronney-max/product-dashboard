import { useState } from "react";
import ProductList from "./components/ProductList";

function App () {
    const [showInStockOnly, setShowInStockOnly] = useState(false);
    const products = [
        {id: 1, name: "Laptop", price: 1200, inStock: true },
        {id: 1, name: "Phone", price: 800, inStock: false },
        {id: 1, name: "Headphones", price: 150, inStock: true },
        {id: 1, name: "Monitor", price: 300, inStock: false }
    ];
    
    const filteredProducts = showInStockOnly
    ? products.filter((p) => p.inStock)
    : products;
    
    return (
        <div>
            <h1>Product Dashboard</h1>
            <ProductList products = {products} />
        </div>
    );
}

export default App;