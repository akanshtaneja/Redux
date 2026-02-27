import { FaShoppingCart } from "react-icons/fa";

export const Header = () => {
  return (
    <header className="w-full bg-black shadow-md sticky">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4 ">
        
        {/* Logo - Left */}
        <div className="text-2xl font-bold text-white tracking-wide">
          ShopEase
        </div>

        {/* Cart - Right */}
        <div className="relative cursor-pointer text-white">
          <FaShoppingCart size={24} />
          <span className="absolute -top-2 -right-2 bg-white text-black text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
            0
          </span>
        </div>

      </div>
    </header>
  );
};
