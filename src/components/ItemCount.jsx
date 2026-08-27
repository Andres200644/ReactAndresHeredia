import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function ItemCount({ product, stock }) {

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addItem } = useContext(CartContext);

  const increment = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
  };

  if (added) {
    return (
      <div className="added-message">
        <p>✓ Producto agregado al carrito</p>
      </div>
    );
  }

  return (
    <div className="item-count">

      <div className="quantity-selector">

        <button onClick={decrement}>
          −
        </button>

        <span>{quantity}</span>

        <button onClick={increment}>
          +
        </button>

      </div>

      <button
        className="btn-add-cart"
        onClick={handleAdd}
      >
        Agregar al carrito
      </button>

    </div>
  );
}

export default ItemCount;