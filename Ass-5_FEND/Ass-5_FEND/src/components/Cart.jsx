import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function Cart() {

  const { state } = useCart();

  return (
    <section className="cart-section">

      <h2>Shopping Cart</h2>

      {state.cart.length === 0 ? (

        <div className="empty-cart">
          <h3>Your cart is empty 🛒</h3>
          <p>Add some products to your cart.</p>
        </div>

      ) : (

        <>

          <div className="cart-items">

            {state.cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

          </div>

          <CartSummary />

        </>

      )}

    </section>
  );
}

export default Cart;