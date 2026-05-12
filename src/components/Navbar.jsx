import { FiShoppingCart } from "react-icons/fi";

const link =
  "text-[#374151] font-medium text-sm hover:text-[#7c3aed] transition-colors";

const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <header className="navbar bg-white border-b border-gray-100 sticky top-0 z-50 px-4 lg:px-12 min-h-[4rem]">
      <div className="navbar-start gap-2">
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-square" aria-label="Open menu">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#374151]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-white rounded-xl w-52 border border-gray-100">
            <li><a href="#products" className={link}>Products</a></li>
            <li><a href="#steps" className={link}>Features</a></li>
            <li><a href="#pricing" className={link}>Pricing</a></li>
            <li><a href="#testimonials" className={link}>Testimonials</a></li>
            <li><a href="#contact" className={link}>FAQ</a></li>
          </ul>
        </div>
        <a href="#home" className="flex items-center gap-2 text-xl font-extrabold text-[#7c3aed] tracking-tight">
          <img
            src="/assets/brand-logo-package.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span>DigiTools</span>
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal gap-1 px-0">
          <li><a href="#products" className={link}>Products</a></li>
          <li><a href="#steps" className={link}>Features</a></li>
          <li><a href="#pricing" className={link}>Pricing</a></li>
          <li><a href="#testimonials" className={link}>Testimonials</a></li>
          <li><a href="#contact" className={link}>FAQ</a></li>
        </ul>
      </div>

      <div className="navbar-end gap-1 sm:gap-2">
        <div className="indicator">
          {cartCount > 0 && (
            <span className="indicator-item badge badge-sm border-0 min-w-[1.25rem] bg-[#7c3aed] text-white font-bold">
              {cartCount}
            </span>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-circle text-[#374151] hover:text-[#7c3aed]"
            aria-label={`Shopping cart${cartCount ? `, ${cartCount} items` : ""}`}
            onClick={onCartClick}
          >
            <FiShoppingCart size={22} strokeWidth={2} />
          </button>
        </div>
        <a href="#contact" className={`hidden sm:inline ${link} px-2`}>
          Login
        </a>
        <a
          href="#products"
          className="btn rounded-full px-6 border-0 text-white font-semibold bg-[#7c3aed] hover:bg-[#6d28d9] shadow-none"
        >
          Get Started
        </a>
      </div>
    </header>
  );
};

export default Navbar;
