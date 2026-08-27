import { useParams } from "react-router-dom";
import ItemListContainer from "../components/ItemListContainer";

function Category() {

  const { categoryId } = useParams();

  const categoryNames = {
    componentes: "Componentes para PC",
    consolas: "Consolas",
    videojuegos: "Videojuegos"
  };

  const categoryName =
    categoryNames[categoryId] || "Categoría";

  return (
    <main className="page-container">

      <section className="page-header">

        <span className="page-tag">
          CATEGORÍA
        </span>

        <h1>
          {categoryName}
        </h1>

        <p>
          Explora nuestros productos de{" "}
          {categoryName.toLowerCase()}.
        </p>

      </section>

      <ItemListContainer
        category={categoryId}
      />

    </main>
  );
}

export default Category;