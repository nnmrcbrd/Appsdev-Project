function Button({ productName }) {
  const handleClick = () => {
    alert(`You clicked Buy Now for: ${productName}`);
    console.log(`Product purchased: ${productName}`);
  };

  return (
    <button onClick={handleClick} className="buy-button">
      Buy Now
    </button>
  );
}

export default Button;
