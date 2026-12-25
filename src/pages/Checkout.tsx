
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
   ArrowLeft,
   ArrowRight,
   CheckCircle2,
   CreditCard,
   MapPin,
   Package,
   ShieldCheck,
   Truck,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";

import { useCart } from "../hooks/useCart";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

type PaymentMethod = "cod" | "online";

const Checkout = () => {
   const { isHindi } = useLanguage();
   const navigate = useNavigate();

   const { items, subtotal, shipping, total, clearCart, isCartEmpty } =
      useCart();

   const [paymentMethod, setPaymentMethod] =
      useState<PaymentMethod>("cod");

   const [orderPlaced, setOrderPlaced] = useState(false);
   const [orderNumber, setOrderNumber] = useState("");

   const [form, setForm] = useState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "Rajasthan",
      pincode: "",
      landmark: "",
   });

   const [errors, setErrors] = useState<Record<string, string>>({});

   const updateField = (
      field: keyof typeof form,
      value: string
   ) => {
      setForm((previous) => ({
         ...previous,
         [field]: value,
      }));

      setErrors((previous) => ({
         ...previous,
         [field]: "",
      }));
   };

   const validateForm = () => {
      const newErrors: Record<string, string> = {};

      if (!form.firstName.trim()) {
         newErrors.firstName = isHindi
            ? "पहला नाम जरूरी है"
            : "First name is required";
      }

      if (!form.lastName.trim()) {
         newErrors.lastName = isHindi
            ? "अंतिम नाम जरूरी है"
            : "Last name is required";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
         newErrors.email = isHindi
            ? "सही ईमेल दर्ज करें"
            : "Enter a valid email";
      }

      if (!/^[6-9]\d{9}$/.test(form.phone)) {
         newErrors.phone = isHindi
            ? "सही 10 अंकों का मोबाइल नंबर दर्ज करें"
            : "Enter a valid 10-digit Indian mobile number";
      }

      if (!form.address.trim()) {
         newErrors.address = isHindi
            ? "पूरा पता दर्ज करें"
            : "Address is required";
      }

      if (!form.city.trim()) {
         newErrors.city = isHindi
            ? "शहर दर्ज करें"
            : "City is required";
      }

      if (!/^\d{6}$/.test(form.pincode)) {
         newErrors.pincode = isHindi
            ? "सही 6 अंकों का पिनकोड दर्ज करें"
            : "Enter a valid 6-digit PIN code";
      }

      setErrors(newErrors);

      return Object.keys(newErrors).length === 0;
   };

   const handlePlaceOrder = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!validateForm()) return;
      if (isCartEmpty) return;

      const generatedOrderNumber =
         "SC" + Date.now().toString().slice(-8);

      const demoOrder = {
         orderNumber: generatedOrderNumber,
         customer: form,
         paymentMethod,
         items,
         subtotal,
         shipping,
         total,
         createdAt: new Date().toISOString(),
      };

      // Demo only: store order locally in browser.
      const existingOrders = JSON.parse(
         localStorage.getItem("shop-clouth-demo-orders") || "[]"
      );

      localStorage.setItem(
         "shop-clouth-demo-orders",
         JSON.stringify([...existingOrders, demoOrder])
      );

      setOrderNumber(generatedOrderNumber);
      setOrderPlaced(true);
      clearCart();
   };

   const inputClass = (field: keyof typeof form) =>
      `mt-2 w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-[#29251F] outline-none transition placeholder:text-[#A49A8D] focus:border-[#B18A58] ${errors[field] ? "border-red-400" : "border-[#E5DBCD]"
      }`;

   if (orderPlaced) {
      return (
         <div className="min-h-screen bg-[#FCFAF6]">
            <Navbar />

            <main className="container mx-auto px-5 py-20">
               <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mx-auto max-w-xl rounded-3xl border border-[#E5DBCD] bg-white px-7 py-12 text-center shadow-sm sm:px-12"
               >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                     <CheckCircle2 size={43} />
                  </div>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
                     {isHindi ? "ऑर्डर सफल" : "ORDER SUCCESSFUL"}
                  </p>

                  <h1 className="mt-3 font-serif text-3xl text-[#29251F] sm:text-4xl">
                     {isHindi
                        ? "आपका ऑर्डर मिल गया!"
                        : "Thank You For Your Order!"}
                  </h1>

                  <p className="mt-4 text-sm leading-7 text-[#827A70]">
                     {isHindi
                        ? "आपका डेमो ऑर्डर सफलतापूर्वक बनाया गया है।"
                        : "Your demo order has been created successfully."}
                  </p>

                  <div className="mt-8 rounded-xl bg-[#F7F1E7] p-5">
                     <p className="text-xs text-[#827A70]">
                        {isHindi ? "ऑर्डर नंबर" : "Order Number"}
                     </p>
                     <p className="mt-2 font-serif text-2xl font-bold text-[#B18A58]">
                        {orderNumber}
                     </p>
                  </div>

                  <p className="mt-5 text-xs text-[#827A70]">
                     {isHindi
                        ? "यह केवल फ्रंटएंड डेमो ऑर्डर है। कोई वास्तविक पेमेंट या डिलीवरी शुरू नहीं हुई है।"
                        : "This is a frontend demo order. No real payment or delivery has been initiated."}
                  </p>

                  <Link to="/shop" className="mt-8 block">
                     <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        rightIcon={<ArrowRight size={18} />}
                     >
                        {isHindi ? "शॉपिंग जारी रखें" : "Continue Shopping"}
                     </Button>
                  </Link>
               </motion.div>
            </main>

            <Footer />
         </div>
      );
   }

   if (isCartEmpty) {
      return (
         <div className="min-h-screen bg-[#FCFAF6]">
            <Navbar />

            <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
               <Package size={45} className="mb-5 text-[#B18A58]" />

               <h1 className="font-serif text-3xl text-[#29251F]">
                  {isHindi ? "आपका कार्ट खाली है" : "Your Cart is Empty"}
               </h1>

               <Link to="/shop" className="btn-primary mt-7">
                  {isHindi ? "शॉपिंग करें" : "Explore Products"}
               </Link>
            </div>

            <Footer />
         </div>
      );
   }

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            <section className="bg-[#29251F] px-5 py-12 text-center text-white">
               <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77F]">
                  {isHindi ? "लगभग पूरा हुआ" : "ALMOST THERE"}
               </p>

               <h1 className="font-serif text-4xl sm:text-5xl">
                  {isHindi ? "चेकआउट" : "Checkout"}
               </h1>

               <p className="mt-3 text-sm text-[#D4C9B9]">
                  {isHindi
                     ? "अपनी डिलीवरी जानकारी भरें।"
                     : "Complete your details to place your order."}
               </p>
            </section>

            <section className="section-padding">
               <div className="container mx-auto">
                  <Link
                     to="/cart"
                     className="mb-8 inline-flex items-center gap-2 text-sm text-[#827A70] hover:text-[#B18A58]"
                  >
                     <ArrowLeft size={16} />
                     {isHindi ? "कार्ट पर वापस जाएं" : "Back to Cart"}
                  </Link>

                  <form
                     onSubmit={handlePlaceOrder}
                     className="grid items-start gap-10 lg:grid-cols-[1.4fr_0.8fr]"
                  >
                     {/* Customer Information */}
                     <div className="space-y-8">
                        <div className="rounded-2xl border border-[#E5DBCD] bg-white p-6 sm:p-8">
                           <div className="mb-7 flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F1E7] text-[#B18A58]">
                                 <MapPin size={20} />
                              </div>

                              <div>
                                 <h2 className="font-serif text-2xl text-[#29251F]">
                                    {isHindi ? "डिलीवरी जानकारी" : "Delivery Details"}
                                 </h2>
                                 <p className="mt-1 text-xs text-[#827A70]">
                                    {isHindi
                                       ? "अपना सही पता दर्ज करें"
                                       : "Enter your delivery information"}
                                 </p>
                              </div>
                           </div>

                           <div className="grid gap-5 sm:grid-cols-2">
                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "पहला नाम" : "First Name"} *
                                 </label>
                                 <input
                                    value={form.firstName}
                                    onChange={(e) =>
                                       updateField("firstName", e.target.value)
                                    }
                                    className={inputClass("firstName")}
                                    placeholder="Ram"
                                 />
                                 {errors.firstName && (
                                    <p className="mt-1 text-xs text-red-500">
                                       {errors.firstName}
                                    </p>
                                 )}
                              </div>

                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "अंतिम नाम" : "Last Name"} *
                                 </label>
                                 <input
                                    value={form.lastName}
                                    onChange={(e) =>
                                       updateField("lastName", e.target.value)
                                    }
                                    className={inputClass("lastName")}
                                    placeholder="Sharma"
                                 />
                                 {errors.lastName && (
                                    <p className="mt-1 text-xs text-red-500">
                                       {errors.lastName}
                                    </p>
                                 )}
                              </div>

                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    Email *
                                 </label>
                                 <input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) =>
                                       updateField("email", e.target.value)
                                    }
                                    className={inputClass("email")}
                                    placeholder="you@example.com"
                                 />
                                 {errors.email && (
                                    <p className="mt-1 text-xs text-red-500">
                                       {errors.email}
                                    </p>
                                 )}
                              </div>

                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "मोबाइल नंबर" : "Phone Number"} *
                                 </label>
                                 <input
                                    type="tel"
                                    maxLength={10}
                                    value={form.phone}
                                    onChange={(e) =>
                                       updateField(
                                          "phone",
                                          e.target.value.replace(/\D/g, "")
                                       )
                                    }
                                    className={inputClass("phone")}
                                    placeholder="9876543210"
                                 />
                                 {errors.phone && (
                                    <p className="mt-1 text-xs text-red-500">
                                       {errors.phone}
                                    </p>
                                 )}
                              </div>
                           </div>

                           <div className="mt-5">
                              <label className="text-sm font-semibold text-[#29251F]">
                                 {isHindi ? "पूरा पता" : "Full Address"} *
                              </label>
                              <textarea
                                 rows={3}
                                 value={form.address}
                                 onChange={(e) =>
                                    updateField("address", e.target.value)
                                 }
                                 className={inputClass("address")}
                                 placeholder="House number, street, area..."
                              />
                              {errors.address && (
                                 <p className="mt-1 text-xs text-red-500">
                                    {errors.address}
                                 </p>
                              )}
                           </div>

                           <div className="mt-5 grid gap-5 sm:grid-cols-2">
                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "शहर" : "City"} *
                                 </label>
                                 <input
                                    value={form.city}
                                    onChange={(e) =>
                                       updateField("city", e.target.value)
                                    }
                                    className={inputClass("city")}
                                    placeholder="Jodhpur"
                                 />
                                 {errors.city && (
                                    <p className="mt-1 text-xs text-red-500">
                                       {errors.city}
                                    </p>
                                 )}
                              </div>

                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "राज्य" : "State"}
                                 </label>
                                 <input
                                    value={form.state}
                                    onChange={(e) =>
                                       updateField("state", e.target.value)
                                    }
                                    className={inputClass("state")}
                                 />
                              </div>

                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "पिनकोड" : "PIN Code"} *
                                 </label>
                                 <input
                                    maxLength={6}
                                    value={form.pincode}
                                    onChange={(e) =>
                                       updateField(
                                          "pincode",
                                          e.target.value.replace(/\D/g, "")
                                       )
                                    }
                                    className={inputClass("pincode")}
                                    placeholder="342001"
                                 />
                                 {errors.pincode && (
                                    <p className="mt-1 text-xs text-red-500">
                                       {errors.pincode}
                                    </p>
                                 )}
                              </div>

                              <div>
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "लैंडमार्क" : "Landmark"}
                                 </label>
                                 <input
                                    value={form.landmark}
                                    onChange={(e) =>
                                       updateField("landmark", e.target.value)
                                    }
                                    className={inputClass("landmark")}
                                    placeholder="Near..."
                                 />
                              </div>
                           </div>
                        </div>

                        {/* Payment Method */}
                        <div className="rounded-2xl border border-[#E5DBCD] bg-white p-6 sm:p-8">
                           <div className="mb-7 flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F1E7] text-[#B18A58]">
                                 <CreditCard size={20} />
                              </div>

                              <div>
                                 <h2 className="font-serif text-2xl text-[#29251F]">
                                    {isHindi ? "पेमेंट मेथड" : "Payment Method"}
                                 </h2>
                                 <p className="mt-1 text-xs text-[#827A70]">
                                    {isHindi
                                       ? "पेमेंट का तरीका चुनें"
                                       : "Choose how you want to pay"}
                                 </p>
                              </div>
                           </div>

                           <div className="space-y-3">
                              <button
                                 type="button"
                                 onClick={() => setPaymentMethod("cod")}
                                 className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${paymentMethod === "cod"
                                       ? "border-[#B18A58] bg-[#F7F1E7]"
                                       : "border-[#E5DBCD] hover:border-[#B18A58]"
                                    }`}
                              >
                                 <Package size={23} className="text-[#B18A58]" />

                                 <div className="flex-1">
                                    <p className="text-sm font-semibold text-[#29251F]">
                                       {isHindi
                                          ? "कैश ऑन डिलीवरी"
                                          : "Cash on Delivery"}
                                    </p>
                                    <p className="mt-1 text-xs text-[#827A70]">
                                       {isHindi
                                          ? "डिलीवरी के समय भुगतान करें"
                                          : "Pay when your order arrives"}
                                    </p>
                                 </div>

                                 <div
                                    className={`h-5 w-5 rounded-full border-2 ${paymentMethod === "cod"
                                          ? "border-[#B18A58] bg-[#B18A58]"
                                          : "border-[#D4C9B9]"
                                       }`}
                                 />
                              </button>

                              <button
                                 type="button"
                                 onClick={() => setPaymentMethod("online")}
                                 className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${paymentMethod === "online"
                                       ? "border-[#B18A58] bg-[#F7F1E7]"
                                       : "border-[#E5DBCD] hover:border-[#B18A58]"
                                    }`}
                              >
                                 <CreditCard
                                    size={23}
                                    className="text-[#B18A58]"
                                 />

                                 <div className="flex-1">
                                    <p className="text-sm font-semibold text-[#29251F]">
                                       {isHindi
                                          ? "ऑनलाइन पेमेंट"
                                          : "Online Payment"}
                                    </p>
                                    <p className="mt-1 text-xs text-[#827A70]">
                                       {isHindi
                                          ? "डेमो विकल्प, वास्तविक पेमेंट उपलब्ध नहीं"
                                          : "Demo option, real payment unavailable"}
                                    </p>
                                 </div>

                                 <div
                                    className={`h-5 w-5 rounded-full border-2 ${paymentMethod === "online"
                                          ? "border-[#B18A58] bg-[#B18A58]"
                                          : "border-[#D4C9B9]"
                                       }`}
                                 />
                              </button>
                           </div>

                           {paymentMethod === "online" && (
                              <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                                 {isHindi
                                    ? "यह केवल डेमो विकल्प है। कोई वास्तविक पेमेंट गेटवे कनेक्ट नहीं है।"
                                    : "This is a demo option only. No real payment gateway is connected."}
                              </p>
                           )}
                        </div>
                     </div>

                     {/* Order Summary */}
                     <aside className="rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-6 lg:sticky lg:top-28">
                        <h2 className="font-serif text-2xl text-[#29251F]">
                           {isHindi ? "आपका ऑर्डर" : "Your Order"}
                        </h2>

                        <div className="mt-6 max-h-64 space-y-4 overflow-y-auto">
                           {items.map((item) => (
                              <div
                                 key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                                 className="flex gap-3"
                              >
                                 <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="h-16 w-14 rounded-lg object-cover"
                                 />

                                 <div className="min-w-0 flex-1">
                                    <p className="line-clamp-1 text-sm font-semibold text-[#29251F]">
                                       {isHindi
                                          ? item.product.hindiName
                                          : item.product.name}
                                    </p>
                                    <p className="mt-1 text-xs text-[#827A70]">
                                       {item.selectedSize} · {item.quantity}x
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-[#B18A58]">
                                       {formatPrice(
                                          item.product.price * item.quantity
                                       )}
                                    </p>
                                 </div>
                              </div>
                           ))}
                        </div>

                        <div className="mt-6 space-y-4 border-t border-[#D9CDBB] pt-5">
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
                              <span className="font-semibold text-[#29251F]">
                                 {shipping === 0
                                    ? isHindi
                                       ? "फ्री"
                                       : "FREE"
                                    : formatPrice(shipping)}
                              </span>
                           </div>

                           <div className="flex justify-between border-t border-[#D9CDBB] pt-5">
                              <span className="font-serif text-xl text-[#29251F]">
                                 {isHindi ? "कुल" : "Total"}
                              </span>
                              <span className="font-serif text-2xl font-bold text-[#B18A58]">
                                 {formatPrice(total)}
                              </span>
                           </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2 text-xs text-[#827A70]">
                           <ShieldCheck size={17} className="text-[#B18A58]" />
                           {isHindi
                              ? "आपकी जानकारी इस डेमो में स्थानीय रूप से सेव होगी।"
                              : "Your demo order is stored locally in this browser."}
                        </div>

                        <div className="mt-6">
                           <Button
                              type="submit"
                              variant="primary"
                              size="lg"
                              fullWidth
                              rightIcon={<ArrowRight size={18} />}
                           >
                              {isHindi ? "ऑर्डर प्लेस करें" : "Place Demo Order"}
                           </Button>
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#827A70]">
                           <Truck size={15} />
                           {isHindi
                              ? "डेमो चेकआउट अनुभव"
                              : "Demo checkout experience"}
                        </div>
                     </aside>
                  </form>
               </div>
            </section>
         </main>

         <Footer />
      </div>
   );
};

export default Checkout;
