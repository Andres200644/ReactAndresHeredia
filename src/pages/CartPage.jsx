import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

function CartPage() {

  const {
    cart,
    removeItem,
    clearCart,
    totalQuantity,
    total
  } = useContext(CartContext);

  // CARRO VACÍO
  if (cart.length === 0) {

    return (
      <main className="page-container">

        <section className="empty-cart">

          <div className="empty-cart-icon">
            <FaShoppingCart />
          </div>

          <h1>
            Tu carrito está vacío
          </h1>

          <p>
            Todavía no has agregado productos
            a tu carrito.
          </p>

          <Link
            to="/catalogo"
            className="btn-primary"
          >
            Ir al catálogo
          </Link>

        </section>

      </main>
    );
  }

  return (
    <main className="page-container">

      {/* ENCABEZADO */}
      <section className="page-header">

        <span className="page-tag">
          GAMETECHSTORE
        </span>

        <h1>
          Carrito de compras
        </h1>

        <p>
          Tienes {totalQuantity} producto(s)
          en tu carrito.
        </p>

      </section>

      <section className="cart-layout">

        {/* PRODUCTOS */}
        <div className="cart-products">

          {cart.map((product) => (

            <article
              key={product.id}
              className="cart-item"
            >

              <div className="cart-item-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

              </div>

              <div className="cart-item-info">

                <span className="product-category">
                  {product.category}
                </span>

                <h3>
                  {product.name}
                </h3>

                <p>
                  Precio:
                  {" "}
                  ${product.price.toLocaleString("es-MX")}
                </p>

                <p>
                  Cantidad:
                  {" "}
                  {product.quantity}
                </p>

                <strong>
                  Subtotal:
                  {" "}
                  $
                  {(
                    product.price *
                    product.quantity
                  ).toLocaleString("es-MX")}
                </strong>

              </div>

              <button
                className="btn-remove"
                onClick={() =>
                  removeItem(product.id)
                }
                title="Eliminar producto"
              >
                <FaTrash />
              </button>

            </article>

          ))}

          <button
            className="btn-clear"
            onClick={clearCart}
          >
            Vaciar carrito
          </button>

        </div>

        {/* RESUMEN */}
        <aside className="cart-summary">

          <h2>
            Resumen del pedido
          </h2>

          <div className="summary-row">

            <span>
              Productos
            </span>

            <span>
              {totalQuantity}
            </span>

          </div>

          <div className="summary-row">

            <span>
              Subtotal
            </span>

            <span>
              ${total.toLocaleString("es-MX")}
            </span>

          </div>

          <div className="summary-row">

            <span>
              Envío
            </span>

            <span>
              Gratis
            </span>

          </div>

          <hr />

          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ${total.toLocaleString("es-MX")}
            </strong>

          </div>

          <Link
            to="/checkout"
            className="btn-checkout"
          >
            Finalizar compra
          </Link>

        </aside>

      </section>

    </main>
  );
}

export default CartPage;