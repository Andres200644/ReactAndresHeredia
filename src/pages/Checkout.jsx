import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {

  const {
    cart,
    total,
    clearCart
  } = useContext(CartContext);

  const [orderId, setOrderId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newOrderId =
      "GT-" +
      Math.floor(
        Math.random() * 900000 + 100000
      );

    setOrderId(newOrderId);

    clearCart();
  };

  // COMPRA REALIZADA
  if (orderId) {

    return (
      <main className="page-container">

        <section className="order-success">

          <div className="success-icon">
            ✓
          </div>

          <h1>
            ¡Compra realizada!
          </h1>

          <p>
            Gracias por comprar en
            GameTechStore.
          </p>

          <p>
            Tu número de orden es:
          </p>

          <strong className="order-number">
            {orderId}
          </strong>

          <Link
            to="/"
            className="btn-primary"
          >
            Volver al inicio
          </Link>

        </section>

      </main>
    );
  }

  // CARRITO VACÍO
  if (cart.length === 0) {

    return (
      <main className="page-container">

        <section className="empty-cart">

          <h1>
            No hay productos
          </h1>

          <p>
            Debes agregar productos al carrito
            antes de realizar una compra.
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

      <section className="page-header">

        <span className="page-tag">
          CHECKOUT
        </span>

        <h1>
          Finalizar compra
        </h1>

        <p>
          Completa tus datos para realizar
          tu pedido.
        </p>

      </section>

      <section className="checkout-layout">

        {/* FORMULARIO */}
        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >

          <h2>
            Información del cliente
          </h2>

          <div className="form-group">

            <label htmlFor="name">
              Nombre completo
            </label>

            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ej. Andrés Heredia"
              required
            />

          </div>

          <div className="form-group">

            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              required
            />

          </div>

          <div className="form-group">

            <label htmlFor="phone">
              Teléfono
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="55 1234 5678"
              required
            />

          </div>

          <button
            type="submit"
            className="btn-checkout"
          >
            Confirmar pedido
          </button>

        </form>

        {/* RESUMEN */}
        <aside className="checkout-summary">

          <h2>
            Resumen del pedido
          </h2>

          {cart.map((product) => (

            <div
              key={product.id}
              className="checkout-product"
            >

              <span>
                {product.name}
                {" "}x{product.quantity}
              </span>

              <strong>
                $
                {(
                  product.price *
                  product.quantity
                ).toLocaleString("es-MX")}
              </strong>

            </div>

          ))}

          <hr />

          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ${total.toLocaleString("es-MX")}
            </strong>

          </div>

        </aside>

      </section>

    </main>
  );
}

export default Checkout;