import { useEffect, useState } from "react";
import ProductList from "../../components/ProductList/ProductList";
import "./ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = search
          ? `https://dummyjson.com/products/search?q=${search}`
          : "https://dummyjson.com/products";

        const response = await fetch(url);
        const data = await response.json();

        setProducts(data.products);
      } catch (err) {
        setError("Ошибка загрузки данных");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  return (
    <div className="products-page">
      <h1 className="products-page__title">Каталог товаров</h1>

      <input
        type="text"
        placeholder="Поиск товаров..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="products-page__input"
      />

      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}
      {!loading && products.length === 0 && <p>Товары не найдены</p>}

      <ProductList products={products} />
    </div>
  );
}

export default ProductsPage;
