import { useCart } from "../context/CartContext";

function Header() {
  const { state } = useCart();

  const totalItems = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="header">
      <div className="logo">
        🛒 ShopEasy
      </div>

      <div className="cart-count">
        Cart: {totalItems} item(s)
      </div>
    </header>
  );
}

export default Header;