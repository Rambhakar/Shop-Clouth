
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";

export default function Kids() {
   const { isHindi } = useLanguage();

   const kidsProducts = products.filter(
      (product) => product.category === "Kids"
   );

   return (
      <>
         <Navbar />

         <main className="min-h-screen bg-[#FCFAF6]">
            {/* HERO */}
            <section className="relative overflow-hidden bg-[#29251F]">
               <div className="absolute inset-0">
                  <img
                     src="https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=2000&q=85"
                     alt="Kids fashion collection"
                     className="h-full w-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#29251F] via-[#29251F]/70 to-transparent" />
               </div>

               <div className="container relative mx-auto flex min-h-[480px] items-center px-5 py-20">
                  <motion.div
                     initial={{ opacity: 0, y: 35 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8 }}
                     className="max-w-2xl text-white"
                  >
                     <div className="mb-6 flex items-center gap-2 text-sm font-semibold tracking-[4px] text-[#D8B47D]">
                        <Sparkles size={18} />
                        LITTLE STYLE, BIG SMILES
                     </div>

                     <h1 className="font-serif text-5xl leading-tight md:text-7xl">
                        {isHindi
                           ? "नन्हे कदम, बड़े स्टाइल"
                           : "Little Looks, Big Smiles"}
                     </h1>

                     <p className="mt-6 max-w-lg text-base leading-7 text-white/75 md:text-lg">
                        {isHindi
                           ? "बच्चों के लिए प्यारे, आरामदायक और ट्रेंडी कपड़ों का शानदार कलेक्शन।"
                           : "Discover adorable, comfortable and playful outfits made for every little adventure."}
                     </p>

                     <Link
                        to="/shop"
                        className="mt-9 inline-flex items-center gap-3 bg-[#B18A58] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#967044]"
                     >
                        {isHindi ? "कलेक्शन देखें" : "Explore Collection"}
                        <ArrowRight size={18} />
                     </Link>
                  </motion.div>
               </div>
            </section>

            {/* INTRO */}
            <section className="container mx-auto px-5 pb-8 pt-16">
               <div className="mx-auto max-w-2xl text-center">
                  <p className="mb-3 text-xs font-bold tracking-[4px] text-[#B18A58]">
                     MADE FOR LITTLE MOMENTS
                  </p>

                  <h2 className="font-serif text-3xl text-[#29251F] md:text-5xl">
                     {isHindi ? "बच्चों का कलेक्शन" : "The Kids Collection"}
                  </h2>

                  <p className="mt-5 text-sm leading-7 text-[#827A70] md:text-base">
                     {isHindi
                        ? "खेलने, घूमने और हर खास पल के लिए बच्चों के पसंदीदा आउटफिट।"
                        : "Comfort meets cuteness in outfits designed for play, discovery and everyday adventures."}
                  </p>
               </div>
            </section>

            {/* HIGHLIGHTS */}
            <section className="container mx-auto px-5 py-10">
               <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                     {
                        title: "Super Comfortable",
                        hindi: "बेहद आरामदायक",
                        desc: "Comfort for all-day play",
                        icon: "♡",
                     },
                     {
                        title: "Playful Designs",
                        hindi: "प्यारे डिजाइन",
                        desc: "Made for happy moments",
                        icon: "✦",
                     },
                     {
                        title: "Everyday Essentials",
                        hindi: "रोज़मर्रा के कपड़े",
                        desc: "Style for little adventures",
                        icon: "✧",
                     },
                  ].map((item, index) => (
                     <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.12 }}
                        className="border border-[#E5DBCD] bg-white px-6 py-8 text-center"
                     >
                        <span className="text-3xl text-[#B18A58]">{item.icon}</span>

                        <h3 className="mt-4 font-serif text-xl text-[#29251F]">
                           {isHindi ? item.hindi : item.title}
                        </h3>

                        <p className="mt-2 text-sm text-[#827A70]">{item.desc}</p>
                     </motion.div>
                  ))}
               </div>
            </section>

            {/* PRODUCTS */}
            <section className="container mx-auto px-5 pb-20 pt-10">
               <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                  <div>
                     <p className="mb-2 text-xs font-bold tracking-[3px] text-[#B18A58]">
                        LITTLE FASHION STARS
                     </p>

                     <h2 className="font-serif text-3xl text-[#29251F] md:text-4xl">
                        {isHindi ? "बच्चों के पसंदीदा" : "Shop Kids Fashion"}
                     </h2>

                     <p className="mt-2 text-sm text-[#827A70]">
                        {kidsProducts.length}{" "}
                        {isHindi ? "प्रोडक्ट उपलब्ध हैं" : "products available"}
                     </p>
                  </div>

                  <Link
                     to="/shop"
                     className="flex items-center gap-2 border-b border-[#B18A58] pb-1 text-sm font-semibold text-[#29251F] transition hover:text-[#B18A58]"
                  >
                     {isHindi ? "सभी देखें" : "View All"}
                     <ArrowRight size={16} />
                  </Link>
               </div>

               {kidsProducts.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
                     {kidsProducts.map((product, index) => (
                        <motion.div
                           key={product.id}
                           initial={{ opacity: 0, y: 25 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.45, delay: index * 0.08 }}
                        >
                           <ProductCard product={product} />
                        </motion.div>
                     ))}
                  </div>
               ) : (
                  <div className="py-20 text-center">
                     <Star className="mx-auto mb-4 text-[#B18A58]" size={35} />

                     <p className="text-[#827A70]">
                        {isHindi
                           ? "अभी कोई प्रोडक्ट उपलब्ध नहीं है।"
                           : "No products available right now."}
                     </p>
                  </div>
               )}
            </section>

            {/* BOTTOM BANNER */}
            <section className="bg-[#EAE1D3] px-5 py-16 text-center">
               <p className="mb-3 text-xs font-bold tracking-[4px] text-[#B18A58]">
                  HAPPY LITTLE WARDROBES
               </p>

               <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight text-[#29251F] md:text-5xl">
                  {isHindi
                     ? "हर दिन हो थोड़ा और खास।"
                     : "Every Little Day Deserves a Lovely Look."}
               </h2>

               <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#827A70]">
                  {isHindi
                     ? "Shop Clouth के साथ बच्चों के लिए चुनें उनका अगला पसंदीदा आउटफिट।"
                     : "Find adorable outfits for every little adventure at Shop Clouth."}
               </p>

               <Link
                  to="/shop"
                  className="mt-8 inline-flex items-center gap-3 bg-[#29251F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#B18A58]"
               >
                  {isHindi ? "अभी खरीदें" : "Shop Now"}
                  <ArrowRight size={18} />
               </Link>
            </section>
         </main>

         <Footer />
      </>
   );
}
