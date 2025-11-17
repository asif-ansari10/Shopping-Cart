import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=30")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  return (
    <div className="home-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
