import { useContext } from "react";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

function CartItem({ product }) {
  const {
    removeItem,
    addItem
  } = useContext(CartContext);

  // Precio total de este producto
  const subtotal = product.price * product.quantity;

  return (
    <article className="cart-item">

      {/* Imagen */}
      <div className="cart-item-image-container">

        <img
          src={product.image}
          alt={product.name}
          className="cart-item-image"
        />

      </div>

      {/* Información */}
      <div className="cart-item-info">

        <h3>
          {product.name}
        </h3>

        {product.category && (
          <span className="cart-item-category">
            {product.category}
          </span>
        )}

        <p className="cart-item-price">
          ${product.price.toLocaleString("es-MX")} c/u
        </p>

      </div>

      {/* Cantidad */}
      <div className="cart-item-quantity">

        <span>
          Cantidad
        </span>

        <div className="quantity-controls">

          <button
            type="button"
            onClick={() =>
              product.quantity > 1 &&
              addItem({
                ...product,
                quantity: -1
              })
            }
            disabled={product.quantity <= 1}
            aria-label="Disminuir cantidad"
          >
            <FaMinus />
          </button>

          <strong>
            {product.quantity}
          </strong>

          <button
            type="button"
            onClick={() =>
              addItem({
                ...product,
                quantity: 1
              })
            }
            aria-label="Aumentar cantidad"
          >
            <FaPlus />
          </button>

        </div>

      </div>

      {/* Subtotal */}
      <div className="cart-item-subtotal">

        <span>
          Subtotal
        </span>

        <strong>
          ${subtotal.toLocaleString("es-MX")}
        </strong>

      </div>

      {/* Eliminar */}
      <button
        type="button"
        className="remove-item-button"
        onClick={() => removeItem(product.id)}
        title="Eliminar producto"
        aria-label={`Eliminar ${product.name}`}
      >
        <FaTrash />
      </button>

    </article>
  );
}

export default CartItem;