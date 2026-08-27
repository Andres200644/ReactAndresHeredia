import ItemListContainer from "../components/ItemListContainer";

function Catalog() {
  return (
    <main className="page-container">

      <section className="page-header">

        <span className="page-tag">
          GAMETECHSTORE
        </span>

        <h1>
          Catálogo
        </h1>

        <p>
          Explora todos nuestros productos
          disponibles.
        </p>

      </section>

      <ItemListContainer />

    </main>
  );
}

export default Catalog;