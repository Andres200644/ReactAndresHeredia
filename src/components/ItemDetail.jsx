import ItemCount from "./ItemCount";

function ItemDetail({ product }) {
  return (
    <section className="product-detail">

      <div className="detail-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="detail-info">

        <span className="product-category">
          {product.category}
        </span>

        <h1>{product.name}</h1>

        <p className="detail-description">
          {product.description}
        </p>

        <div className="detail-price">
          ${product.price.toLocaleString("es-MX")}
        </div>

        <p className="stock">
          Stock disponible: {product.stock}
        </p>

        <ItemCount
          product={product}
          stock={product.stock}
        />

      </div>

    </section>
  );
}

export default ItemDetail;