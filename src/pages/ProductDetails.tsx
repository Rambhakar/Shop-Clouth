
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
   ArrowLeft,
   Check,
   Heart,
   Minus,
   Plus,
   ShieldCheck,
   ShoppingBag,
   Star,
   Truck,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import ProductCard from "../components/products/ProductCard";

import { products, getProductById } from "../data/products";
import { useCart } from "../hooks/useCart";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

const ProductDetails = () => {
   const { id } = useParams<{ id: string }>();
   const { isHindi } = useLanguage();
   const { addToCart } = useCart();

   const product = id ? getProductById(id) : undefined;

   const [selectedImage, setSelectedImage] = useState(0);
   const [selectedSize, setSelectedSize] = useState(
      product?.sizes?.[0] || ""
   );
   const [selectedColor, setSelectedColor] = useState(
      product?.colors?.[0] || ""
   );
   const [quantity, setQuantity] = useState(1);
   const [added, setAdded] = useState(false);
   const [isWishlisted, setIsWishlisted] = useState(false);

   if (!product) {
      return (
         <div className="min-h-screen bg-[#FCFAF6]">
            <Navbar />

            <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
               <h1 className="font-serif text-4xl text-[#B18A58]">
                  404
               </h1>

               <h2 className="mt-4 font-serif text-2xl text-[#29251F]">
                  {isHindi ? "प्रोडक्ट नहीं मिला" : "Product Not Found"}
               </h2>

               <p className="mt-3 text-sm text-[#827A70]">
                  {isHindi
                     ? "यह प्रोडक्ट उपलब्ध नहीं है।"
                     : "The product you're looking for is unavailable."}
               </p>

               <Link to="/shop" className="btn-primary mt-7">
                  {isHindi ? "शॉप पर जाएं" : "Back to Shop"}
               </Link>
            </div>

            <Footer />
         </div>
      );
   }

   const images =
      product.images?.length > 0
         ? product.images
         : [product.image];

   const relatedProducts = products
      .filter(
         (item) =>
            item.category === product.category &&
            item.id !== product.id
      )
      .slice(0, 4);

   const handleAddToCart = () => {
      if (product.stock <= 0) return;
      if (!selectedSize || !selectedColor) return;

      for (let i = 0; i < quantity; i++) {
         addToCart(product, selectedSize, selectedColor);
      }

      setAdded(true);

      window.setTimeout(() => {
         setAdded(false);
      }, 2500);
   };

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            {/* Breadcrumb */}
            <div className="container mx-auto px-4 py-6 sm:px-6">
               <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm text-[#827A70] transition hover:text-[#B18A58]"
               >
                  <ArrowLeft size={16} />
                  {isHindi ? "शॉप पर वापस जाएं" : "Back to Shop"}
               </Link>
            </div>

            {/* Product Information */}
            <section className="container mx-auto px-4 pb-16 sm:px-6 lg:pb-24">
               <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

                  {/* Image Gallery */}
                  <motion.div
                     initial={{ opacity: 0, x: -25 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.5 }}
                  >
                     <div className="relative overflow-hidden rounded-2xl bg-[#F7F1E7]">
                        <img
                           src={images[selectedImage]}
                           alt={product.name}
                           className="aspect-[4/5] w-full object-cover"
                        />

                        {product.isNew && (
                           <span className="absolute left-5 top-5 rounded-full bg-[#29251F] px-4 py-2 text-xs font-semibold text-white">
                              {isHindi ? "नया" : "NEW"}
                           </span>
                        )}

                        <button
                           onClick={() => setIsWishlisted(!isWishlisted)}
                           aria-label="Toggle wishlist"
                           className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#29251F] shadow-md transition hover:text-red-500"
                        >
                           <Heart
                              size={20}
                              fill={isWishlisted ? "currentColor" : "none"}
                              className={isWishlisted ? "text-red-500" : ""}
                           />
                        </button>
                     </div>

                     <div className="mt-4 grid grid-cols-4 gap-3">
                        {images.slice(0, 4).map((image, index) => (
                           <button
                              key={image + index}
                              onClick={() => setSelectedImage(index)}
                              className={`overflow-hidden rounded-xl border-2 transition ${selectedImage === index
                                    ? "border-[#B18A58]"
                                    : "border-transparent"
                                 }`}
                           >
                              <img
                                 src={image}
                                 alt={`${product.name} view ${index + 1}`}
                                 className="aspect-square w-full object-cover"
                              />
                           </button>
                        ))}
                     </div>
                  </motion.div>

                  {/* Product Details */}
                  <motion.div
                     initial={{ opacity: 0, x: 25 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.5, delay: 0.1 }}
                     className="lg:pt-5"
                  >
                     <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
                        {product.category}
                     </p>

                     <h1 className="mt-3 font-serif text-3xl leading-tight text-[#29251F] sm:text-4xl">
                        {isHindi ? product.hindiName : product.name}
                     </h1>

                     <div className="mt-5 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1 text-[#B18A58]">
                           <Star size={17} fill="currentColor" />
                           <span className="text-sm font-semibold text-[#29251F]">
                              {product.rating}
                           </span>
                        </div>

                        <span className="text-sm text-[#827A70]">
                           ({product.reviews} {isHindi ? "रिव्यू" : "Reviews"})
                        </span>
                     </div>

                     {/* Price */}
                     <div className="mt-7 flex flex-wrap items-center gap-3">
                        <span className="font-serif text-3xl text-[#29251F]">
                           {formatPrice(product.price)}
                        </span>

                        {product.oldPrice > product.price && (
                           <>
                              <span className="text-lg text-[#827A70] line-through">
                                 {formatPrice(product.oldPrice)}
                              </span>

                              <span className="rounded-full bg-[#B18A58]/10 px-3 py-1 text-xs font-bold text-[#B18A58]">
                                 {product.discount}% OFF
                              </span>
                           </>
                        )}
                     </div>

                     <div className="my-7 h-px bg-[#E5DBCD]" />

                     <p className="text-sm leading-7 text-[#827A70]">
                        {isHindi
                           ? product.hindiDescription
                           : product.description}
                     </p>

                     {/* Size Selection */}
                     <div className="mt-8">
                        <div className="mb-4 flex items-center justify-between">
                           <h3 className="text-sm font-semibold text-[#29251F]">
                              {isHindi ? "साइज़ चुनें" : "Select Size"}
                           </h3>
                           <span className="text-xs text-[#827A70]">
                              {isHindi ? "साइज़ गाइड" : "Size Guide"}
                           </span>
                        </div>

                        <div className="flex flex-wrap gap-3">
                           {product.sizes.map((size) => (
                              <button
                                 key={size}
                                 onClick={() => setSelectedSize(size)}
                                 className={`flex h-12 min-w-12 items-center justify-center rounded-lg border px-4 text-sm font-semibold transition ${selectedSize === size
                                       ? "border-[#29251F] bg-[#29251F] text-white"
                                       : "border-[#E5DBCD] text-[#29251F] hover:border-[#B18A58]"
                                    }`}
                              >
                                 {size}
                              </button>
                           ))}
                        </div>
                     </div>

                     {/* Color Selection */}
                     <div className="mt-8">
                        <h3 className="mb-4 text-sm font-semibold text-[#29251F]">
                           {isHindi ? "रंग चुनें" : "Select Color"}
                        </h3>

                        <div className="flex flex-wrap gap-3">
                           {product.colors.map((color) => (
                              <button
                                 key={color}
                                 onClick={() => setSelectedColor(color)}
                                 className={`rounded-full border px-5 py-2 text-sm transition ${selectedColor === color
                                       ? "border-[#29251F] bg-[#29251F] text-white"
                                       : "border-[#E5DBCD] text-[#625A50] hover:border-[#B18A58]"
                                    }`}
                              >
                                 {color}
                                 {selectedColor === color && (
                                    <Check
                                       size={13}
                                       className="ml-2 inline"
                                    />
                                 )}
                              </button>
                           ))}
                        </div>
                     </div>

                     {/* Quantity */}
                     <div className="mt-8">
                        <h3 className="mb-4 text-sm font-semibold text-[#29251F]">
                           {isHindi ? "मात्रा" : "Quantity"}
                        </h3>

                        <div className="inline-flex items-center rounded-full border border-[#E5DBCD] bg-white">
                           <button
                              onClick={() =>
                                 setQuantity((current) => Math.max(1, current - 1))
                              }
                              disabled={quantity <= 1}
                              className="p-3 text-[#29251F] disabled:opacity-30"
                           >
                              <Minus size={16} />
                           </button>

                           <span className="min-w-10 text-center text-sm font-semibold text-[#29251F]">
                              {quantity}
                           </span>

                           <button
                              onClick={() =>
                                 setQuantity((current) =>
                                    Math.min(product.stock, current + 1)
                                 )
                              }
                              disabled={quantity >= product.stock}
                              className="p-3 text-[#29251F] disabled:opacity-30"
                           >
                              <Plus size={16} />
                           </button>
                        </div>
                     </div>

                     {/* Add to Cart */}
                     <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Button
                           variant="primary"
                           size="lg"
                           fullWidth
                           disabled={product.stock <= 0}
                           leftIcon={<ShoppingBag size={19} />}
                           onClick={handleAddToCart}
                        >
                           {product.stock <= 0
                              ? isHindi
                                 ? "स्टॉक खत्म"
                                 : "Out of Stock"
                              : added
                                 ? isHindi
                                    ? "कार्ट में जुड़ गया!"
                                    : "Added to Cart!"
                                 : isHindi
                                    ? "कार्ट में जोड़ें"
                                    : "Add to Cart"}
                        </Button>

                        <Link
                           to="/cart"
                           className="inline-flex items-center justify-center rounded-full border border-[#29251F] px-7 py-4 text-sm font-semibold text-[#29251F] transition hover:bg-[#29251F] hover:text-white"
                        >
                           {isHindi ? "कार्ट देखें" : "View Cart"}
                        </Link>
                     </div>

                     <p className="mt-4 text-xs text-[#827A70]">
                        {product.stock > 0
                           ? isHindi
                              ? `${product.stock} प्रोडक्ट स्टॉक में उपलब्ध`
                              : `${product.stock} items available`
                           : isHindi
                              ? "फिलहाल स्टॉक उपलब्ध नहीं है"
                              : "Currently unavailable"}
                     </p>

                     {/* Delivery Information */}
                     <div className="mt-9 space-y-4 rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-5">
                        <div className="flex items-center gap-3">
                           <Truck className="text-[#B18A58]" size={21} />
                           <div>
                              <p className="text-sm font-semibold text-[#29251F]">
                                 {isHindi ? "डिलीवरी सपोर्ट" : "Delivery Support"}
                              </p>
                              <p className="mt-1 text-xs text-[#827A70]">
                                 {isHindi
                                    ? "ऑर्डर डिलीवरी की जानकारी कार्ट में मिलेगी।"
                                    : "Delivery information available in your cart."}
                              </p>
                           </div>
                        </div>

                        <div className="flex items-center gap-3">
                           <ShieldCheck className="text-[#B18A58]" size={21} />
                           <div>
                              <p className="text-sm font-semibold text-[#29251F]">
                                 {isHindi ? "सुरक्षित शॉपिंग" : "Secure Shopping"}
                              </p>
                              <p className="mt-1 text-xs text-[#827A70]">
                                 {isHindi
                                    ? "आसान और सुरक्षित शॉपिंग अनुभव।"
                                    : "A simple and secure shopping experience."}
                              </p>
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
               <section className="section-padding bg-[#F7F1E7]">
                  <div className="container mx-auto">
                     <div className="mb-9">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
                           {isHindi ? "आपके लिए" : "YOU MAY ALSO LIKE"}
                        </p>

                        <h2 className="font-serif text-3xl text-[#29251F]">
                           {isHindi ? "मिलते-जुलते प्रोडक्ट" : "Related Products"}
                        </h2>
                     </div>

                     <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {relatedProducts.map((item) => (
                           <ProductCard key={item.id} product={item} />
                        ))}
                     </div>
                  </div>
               </section>
            )}
         </main>

         <Footer />
      </div>
   );
};

export default ProductDetails;
