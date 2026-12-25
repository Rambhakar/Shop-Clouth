
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
   ArrowRight,
   Heart,
   ShoppingBag,
   Trash2,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import ProductCard from "../components/products/ProductCard";

import { products } from "../data/products";
import { useCart } from "../hooks/useCart";
import { useLanguage } from "../context/LanguageContext";

const Wishlist = () => {
   const { isHindi } = useLanguage();
   const { addToCart } = useCart();

   // Demo wishlist state
   const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
      try {
         const saved = localStorage.getItem("shop-clouth-wishlist");
         return saved ? JSON.parse(saved) : [];
      } catch {
         return [];
      }
   });

   const wishlistProducts = products.filter((product) =>
      wishlistIds.includes(product.id)
   );

   const removeFromWishlist = (id: string) => {
      const updated = wishlistIds.filter((itemId) => itemId !== id);

      setWishlistIds(updated);
      localStorage.setItem(
         "shop-clouth-wishlist",
         JSON.stringify(updated)
      );
   };

   const clearWishlist = () => {
      setWishlistIds([]);
      localStorage.removeItem("shop-clouth-wishlist");
   };

   const handleAddAllToCart = () => {
      wishlistProducts.forEach((product) => {
         if (product.stock > 0) {
            addToCart(
               product,
               product.sizes[0],
               product.colors[0]
            );
         }
      });
   };

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            {/* Header */}
            <section className="bg-[#29251F] px-5 py-14 text-center text-white sm:py-16">
               <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#B18A58]/40 bg-[#B18A58]/10 text-[#D9B77F]">
                  <Heart size={26} />
               </div>

               <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77F]">
                  {isHindi ? "आपकी पसंद" : "YOUR FAVOURITES"}
               </p>

               <h1 className="font-serif text-4xl sm:text-5xl">
                  {isHindi ? "मेरी विशलिस्ट" : "My Wishlist"}
               </h1>

               <p className="mt-4 text-sm text-[#D4C9B9]">
                  {isHindi
                     ? "आपके पसंदीदा प्रोडक्ट एक ही जगह।"
                     : "Keep all your favourite styles in one place."}
               </p>
            </section>

            <section className="section-padding">
               <div className="container mx-auto">
                  {wishlistProducts.length === 0 ? (
                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mx-auto max-w-xl py-12 text-center"
                     >
                        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#F7F1E7] text-[#B18A58]">
                           <Heart size={40} strokeWidth={1.3} />
                        </div>

                        <h2 className="font-serif text-3xl text-[#29251F]">
                           {isHindi
                              ? "आपकी विशलिस्ट खाली है"
                              : "Your Wishlist is Empty"}
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#827A70]">
                           {isHindi
                              ? "जो प्रोडक्ट आपको पसंद आएं, उन्हें विशलिस्ट में सेव करें।"
                              : "Save the products you love and come back to them whenever you like."}
                        </p>

                        <Link to="/shop" className="mt-8 inline-block">
                           <Button
                              variant="primary"
                              size="lg"
                              rightIcon={<ArrowRight size={18} />}
                           >
                              {isHindi ? "प्रोडक्ट खोजें" : "Explore Products"}
                           </Button>
                        </Link>
                     </motion.div>
                  ) : (
                     <>
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                           <div>
                              <h2 className="font-serif text-2xl text-[#29251F]">
                                 {isHindi
                                    ? "आपके पसंदीदा प्रोडक्ट"
                                    : "Saved Products"}
                              </h2>

                              <p className="mt-2 text-sm text-[#827A70]">
                                 {wishlistProducts.length}{" "}
                                 {isHindi ? "प्रोडक्ट सेव हैं" : "products saved"}
                              </p>
                           </div>

                           <div className="flex flex-wrap gap-3">
                              <button
                                 onClick={clearWishlist}
                                 className="inline-flex items-center gap-2 rounded-full border border-[#E5DBCD] px-5 py-3 text-sm font-semibold text-red-500 transition hover:border-red-300 hover:bg-red-50"
                              >
                                 <Trash2 size={16} />
                                 {isHindi ? "सभी हटाएं" : "Clear Wishlist"}
                              </button>

                              <button
                                 onClick={handleAddAllToCart}
                                 className="inline-flex items-center gap-2 rounded-full bg-[#29251F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B18A58]"
                              >
                                 <ShoppingBag size={16} />
                                 {isHindi ? "सभी कार्ट में जोड़ें" : "Add All to Cart"}
                              </button>
                           </div>
                        </div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
                           {wishlistProducts.map((product, index) => (
                              <motion.div
                                 key={product.id}
                                 initial={{ opacity: 0, y: 20 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 transition={{ delay: index * 0.06 }}
                                 className="relative"
                              >
                                 <ProductCard product={product} />

                                 <button
                                    onClick={() => removeFromWishlist(product.id)}
                                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5DBCD] py-2.5 text-xs font-semibold text-red-500 transition hover:border-red-300 hover:bg-red-50"
                                 >
                                    <Trash2 size={14} />
                                    {isHindi ? "विशलिस्ट से हटाएं" : "Remove from Wishlist"}
                                 </button>
                              </motion.div>
                           ))}
                        </div>
                     </>
                  )}
               </div>
            </section>
         </main>

         <Footer />
      </div>
   );
};

export default Wishlist;
