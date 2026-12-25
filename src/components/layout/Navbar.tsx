
import { useState } from "react";
import {
   Search,
   ShoppingBag,
   Heart,
   Menu,
   X,
   UserRound,
   ChevronDown,
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/LanguageContext";

const Navbar = () => {
   const [mobileMenu, setMobileMenu] = useState(false);
   const [searchOpen, setSearchOpen] = useState(false);

   const { cartCount } = useCart();
   const { language, setLanguage, t } = useLanguage();

   const navLinks = [
      { label: "Home", hindi: "होम", path: "/" },
      { label: "Shop", hindi: "शॉप", path: "/shop" },
      { label: "Men", hindi: "पुरुष", path: "/men" },
      { label: "Women", hindi: "महिलाएं", path: "/women" },
      { label: "Kids", hindi: "बच्चे", path: "/kids" },
      { label: "About", hindi: "हमारे बारे में", path: "/about" },
   ];

   const linkClass = ({ isActive }: { isActive: boolean }) =>
      `relative py-2 text-[11px] font-semibold uppercase tracking-[1.5px] transition-colors duration-300 ${isActive
         ? "text-[#B18A58]"
         : "text-[#29251F] hover:text-[#B18A58]"
      }`;

   return (
      <>
         <header className="sticky top-0 z-50 w-full border-b border-[#E5DBCD] bg-[#F7F1E7]/95 backdrop-blur-md">

            {/* MAIN NAVBAR */}

            <div className="container flex h-[76px] items-center justify-between">

               {/* MOBILE MENU BUTTON */}

               <button
                  onClick={() => setMobileMenu(!mobileMenu)}
                  className="p-2 text-[#29251F] lg:hidden"
                  aria-label="Toggle menu"
               >
                  {mobileMenu ? <X size={23} /> : <Menu size={23} />}
               </button>

               {/* LOGO */}

               <Link to="/" className="flex flex-col items-center">
                  <span className="font-serif text-[25px] font-bold tracking-[3px] text-[#29251F] sm:text-[29px]">
                     SHOP CLOUTH
                  </span>

                  <span className="mt-0.5 text-[8px] tracking-[4px] text-[#B18A58]">
                     STYLE YOUR STORY
                  </span>
               </Link>

               {/* DESKTOP NAVIGATION */}

               <nav className="hidden items-center gap-7 lg:flex">
                  {navLinks.map((link) => (
                     <NavLink
                        key={link.path}
                        to={link.path}
                        className={linkClass}
                     >
                        {language === "hi"
                           ? link.hindi
                           : link.label}
                     </NavLink>
                  ))}
               </nav>

               {/* RIGHT ACTIONS */}

               <div className="flex items-center gap-2 sm:gap-4">

                  {/* LANGUAGE SWITCH */}

                  <button
                     onClick={() =>
                        setLanguage(language === "en" ? "hi" : "en")
                     }
                     className="hidden items-center gap-1 text-[10px] font-semibold tracking-wider text-[#29251F] sm:flex"
                  >
                     {language === "en" ? "EN" : "हि"}
                     <ChevronDown size={13} />
                  </button>

                  {/* SEARCH */}

                  <button
                     onClick={() => setSearchOpen(!searchOpen)}
                     className="p-2 text-[#29251F] transition hover:text-[#B18A58]"
                     aria-label="Search"
                  >
                     <Search size={19} strokeWidth={1.6} />
                  </button>

                  {/* ACCOUNT */}

                  <Link
                     to="/account"
                     className="hidden p-2 text-[#29251F] transition hover:text-[#B18A58] sm:block"
                     aria-label="Account"
                  >
                     <UserRound size={19} strokeWidth={1.6} />
                  </Link>

                  {/* WISHLIST */}

                  <Link
                     to="/wishlist"
                     className="hidden p-2 text-[#29251F] transition hover:text-[#B18A58] sm:block"
                     aria-label="Wishlist"
                  >
                     <Heart size={19} strokeWidth={1.6} />
                  </Link>

                  {/* CART */}

                  <Link
                     to="/cart"
                     className="relative p-2 text-[#29251F] transition hover:text-[#B18A58]"
                     aria-label="Shopping cart"
                  >
                     <ShoppingBag size={21} strokeWidth={1.6} />

                     {cartCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#B18A58] px-1 text-[9px] font-bold text-white">
                           {cartCount > 99 ? "99+" : cartCount}
                        </span>
                     )}
                  </Link>
               </div>
            </div>

            {/* SEARCH PANEL */}

            {searchOpen && (
               <div className="border-t border-[#E5DBCD] bg-[#FCFAF6] px-5 py-4">
                  <form
                     onSubmit={(event) => {
                        event.preventDefault();
                        const form = event.currentTarget;
                        const data = new FormData(form);
                        const query = String(data.get("search") || "");

                        window.location.href =
                           `/shop?search=${encodeURIComponent(query)}`;
                     }}
                     className="container flex items-center gap-3"
                  >
                     <Search size={19} className="text-[#B18A58]" />

                     <input
                        name="search"
                        type="search"
                        placeholder={t(
                           "Search your favourite styles...",
                           "अपने पसंदीदा कपड़े खोजें..."
                        )}
                        className="w-full bg-transparent py-2 text-sm outline-none"
                        autoFocus
                     />

                     <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        className="text-[#827A70]"
                     >
                        <X size={19} />
                     </button>
                  </form>
               </div>
            )}
         </header>

         {/* MOBILE NAVIGATION */}

         {mobileMenu && (
            <div className="fixed inset-0 z-[60] bg-black/40 lg:hidden">

               <div className="h-full w-[82%] max-w-[340px] overflow-y-auto bg-[#F7F1E7] p-6 shadow-2xl">

                  <div className="mb-10 flex items-center justify-between border-b border-[#E5DBCD] pb-5">
                     <div>
                        <h2 className="font-serif text-xl tracking-[2px]">
                           SHOP CLOUTH
                        </h2>

                        <p className="mt-1 text-[9px] tracking-[3px] text-[#B18A58]">
                           STYLE YOUR STORY
                        </p>
                     </div>

                     <button
                        onClick={() => setMobileMenu(false)}
                        aria-label="Close menu"
                     >
                        <X size={22} />
                     </button>
                  </div>

                  <nav className="flex flex-col gap-1">
                     {navLinks.map((link) => (
                        <NavLink
                           key={link.path}
                           to={link.path}
                           onClick={() => setMobileMenu(false)}
                           className={({ isActive }) =>
                              `border-b border-[#E5DBCD] py-4 text-sm font-medium ${isActive
                                 ? "text-[#B18A58]"
                                 : "text-[#29251F]"
                              }`
                           }
                        >
                           {language === "hi"
                              ? link.hindi
                              : link.label}
                        </NavLink>
                     ))}
                  </nav>

                  <div className="mt-8 flex items-center justify-between">
                     <span className="text-sm text-[#827A70]">
                        Language / भाषा
                     </span>

                     <button
                        onClick={() =>
                           setLanguage(language === "en" ? "hi" : "en")
                        }
                        className="border border-[#B18A58] px-4 py-2 text-xs font-semibold"
                     >
                        {language === "en" ? "हिन्दी" : "English"}
                     </button>
                  </div>

                  <div className="mt-8 flex gap-5">
                     <Link
                        to="/wishlist"
                        onClick={() => setMobileMenu(false)}
                        className="flex items-center gap-2 text-sm"
                     >
                        <Heart size={18} />
                        Wishlist
                     </Link>

                     <Link
                        to="/account"
                        onClick={() => setMobileMenu(false)}
                        className="flex items-center gap-2 text-sm"
                     >
                        <UserRound size={18} />
                        Account
                     </Link>
                  </div>

               </div>

               <button
                  onClick={() => setMobileMenu(false)}
                  className="absolute right-0 top-0 h-full w-[18%]"
                  aria-label="Close navigation overlay"
               />
            </div>
         )}
      </>
   );
};

export default Navbar;
