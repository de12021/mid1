import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-card__image"
      />

      <div className="product-card__content">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__brand">{product.brand}</p>
        <p className="product-card__category">{product.category}</p>
        <p className="product-card__price">${product.price}</p>
        <p className="product-card__rating">{product.rating}</p>
      </div>
    </Link>
  );
}

export default ProductCard;
