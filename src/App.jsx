import { useState, useEffect, useCallback } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import MainSection from "./components/MainSection";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import { scrollToId } from "./utils/scroll";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [shopTab, setShopTabState] = useState("products");

  const setShopTab = useCallback((tab) => {
    setShopTabState(tab);
    window.history.replaceState(null, "", tab === "cart" ? "#cart" : "#products");
  }, []);

  const openCartView = useCallback(() => {
    setShopTab("cart");
    scrollToId("products");
  }, [setShopTab]);

  useEffect(() => {
    const syncTabFromHash = () => {
      const h = window.location.hash;
      if (h === "#cart") setShopTabState("cart");
      else if (h === "#products") setShopTabState("products");
    };
    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  const addToCart = (product) => {
    const exists = cartItems.find((item) => item.id === product.id);
    if (exists) return false;
    setCartItems([...cartItems, product]);
    return true;
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2937]">
      <ToastContainer position="top-right" autoClose={2500} />
      <Navbar cartCount={cartItems.length} onCartClick={openCartView} />
      <Banner />
      <Stats />
      <MainSection
        activeTab={shopTab}
        setActiveTab={setShopTab}
        cartItems={cartItems}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
      <Steps />
      <Pricing />
      <CtaBanner />
      <Footer />
    </div>
  );
}

export default App;
