import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );
        const data = await response.json();

        setProduct(data);
      } catch (err) {
        setError("Ошибка загрузки товара");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return null;

  return (
    <div className="product-details">
      <Link to="/" className="product-details__back">
         Назад
      </Link>

      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-details__image"
      />

      <h2>{product.title}</h2>
      <p>{product.description}</p>

      <p><strong>price:</strong> ${product.price}</p>
      <p><strong>discountPercentage:</strong> {product.discountPercentage}%</p>
      <p><strong>rating:</strong> {product.rating}</p>
      <p><strong>stock:</strong> {product.stock}</p>
      <p><strong>brand:</strong> {product.brand}</p>
      <p><strong>category:</strong> {product.category}</p>
      <p><strong>weight:</strong> {product.weight}</p>
      <p><strong>availabilityStatus:</strong> {product.availabilityStatus}</p>
    </div>
  );
}

export default ProductDetailsPage;
