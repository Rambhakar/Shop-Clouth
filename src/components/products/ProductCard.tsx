
import { useState } from "react";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import type { Product } from "../../data/products";
import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/LanguageContext";
import { formatPrice } from "../../utils/formatPrice";

interface ProductCardProps {
   product: Product;
   index?: number;
}

const ProductCard = ({
   product,
   index = 0,
}: ProductCardProps) => {
   const [isWishlisted, setIsWishlisted] = useState(false);

   const { addToCart } = useCart();
   const { language, t } = useLanguage();

   const [selectedSize] = useState(product.sizes[0] ?? "M");
   const [selectedColor] = useState(product.colors[0] ?? "Default");

   const handleAddToCart = () => {
      if (product.stock < 1) return;

      addToCart(product, selectedSize, selectedColor);
   };

   const discount = product.discount;

   return (
      <motion.div
         initial={{ opacity: 0, y: 25 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.15 }}
         transition={{ duration: 0.5, delay: index * 0.08 }}
         className="group min-w-0"
      >
         {/* PRODUCT IMAGE */}

         <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE1D3]">

            <Link to={`/product/${product.id}`}>
               <img
                  src={product.image}
                  alt={
                     language === "hi"
                        ? product.hindiName
                        : product.name
                  }
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
            </Link>

            {/* IMAGE OVERLAY */}

            <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/5" />

            {/* BADGES */}

            <div className="absolute left-3 top-3 flex flex-col gap-2">

               {product.isNew && (
                  <span className="bg-[#29251F] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white">
                     {t("NEW", "नया")}
                  </span>
               )}

               {discount > 0 && (
                  <span className="bg-[#B18A58] px-3 py-1.5 text-[9px] font-semibold text-white">
                     -{discount}%
                  </span>
               )}

            </div>

            {/* WISHLIST */}

            <button
               type="button"
               onClick={() => setIsWishlisted(!isWishlisted)}
               aria-label="Toggle wishlist"
               className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCFAF6] text-[#29251F] shadow-sm transition hover:bg-[#B18A58] hover:text-white"
            >
               <Heart
                  size={17}
                  className={
                     isWishlisted
                        ? "fill-[#B18A58] text-[#B18A58]"
                        : ""
                  }
               />
            </button>

            {/* QUICK VIEW */}

            <Link
               to={`/product/${product.id}`}
               aria-label="View product"
               className="absolute bottom-[68px] right-3 flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-[#FCFAF6] text-[#29251F] opacity-0 shadow transition-all duration-300 hover:bg-[#B18A58] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
            >
               <Eye size={17} />
            </Link>

            {/* ADD TO CART */}

            <button
               type="button"
               onClick={handleAddToCart}
               disabled={product.stock < 1}
               className="absolute bottom-0 left-0 flex w-full translate-y-full items-center justify-center gap-2 bg-[#29251F] py-4 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#B18A58] disabled:cursor-not-allowed disabled:opacity-50 group-hover:translate-y-0"
            >
               <ShoppingBag size={15} />

               {product.stock < 1
                  ? t("Out of Stock", "स्टॉक खत्म")
                  : t("Add to Cart", "कार्ट में डालें")}
            </button>

         </div>

         {/* PRODUCT INFORMATION */}

         <div className="pt-4">

            {/* RATING */}

            <div className="mb-2 flex items-center gap-1">
               <Star
                  size={12}
                  className="fill-[#B18A58] text-[#B18A58]"
               />

               <span className="text-[10px] font-semibold text-[#29251F]">
                  {product.rating}
               </span>

               <span className="text-[10px] text-[#827A70]">
                  ({product.reviews} {t("reviews", "रिव्यू")})
               </span>
            </div>

            {/* NAME */}

            <Link to={`/product/${product.id}`}>
               <h3 className="line-clamp-1 font-serif text-lg text-[#29251F] transition hover:text-[#B18A58]">
                  {language === "hi"
                     ? product.hindiName
                     : product.name}
               </h3>
            </Link>

            {/* DESCRIPTION */}

            <p className="mt-1 line-clamp-1 text-xs text-[#827A70]">
               {language === "hi"
                  ? product.hindiDescription
                  : product.description}
            </p>

            {/* PRICE */}

            <div className="mt-3 flex flex-wrap items-center gap-2">

               <span className="text-sm font-bold text-[#29251F]">
                  {formatPrice(product.price)}
               </span>

               {product.oldPrice > product.price && (
                  <>
                     <span className="text-xs text-[#A39B90] line-through">
                        {formatPrice(product.oldPrice)}
                     </span>

                     <span className="text-[10px] font-semibold text-[#B18A58]">
                        {discount}% OFF
                     </span>
                  </>
               )}

            </div>

         </div>
      </motion.div>
   );
};

export default ProductCard;
