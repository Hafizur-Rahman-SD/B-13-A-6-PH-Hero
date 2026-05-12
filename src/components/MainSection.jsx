import ProductSection from "./ProductSection";
import CartSection from "./CartSection";

const MainSection = ({
  activeTab,
  setActiveTab,
  cartItems,
  addToCart,
  removeFromCart,
  clearCart,
}) => {
  const cartLabel =
    cartItems.length > 0 ? `Cart (${cartItems.length})` : "Cart";

  return (
    <section className="py-16 md:py-20 bg-white px-4 scroll-mt-20" id="products">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f2937] tracking-tight">
            Premium Digital Tools
          </h2>
          <p className="text-[#6b7280] mt-3 text-base max-w-2xl mx-auto leading-relaxed">
            Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
          </p>
        </div>

        <div className="flex justify-center mb-12 md:mb-14">
          <div className="inline-flex p-1.5 rounded-full bg-gray-100 border border-gray-200/80 shadow-inner">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`px-8 md:px-10 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === "products"
                  ? "text-white shadow-md bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                  : "text-[#4b5563] bg-transparent hover:text-[#1f2937]"
              }`}
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("cart")}
              className={`px-8 md:px-10 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === "cart"
                  ? "text-white shadow-md bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                  : "text-[#4b5563] bg-transparent hover:text-[#1f2937]"
              }`}
            >
              {cartLabel}
            </button>
          </div>
        </div>

        {activeTab === "products" ? (
          <ProductSection addToCart={addToCart} cartItems={cartItems} />
        ) : (
          <CartSection
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            onBrowseProducts={() => setActiveTab("products")}
          />
        )}
      </div>
    </section>
  );
};

export default MainSection;
