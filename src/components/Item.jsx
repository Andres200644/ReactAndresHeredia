import { Link } from "react-router-dom";

function Item({ product }) {
  return (
    <article className="product-card">

      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-footer">

          <span className="product-price">
            ${product.price.toLocaleString("es-MX")}
          </span>

          <Link
            to={`/producto/${product.id}`}
            className="btn-primary"
          >
            Ver producto
          </Link>

        </div>

      </div>

    </article>
  );
}

export default Item;