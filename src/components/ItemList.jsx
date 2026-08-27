import Item from "./Item";

function ItemList({ products }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <h3>No hay productos disponibles</h3>
        <p>Intenta seleccionar otra categoría.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <Item
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

export default ItemList;