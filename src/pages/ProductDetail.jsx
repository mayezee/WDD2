import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById } from "../services/products";
import { useCart } from "../contexts/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    let canceled = false;
    fetchProductById(id)
      .then((item) => {
        if (!canceled) setProduct(item);
      })
      .catch((e) => {
        if (!canceled) setError(e.message);
      })
      .finally(() => {
        if (!canceled) setLoading(false);
      });

    return () => {
      canceled = true;
    };
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading product...</p>;
  if (error)
    return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;
  if (!product) return null;

  return (
    <section className="product-detail-page">
      <div className="product-detail-card">
        <img src={product.image} alt={product.name} />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>
            <strong>Price: ₱{product.price.toFixed(2)}</strong>
          </p>
          <p>Stock: {product.countInStock}</p>
          <div className="product-actions">
            <button
              className="btn btn-primary"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
            <Link className="btn btn-secondary" to="/cart">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
