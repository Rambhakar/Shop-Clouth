
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
   ArrowLeft,
   ArrowRight,
   Minus,
   Plus,
   ShoppingBag,
   Trash2,
   Truck,
   ShieldCheck,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";

import { useCart } from "../hooks/useCart";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

const Cart = () => {
   const { isHindi } = useLanguage();

   const {
      items,
      subtotal,
      shipping,
      total,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      clearCart,
      isCartEmpty,
   } = useCart();

   const freeShippingLimit = 1999;
   const remainingForFreeShipping = Math.max(
      0,
      freeShippingLimit - subtotal
   );

   const shippingProgress = Math.min(
      100,
      (subtotal / freeShippingLimit) * 100
   );

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            {/* Page Header */}
            <section className="bg-[#29251F] px-5 py-14 text-center text-white sm:py-16">
               <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77F]">
                  {isHindi ? "आपका कलेक्शन" : "YOUR SELECTION"}
               </p>

               <h1 className="font-serif text-4xl sm:text-5xl">
                  {isHindi ? "शॉपिंग कार्ट" : "Shopping Cart"}
               </h1>

               <p className="mt-4 text-sm text-[#D4C9B9]">
                  {isHindi
                     ? "आपके चुने हुए प्रोडक्ट यहां हैं।"
                     : "Everything you love, gathered in one place."}
               </p>
            </section>

            <section className="section-padding">
               <div className="container mx-auto">
                  {isCartEmpty ? (
                     /* Empty Cart */
                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mx-auto max-w-xl py-12 text-center"
                     >
                        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#F7F1E7] text-[#B18A58]">
                           <ShoppingBag size={40} strokeWidth={1.3} />
                        </div>

                        <h2 className="font-serif text-3xl text-[#29251F]">
                           {isHindi
                              ? "आपका कार्ट खाली है"
                              : "Your Cart is Empty"}
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#827A70]">
                           {isHindi
                              ? "अभी अपने पसंदीदा प्रोडक्ट खोजें और उन्हें कार्ट में जोड़ें।"
                              : "Looks like you haven't added anything yet. Explore our collection and find something you love."}
                        </p>

                        <Link
                           to="/shop"
                           className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#29251F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#B18A58]"
                        >
                           {isHindi ? "शॉपिंग शुरू करें" : "Start Shopping"}
                           <ArrowRight size={17} />
                        </Link>
                     </motion.div>
                  ) : (
                     <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_0.8fr]">
                        {/* Cart Items */}
                        <div>
                           <div className="mb-6 flex items-center justify-between">
                              <h2 className="font-serif text-2xl text-[#29251F]">
                                 {isHindi ? "आपके प्रोडक्ट" : "Your Items"}
                                 <span className="ml-2 text-base text-[#827A70]">
                                    ({items.length})
                                 </span>
                              </h2>

                              <button
                                 onClick={clearCart}
                                 className="text-xs font-semibold text-red-500 hover:text-red-700"
                              >
                                 {isHindi ? "कार्ट खाली करें" : "Clear Cart"}
                              </button>
                           </div>

                           <div className="space-y-5">
                              {items.map((item, index) => (
                                 <motion.div
                                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="flex flex-col gap-4 rounded-2xl border border-[#E5DBCD] bg-white p-4 sm:flex-row sm:items-center sm:p-5"
                                 >
                                    <Link
                                       to={`/product/${item.product.id}`}
                                       className="shrink-0"
                                    >
                                       <img
                                          src={item.product.image}
                                          alt={item.product.name}
                                          className="h-32 w-full rounded-xl object-cover sm:w-28"
                                       />
                                    </Link>

                                    <div className="min-w-0 flex-1">
                                       <div className="flex items-start justify-between gap-3">
                                          <div>
                                             <Link
                                                to={`/product/${item.product.id}`}
                                                className="font-serif text-lg text-[#29251F] hover:text-[#B18A58]"
                                             >
                                                {isHindi
                                                   ? item.product.hindiName
                                                   : item.product.name}
                                             </Link>

                                             <p className="mt-2 text-xs text-[#827A70]">
                                                {isHindi ? "साइज़" : "Size"}:{" "}
                                                {item.selectedSize}
                                             </p>

                                             <p className="mt-1 text-xs text-[#827A70]">
                                                {isHindi ? "रंग" : "Color"}:{" "}
                                                {item.selectedColor}
                                             </p>
                                          </div>

                                          <button
                                             onClick={() =>
                                                removeFromCart(
                                                   item.product.id,
                                                   item.selectedSize,
                                                   item.selectedColor
                                                )
                                             }
                                             aria-label="Remove product"
                                             className="rounded-full p-2 text-[#827A70] transition hover:bg-red-50 hover:text-red-500"
                                          >
                                             <Trash2 size={18} />
                                          </button>
                                       </div>

                                       <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                                          <div className="inline-flex items-center rounded-full border border-[#E5DBCD]">
                                             <button
                                                onClick={() =>
                                                   decreaseQuantity(
                                                      item.product.id,
                                                      item.selectedSize,
                                                      item.selectedColor
                                                   )
                                                }
                                                className="p-2.5 text-[#29251F]"
                                                aria-label="Decrease quantity"
                                             >
                                                <Minus size={14} />
                                             </button>

                                             <span className="min-w-8 text-center text-sm font-semibold text-[#29251F]">
                                                {item.quantity}
                                             </span>

                                             <button
                                                onClick={() =>
                                                   increaseQuantity(
                                                      item.product.id,
                                                      item.selectedSize,
                                                      item.selectedColor
                                                   )
                                                }
                                                disabled={
                                                   item.quantity >= item.product.stock
                                                }
                                                className="p-2.5 text-[#29251F] disabled:opacity-30"
                                                aria-label="Increase quantity"
                                             >
                                                <Plus size={14} />
                                             </button>
                                          </div>

                                          <p className="font-semibold text-[#29251F]">
                                             {formatPrice(
                                                item.product.price * item.quantity
                                             )}
                                          </p>
                                       </div>
                                    </div>
                                 </motion.div>
                              ))}
                           </div>

                           <Link
                              to="/shop"
                              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#B18A58] hover:text-[#29251F]"
                           >
                              <ArrowLeft size={17} />
                              {isHindi ? "और शॉपिंग करें" : "Continue Shopping"}
                           </Link>
                        </div>

                        {/* Order Summary */}
                        <aside className="rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-6 sm:p-7 lg:sticky lg:top-28">
                           <h2 className="font-serif text-2xl text-[#29251F]">
                              {isHindi ? "ऑर्डर समरी" : "Order Summary"}
                           </h2>

                           {/* Free Shipping Progress */}
                           <div className="mt-6 rounded-xl bg-white p-4">
                              {remainingForFreeShipping > 0 ? (
                                 <p className="text-xs leading-5 text-[#625A50]">
                                    {isHindi
                                       ? `फ्री शिपिंग के लिए ${formatPrice(remainingForFreeShipping)} और खरीदें।`
                                       : `Add ${formatPrice(remainingForFreeShipping)} more for free shipping.`}
                                 </p>
                              ) : (
                                 <p className="text-xs font-semibold text-green-700">
                                    {isHindi
                                       ? "बधाई हो! आपको फ्री शिपिंग मिलेगी।"
                                       : "Congratulations! You unlocked free shipping."}
                                 </p>
                              )}

                              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EAE1D3]">
                                 <div
                                    className="h-full rounded-full bg-[#B18A58] transition-all duration-300"
                                    style={{ width: `${shippingProgress}%` }}
                                 />
                              </div>
                           </div>

                           <div className="mt-7 space-y-4">
                              <div className="flex justify-between text-sm">
                                 <span className="text-[#827A70]">
                                    {isHindi ? "सबटोटल" : "Subtotal"}
                                 </span>
                                 <span className="font-semibold text-[#29251F]">
                                    {formatPrice(subtotal)}
                                 </span>
                              </div>

                              <div className="flex justify-between text-sm">
                                 <span className="text-[#827A70]">
                                    {isHindi ? "शिपिंग" : "Shipping"}
                                 </span>
                                 <span
                                    className={`font-semibold ${shipping === 0
                                          ? "text-green-700"
                                          : "text-[#29251F]"
                                       }`}
                                 >
                                    {shipping === 0
                                       ? isHindi
                                          ? "फ्री"
                                          : "FREE"
                                       : formatPrice(shipping)}
                                 </span>
                              </div>

                              <div className="border-t border-[#D9CDBB] pt-5">
                                 <div className="flex items-center justify-between">
                                    <span className="font-serif text-xl text-[#29251F]">
                                       {isHindi ? "कुल राशि" : "Total"}
                                    </span>

                                    <span className="font-serif text-2xl font-bold text-[#B18A58]">
                                       {formatPrice(total)}
                                    </span>
                                 </div>
                              </div>
                           </div>

                           <Link to="/checkout" className="mt-7 block">
                              <Button
                                 variant="primary"
                                 size="lg"
                                 fullWidth
                                 rightIcon={<ArrowRight size={18} />}
                              >
                                 {isHindi ? "चेकआउट करें" : "Proceed to Checkout"}
                              </Button>
                           </Link>

                           <div className="mt-6 space-y-3 border-t border-[#D9CDBB] pt-5">
                              <div className="flex items-center gap-2 text-xs text-[#827A70]">
                                 <Truck size={16} className="text-[#B18A58]" />
                                 {isHindi
                                    ? "डिलीवरी की जानकारी चेकआउट पर मिलेगी।"
                                    : "Delivery details available at checkout."}
                              </div>

                              <div className="flex items-center gap-2 text-xs text-[#827A70]">
                                 <ShieldCheck
                                    size={16}
                                    className="text-[#B18A58]"
                                 />
                                 {isHindi
                                    ? "सुरक्षित शॉपिंग अनुभव"
                                    : "Secure shopping experience"}
                              </div>
                           </div>
                        </aside>
                     </div>
                  )}
               </div>
            </section>
         </main>

         <Footer />
      </div>
   );
};

export default Cart;
