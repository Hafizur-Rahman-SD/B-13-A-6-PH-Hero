import { useState } from "react";
import { toast } from "react-toastify";

const CartItem = ({ item, removeFromCart }) => {
  const [iconFailed, setIconFailed] = useState(false);

  const handleRemove = () => {
    removeFromCart(item.id);
    toast.error(`❌ "${item.name}" removed from cart.`);
  };

  const showEmoji = !item.iconSrc || iconFailed;

  return (
    <div className="flex items-center gap-4 rounded-2xl bg-gray-50 border border-gray-100 px-4 py-3">
      <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-2xl">
        {showEmoji ? (
          <span aria-hidden>{item.icon}</span>
        ) : (
          <img
            src={item.iconSrc}
            alt=""
            width={36}
            height={36}
            className="w-9 h-9 object-contain"
            onError={() => setIconFailed(true)}
          />
        )}
      </div>



      <div className="flex-1 min-w-0">
        <p className="font-bold text-[#1f2937] text-sm md:text-base truncate">
          {item.name}
        </p>
        <p className="text-[#6b7280] text-sm font-medium mt-0.5">
          ${item.price}
        </p>
      </div>
      
      <button
        type="button"
        onClick={handleRemove}
        className="text-sm font-semibold text-rose-500 hover:text-rose-600 shrink-0 bg-transparent border-none cursor-pointer"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
