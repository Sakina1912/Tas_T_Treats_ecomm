import { motion, MotionConfig } from "motion/react";
import { useEffect } from "react";

const ProductModal = ({ product, onClose }) => {
  useEffect(() => {}, [product]);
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
              // ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close product details"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl text-brand-muted transition hover:bg-brand-surface hover:text-brand-rust"
            >
              ×
            </button>
          </header>
        </motion.div>
      </div>
    </MotionConfig>
  );
};

export default ProductModal;
