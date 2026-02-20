
import { useState } from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Phone", price: "$200" },
    { id: 2, name: "Laptop", price: "$500" }
  ]);

  const removeProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div>
      <h1>Product Dashboard</h1>

      {products.map(product => (
        <div key={product.id}>
          <ProductCard product={product} />

          <button onClick={() => removeProduct(product.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;