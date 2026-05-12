import { toast } from "react-toastify";
import CartItem from "./CartItem";

const CartSection = ({
  cartItems,
  removeFromCart,
  clearCart,
  onBrowseProducts,
}) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.warn("🛒 Your cart is already empty!");
      return;
    }
    clearCart();
    toast.success("🎉 Checkout successful! Thank you for your purchase.");
  };

  return (
    <div className="max-w-2xl mx-auto">
      {cartItems.length === 0 ? (
        <div className="text-center py-20 flex flex-col items-center px-4">
          <span className="text-7xl opacity-40" aria-hidden>🛒</span>
          <h3 className="text-xl font-bold text-[#9ca3af] mt-6">
            Your cart is empty
          </h3>
          <p className="text-[#6b7280] mt-2 text-sm max-w-sm">
            Browse products and tap Buy Now to add items.
          </p>
          <button
            type="button"
            onClick={onBrowseProducts}
            className="mt-8 rounded-full px-10 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:opacity-95 border-0 shadow-md"
          >
            Browse products
          </button>
        </div>
        
      ) : (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-[#1f2937] mb-6">
            Your Cart
          </h3>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
            <span className="text-[#6b7280] font-medium">Total:</span>
            <span className="text-2xl md:text-3xl font-extrabold text-[#1f2937] tabular-nums">
              ${total}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="mt-8 w-full rounded-full py-4 text-sm md:text-base font-bold text-white border-0 shadow-md bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:opacity-95 transition-opacity"
          >
            Proceed To Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartSection;
