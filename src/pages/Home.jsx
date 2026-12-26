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

  const selectedCategory = searchParams.get("category");
  const selectCategory = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category === "All") {
      next.delete("category");
    } else {
      next.set("category", category);
    }
    setSearchParams(next);
  };

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const closeModal = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("product");
    setSearchParams(next, { replace: true });
  };
  return (
    <div>
      <div>
        <HeroSection scrollToProducts={scrollToProducts} />
      </div>

      <h2
        id="products"
        className="mt-12 mb-4 text-center text-3xl font-bold text-brand-green underline decoration-brand-rust decoration-2 underline-offset-8 scroll-mt-24"
      >
        Our Products
      </h2>
      <div
        role="group"
        aria-label="Filter by categories"
        className="mb-8 flex flex-wrap justify-center gap-2 px-4"
      >
        {categories.map((category) => {
          const isSelected = category === (selectedCategory ?? "All");
          return (
            <button
              type="button"
              key={category}
              aria-pressed={isSelected}
              className={`cursor-pointer rounded-full px-4 py-2 text-brand-white transition ${
                isSelected
                  ? "bg-brand-rust"
                  : "bg-brand-green hover:bg-brand-green-mid"
              }`}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
      <section
        className="mx-4 grid gap-6 sm:mx-6 sm:grid-cols-2 lg:mx-auto lg:max-w-5xl lg:grid-cols-3"
        aria-label="Available snacks"
      >
        {visibleProducts.map((product) => (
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
