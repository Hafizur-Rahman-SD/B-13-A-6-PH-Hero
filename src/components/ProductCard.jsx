import { useState } from "react";
import { toast } from "react-toastify";

const tagStyles = {
  popular: "bg-violet-100 text-violet-700 border-0 font-semibold",
  new: "bg-emerald-100 text-emerald-700 border-0 font-semibold",
  "best seller": "bg-amber-100 text-amber-900 border-0 font-semibold",
};

function formatPeriod(period) {
  if (period === "monthly") return "Mo";
  if (period === "yearly") return "Yr";
  if (period === "one-time") return "One-Time";
  return period;
}

const ProductCard = ({ product, addToCart, cartItems }) => {
  const [iconFailed, setIconFailed] = useState(false);
  const isInCart = cartItems.some((item) => item.id === product.id);
  const showEmoji = !product.iconSrc || iconFailed;
  const periodSuffix = formatPeriod(product.period);

  const handleAddToCart = () => {
    if (isInCart) {
      toast.warn(`⚠️ "${product.name}" is already in your cart!`);
      return;
    }
    const success = addToCart(product);
    if (success) {
      toast.success(`🛒 "${product.name}" added to cart!`);
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-violet-50 border border-violet-100/80">
          {showEmoji ? (
            <span className="text-4xl leading-none" aria-hidden>
              {product.icon}
            </span>
          ) : (
            <img
              src={product.iconSrc}
              alt={`${product.name} icon`}
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
              onError={() => setIconFailed(true)}
            />
          )}
        </div>
        <span
          className={`badge badge-sm px-3 py-3 h-auto min-h-0 capitalize ${tagStyles[product.tagType] || tagStyles.popular}`}
        >
          {product.tag}
        </span>
      </div>

      <h2 className="mt-5 text-lg font-bold text-[#1f2937] leading-snug">
        {product.name}
      </h2>

      <p className="text-[#6b7280] text-sm mt-2 flex-1 leading-relaxed line-clamp-3">
        {product.description}
      </p>

      <ul className="mt-5 space-y-2">
        {product.features.slice(0, 3).map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[#6b7280]">
            <span className="text-emerald-500 font-bold mt-0.5 shrink-0">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-5 border-t border-gray-100 flex items-end gap-1">
        <span className="text-3xl font-extrabold text-[#1f2937] tabular-nums">
          ${product.price}
        </span>
        <span className="text-[#9ca3af] text-sm font-medium mb-1">
          {periodSuffix === "One-Time" ? "/ One-Time" : `/ ${periodSuffix}`}
        </span>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isInCart}
        className={`mt-5 w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-opacity border-0 shadow-sm ${
          isInCart
            ? "bg-emerald-600 cursor-default opacity-95"
            : "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] hover:opacity-95 active:opacity-90"
        }`}
      >
        {isInCart ? "✓ Added to Cart" : "Buy Now"}
      </button>
    </div>
  );
};

export default ProductCard;
