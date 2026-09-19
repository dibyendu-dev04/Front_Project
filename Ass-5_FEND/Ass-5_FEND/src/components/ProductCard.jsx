import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const { dispatch } = useCart();

  const addToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product
    });
  };

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">

        <h3>{product.name}</h3>

        <p className="category">
          {product.category}
        </p>

        <h2>₹{product.price.toLocaleString()}</h2>

        <button onClick={addToCart}>
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;