import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartWidget() {
  const { totalQuantity } = useContext(CartContext);

  return (
    <Link to="/cart" className="cart-widget">
      <FaShoppingCart />

      {totalQuantity > 0 && (
        <span className="cart-badge">
          {totalQuantity}
        </span>
      )}
    </Link>
  );
}

export default CartWidget;