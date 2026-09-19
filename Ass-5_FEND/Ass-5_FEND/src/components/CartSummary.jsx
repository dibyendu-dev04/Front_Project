import { useState } from "react";
import { useCart } from "../context/CartContext";

function CartSummary() {

  const { state, dispatch } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [message, setMessage] = useState("");

  const subtotal = state.cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const discount = state.coupon
    ? subtotal * (state.coupon.discount / 100)
    : 0;

  const afterDiscount = subtotal - discount;

  const gst = afterDiscount * 0.18;

  const grandTotal = afterDiscount + gst;

  const applyCoupon = () => {

    const code = couponCode.trim().toUpperCase();

    if (code === "SAVE10") {

      dispatch({
        type: "APPLY_COUPON",
        payload: {
          code: "SAVE10",
          discount: 10
        }
      });

      setMessage("10% coupon applied successfully!");

    } else if (code === "SAVE20") {

      dispatch({
        type: "APPLY_COUPON",
        payload: {
          code: "SAVE20",
          discount: 20
        }
      });

      setMessage("20% coupon applied successfully!");

    } else {

      setMessage(
        "Invalid coupon. Try SAVE10 or SAVE20."
      );

    }
  };

  const removeCoupon = () => {

    dispatch({
      type: "REMOVE_COUPON"
    });

    setCouponCode("");
    setMessage("Coupon removed.");

  };

  const clearCart = () => {

    dispatch({
      type: "CLEAR_CART"
    });

  };

  return (
    <div className="cart-summary">

      <h2>Order Summary</h2>

      <div className="coupon-box">

        <h3>Apply Coupon</h3>

        <div className="coupon-input">

          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={e =>
              setCouponCode(e.target.value)
            }
          />

          <button onClick={applyCoupon}>
            Apply
          </button>

        </div>

        <p className="coupon-help">
          Try: SAVE10 or SAVE20
        </p>

        {message && (
          <p className="coupon-message">
            {message}
          </p>
        )}

        {state.coupon && (
          <button
            className="remove-coupon"
            onClick={removeCoupon}
          >
            Remove Coupon
          </button>
        )}

      </div>

      <div className="summary-row">
        <span>Subtotal</span>
        <strong>
          ₹{subtotal.toLocaleString(undefined, {
            maximumFractionDigits: 2
          })}
        </strong>
      </div>

      <div className="summary-row discount">
        <span>
          Coupon Discount
          {state.coupon &&
            ` (${state.coupon.discount}%)`}
        </span>

        <strong>
          - ₹{discount.toLocaleString(undefined, {
            maximumFractionDigits: 2
          })}
        </strong>
      </div>

      <div className="summary-row">

        <span>GST (18%)</span>

        <strong>
          ₹{gst.toLocaleString(undefined, {
            maximumFractionDigits: 2
          })}
        </strong>

      </div>

      <hr />

      <div className="grand-total">

        <span>Grand Total</span>

        <strong>
          ₹{grandTotal.toLocaleString(undefined, {
            maximumFractionDigits: 2
          })}
        </strong>

      </div>

      <button
        className="clear-cart"
        onClick={clearCart}
      >
        Clear Cart
      </button>

      <button className="checkout-btn">
        Proceed to Checkout
      </button>

    </div>
  );
}

export default CartSummary;