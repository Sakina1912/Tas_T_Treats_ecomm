import React from "react";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const ProductOptions = ({
  product,
  onAdded,
  //   selectedVariant,
  //   setSelectedVariant,
  //   handleAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const { addToCart } = useContext(CartContext);
  //   console.log(product, "this is the product");
  const handleAddToCart = () => {
    addToCart(product, selectedVariant);
    onAdded?.();
  };
  return (
    <>
      <div className="mt-auto" role="group" aria-label="Choose product size">
        <p className="mb-2 text-sm font-semibold text-brand-green">
          Choose Quantity:
        </p>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((variant) => {
            const isSelected = selectedVariant.size === variant.size;

            return (
              <button
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  isSelected
                    ? "border-brand-rust bg-brand-rust text-brand-white"
                    : "border-brand-border bg-brand-cream text-brand-green hover:border-brand-rust"
                }`}
                key={variant.size}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                aria-pressed={isSelected}
              >
                {variant.size}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-brand-border pt-4">
        <p className="text-xl font-bold text-brand-rust">
          ₹{selectedVariant.price}
        </p>
        <button
          className="rounded-lg bg-brand-green px-4 py-2 font-semibold text-brand-white transition hover:bg-brand-green-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold disabled:cursor-not-allowed
    disabled:bg-brand-muted
    disabled:opacity-70"
          type="button"
          disabled={!product.inStock}
          onClick={handleAddToCart}
        >
          {product.inStock ? "Add to cart" : "Out of stock"}
        </button>
      </div>
    </>
  );
};

export default ProductOptions;
