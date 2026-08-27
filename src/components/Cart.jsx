import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaTrash, FaArrowLeft } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import CartItem from "./CartItem";

function Cart() {
  const {
    cart,
    clearCart,
    totalQuantity,
    totalPrice
  } = useContext(CartContext);

  const quantity = totalQuantity();
  const total = totalPrice();

  // Carrito vacío
  if (cart.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-empty-page">

          <FaShoppingCart className="empty-cart-icon" />

          <h1>Tu carrito está vacío</h1>

          <p>
            No tienes productos agregados al carrito.
          </p>

          <Link to="/" className="continue-shopping">
            <FaArrowLeft />
            Seguir comprando
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">

      <div className="cart-container">

        {/* Título */}
        <div className="cart-header">
          <div>
            <h1>Carrito de compras</h1>

            <p>
              Tienes {quantity}{" "}
              {quantity === 1 ? "producto" : "productos"} en tu carrito.
            </p>
          </div>

          <button
            className="clear-cart-button"
            onClick={clearCart}
          >
            <FaTrash />
            Vaciar carrito
          </button>
        </div>

        {/* Productos */}
        <div className="cart-content">

          <div className="cart-items">

            {cart.map((product) => (
              <CartItem
                key={product.id}
                product={product}
              />
            ))}

          </div>

          {/* Resumen */}
          <aside className="cart-summary">

            <h2>Resumen de compra</h2>

            <div className="summary-row">
              <span>Productos</span>

              <span>
                {quantity}
              </span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>

              <span>
                ${total.toLocaleString("es-MX")}
              </span>
            </div>

            <div className="summary-row">
              <span>Envío</span>

              <span className="free-shipping">
                Gratis
              </span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>

              <strong>
                ${total.toLocaleString("es-MX")}
              </strong>
            </div>

            <Link
              to="/checkout"
              className="checkout-button"
            >
              Finalizar compra
            </Link>

            <Link
              to="/"
              className="continue-button"
            >
              <FaArrowLeft />
              Seguir comprando
            </Link>

          </aside>

        </div>

      </div>

    </section>
  );
}

export default Cart;