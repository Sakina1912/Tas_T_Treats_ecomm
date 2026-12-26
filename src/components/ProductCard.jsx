import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import Toast from "./Toast.jsx";
import { Link, useSearchParams } from "react-router-dom";
import ProductOptions from "./ProductOptions.jsx";

const ProductCard = ({ product }) => {
  const [showToast, setShowToast] = useState(false);
  const [searchParams] = useSearchParams();

  const next = new URLSearchParams(searchParams);
  next.set("product", product.id);

  const showAddedToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`?${next.toString()}`} className="block">
        <figure className="m-0">
          <img
            className="aspect-square w-full object-cover"
            src={product.img}
            alt={product.name}
          />

          <figcaption className="p-5 pb-0">
            <h2 className="text-xl font-bold text-brand-green">
              {product.name}
            </h2>
          </figcaption>
        </figure>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-sm leading-6 text-brand-muted">
          {product.description}
        </p>
        <ProductOptions product={product} onAdded={showAddedToast} />
      </div>
      {showToast && (
        <Toast
          message={`${product.name} added to your cart!`}
          onClose={() => setShowToast(false)}
        />
      )}
    </article>
  );
};

export default ProductCard;
