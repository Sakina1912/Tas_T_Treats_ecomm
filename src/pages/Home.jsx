import HeroSection from "../components/HeroSection.jsx";
import ProductModal from "../components/ProductModal.jsx";
// import heroSlidesData from "../data/HeroData.js";
import products from "../data/Products";
import ProductCard from "../components/ProductCard.jsx";
import { AnimatePresence } from "motion/react";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = Number(searchParams.get("product"));
  const selectedProduct = products.find((product) => product.id === productId);

  const closeModal = () => setSearchParams({}, { replace: true });
  return (
    <div>
      <div>
        <HeroSection />
      </div>

      <h2 className="mt-12 mb-8 text-center text-3xl font-bold text-brand-green underline decoration-brand-rust decoration-2 underline-offset-8">
        Our Products
      </h2>
      <section
        className="mx-4 grid gap-6 sm:mx-6 sm:grid-cols-2 lg:mx-auto lg:max-w-5xl lg:grid-cols-3"
        aria-label="Available snacks"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            key={selectedProduct.id}
            product={selectedProduct}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
