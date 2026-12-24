import { motion, MotionConfig } from "motion/react";
import { useState } from "react";
// import useEscapeKey from "../hooks/useEscapeKey";
import useModal from "../hooks/useModal";
import ProductOptions from "./ProductOptions";
// import { CartContext } from "../context/CartContext";
import Toast from "./Toast";

const ProductModal = ({ product, onClose }) => {
  //   const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  //   const { addToCart } = useContext(CartContext);
  const closeButtonRef = useModal(onClose); //custom hook to handle escape key, lock scroll and focus on open
  // const closeButtonRef = useModal(); //custom hook to handle escape key, lock scroll and focus on open

  const [showToast, setShowToast] = useState(false);

  const showAddedToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    // reducedMotion="user": people who turn off animations in their device settings get a simple fade
    <MotionConfig reducedMotion="user">
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        {/* Back layer: covers the page, closes the modal when clicked */}
        <motion.div
          className="absolute inset-0 bg-brand-green-deep/60 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        />

        {/* Front layer: the modal itself */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-brand-border bg-brand-cream shadow-2xl"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-brand-border bg-brand-cream px-6 py-4 sm:px-8">
            <h2
              id="product-modal-title"
              className="text-xl font-bold leading-snug text-brand-green sm:text-3xl"
            >
              {product.name}
            </h2>
            <button
              type="button"
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close product details"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl text-brand-muted transition hover:bg-brand-surface hover:text-brand-rust"
            >
              ×
            </button>
          </header>
          <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
            <img
              className="aspect-square w-full rounded-2xl object-cover"
              src={product.img}
              alt={product.name}
            />
            <div className="flex flex-col gap-4">
              <p className="leading-7 text-brand-muted">
                {product.description}
              </p>
              <ProductOptions
                product={product}
                // selectedVariant={selectedVariant}
                // setSelectedVariant={setSelectedVariant}
                // addToCart={addToCart}
                onAdded={showAddedToast}
              />
              {/* <div
                className="mt-auto"
                role="group"
                aria-label="Choose product size"
              >
                <p className="mb-2 text-sm font-semibold text-brand-green">
                  Choose Quantity:
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    // const isSelected = selectedVariant.size === variant.size;

                    return (
                      <button
                        // className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                        //   isSelected
                        //     ? "border-brand-rust bg-brand-rust text-brand-white"
                        //     : "border-brand-border bg-brand-cream text-brand-green hover:border-brand-rust"
                        // }`}
                        key={variant.size}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        // aria-pressed={isSelected}
                      >
                        {variant.size}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between border-t border-brand-border pt-4">
                  <p className="text-xl font-bold text-brand-rust">
                    {/* ₹{selectedVariant.price} */}
              {/* </p> */}
              {/* <button
                    className="rounded-lg bg-brand-green px-4 py-2 font-semibold text-brand-white transition hover:bg-brand-green-mid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold disabled:cursor-not-allowed
    disabled:bg-brand-muted
    disabled:opacity-70"
                    type="button"
                    disabled={!product.inStock}
                    //   onClick={handleAddToCart}
                  >
                    {product.inStock ? "Add to cart" : "Out of stock"}
                  </button>
                </div>
              </div> */}
            </div>
            {/* /* //product buttons */}
            <div className="flex flex-1 flex-col gap-4 p-5">
              {/* <div
                className="mt-auto"
                role="group"
                aria-label="Choose product size"
              >
                <p className="mb-2 text-sm font-semibold text-brand-green">
                  Choose Quantity:
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    // const isSelected = selectedVariant.size === variant.size;

                    return (
                      <button
                        // className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                        //   isSelected
                        //     ? "border-brand-rust bg-brand-rust text-brand-white"
                        //     : "border-brand-border bg-brand-cream text-brand-green hover:border-brand-rust"
                        // }`}
                        key={variant.size}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        // aria-pressed={isSelected}
                      >
                        {variant.size}
                      </button>
                    );
                  })}
                </div>
              </div> */}

              {/* <div className="flex items-center justify-between border-t border-brand-border pt-4">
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
              </div> */}
            </div>
          </div>
        </motion.div>
        {showToast && (
          <Toast
            message={`${product.name} added to your cart!`}
            onClose={() => setShowToast(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
};

export default ProductModal;
