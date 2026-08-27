import { useEffect, useState } from "react";
import ItemList from "./ItemList";

function ItemListContainer({ category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const productsMock = [
      {
        id: 1,
        name: "NVIDIA GeForce RTX 4060",
        category: "componentes",
        price: 6999,
        image: "/images/rtx4060.jpg",
        description: "Tarjeta gráfica para gaming en resolución Full HD."
      },
      {
        id: 2,
        name: "AMD Ryzen 7 7800X3D",
        category: "componentes",
        price: 8299,
        image: "/images/ryzen7800x3d.jpg",
        description: "Procesador de alto rendimiento para gaming."
      },
      {
        id: 3,
        name: "PlayStation 5 Slim",
        category: "consolas",
        price: 9999,
        image: "/images/ps5.jpg",
        description: "Consola PlayStation 5 Slim."
      },
      {
        id: 4,
        name: "Xbox Series X",
        category: "consolas",
        price: 10999,
        image: "/images/xboxseriesx.jpg",
        description: "Consola Xbox Series X."
      },
      {
        id: 5,
        name: "The Legend of Zelda",
        category: "videojuegos",
        price: 1299,
        image: "/images/zelda.jpg",
        description: "Videojuego de aventura para Nintendo Switch."
      },
      {
        id: 6,
        name: "EA Sports FC 26",
        category: "videojuegos",
        price: 1399,
        image: "/images/fc26.jpg",
        description: "Videojuego de fútbol."
      }
    ];

    setTimeout(() => {
      if (category) {
        setProducts(
          productsMock.filter(
            (product) => product.category === category
          )
        );
      } else {
        setProducts(productsMock);
      }

      setLoading(false);
    }, 500);

  }, [category]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  return (
    <section className="products-section">

      <div className="section-header">
        <h2>
          {category
            ? category.charAt(0).toUpperCase() + category.slice(1)
            : "Todos nuestros productos"}
        </h2>

        <p>
          Encuentra los mejores productos para tu setup gamer.
        </p>
      </div>

      <ItemList products={products} />

    </section>
  );
}

export default ItemListContainer;