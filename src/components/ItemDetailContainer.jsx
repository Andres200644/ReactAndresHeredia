import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const products = [
      {
        id: 1,
        name: "NVIDIA GeForce RTX 4060",
        category: "componentes",
        price: 6999,
        stock: 10,
        image: "/images/rtx4060.jpg",
        description:
          "Tarjeta gráfica NVIDIA GeForce RTX 4060 ideal para gaming."
      },
      {
        id: 2,
        name: "AMD Ryzen 7 7800X3D",
        category: "componentes",
        price: 8299,
        stock: 8,
        image: "/images/ryzen7800x3d.jpg",
        description:
          "Procesador AMD Ryzen 7 7800X3D de alto rendimiento."
      },
      {
        id: 3,
        name: "PlayStation 5 Slim",
        category: "consolas",
        price: 9999,
        stock: 5,
        image: "/images/ps5.jpg",
        description:
          "PlayStation 5 Slim con excelente rendimiento gráfico."
      },
      {
        id: 4,
        name: "Xbox Series X",
        category: "consolas",
        price: 10999,
        stock: 6,
        image: "/images/xboxseriesx.jpg",
        description:
          "Xbox Series X para disfrutar tus videojuegos favoritos."
      }
    ];

    setTimeout(() => {

      const foundProduct = products.find(
        (product) => product.id === Number(id)
      );

      setProduct(foundProduct);

      setLoading(false);

    }, 500);

  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando producto...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Producto no encontrado</h2>
        <p>El producto que buscas no existe.</p>
      </div>
    );
  }

  return <ItemDetail product={product} />;
}

export default ItemDetailContainer;