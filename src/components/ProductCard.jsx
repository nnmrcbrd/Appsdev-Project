import Button from "./Button";

function ProductCard({ image, name, price, description }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">₱{price}</p>
      <Button productName={name}/>
    </div>
  );
}

export default ProductCard;
