import ProductCard from "./components/ProductCard";
import "./styles/style.css";

function App() {
  const products = [
    {
      id: 1,
      image: "runningshoes.avif",
      name: "Running Shoe",
      price: 1200,
      description: "Lightweight and breathable shoes designed for comfort during daily runs or casual walks."
    },
    {
      id: 2,
      image:"smartwatch.jpg",
      name: "Smart Watch",
      price: 2500,
      description: "A stylish smartwatch with fitness tracking, heart rate monitoring, and instant notifications."
    },
    {
      id: 3,
      image: "backpack.jpeg",
      name: "Travel Backpack",
      price: 1800,
      description: "Durable backpack with multiple compartments, perfect for travel, or outdoor adventures."
    },
    {
      id: 4,
      image: "headphone.jpg",
      name: "Wireless Headphone",
      price: 1500,
      description: "Noise-cancelling headphone that deliver clear, powerful sound for music and calls."
    },
    {
      id: 5,
      image: "laptop.jpg",
      name: "Gaming Laptop",
      price: 45000,
      description: "High-performance laptop with a fast processor and dedicated graphics card for smooth gaming."
    },
    {
      id: 6,
      image: "smartphone.jpg",
      name: "Smartphone",
      price: 32000,
      description: "Latest smartphone with a powerful camera, long-lasting battery, and flexible display."
    }
  ];

  return (
    <div className="app-container">
      <h1 className="app-title">Mini E-Commerce Store</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
