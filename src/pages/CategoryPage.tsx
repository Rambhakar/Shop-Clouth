
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/products/ProductCard";
import Button from "../components/common/Button";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";

type CategoryKey = "men" | "women" | "kids";

const categoryContent: Record<
   CategoryKey,
   {
      title: string;
      hindiTitle: string;
      subtitle: string;
      hindiSubtitle: string;
      description: string;
      hindiDescription: string;
      image: string;
      category: "Men" | "Women" | "Kids";
   }
> = {
   men: {
      title: "Men's Collection",
      hindiTitle: "पुरुषों का कलेक्शन",
      subtitle: "STYLE THAT DEFINES YOU",
      hindiSubtitle: "आपकी पहचान, आपका स्टाइल",
      description:
         "Discover everyday essentials and timeless styles made for modern men.",
      hindiDescription:
         "आधुनिक पुरुषों के लिए शानदार रोज़मर्रा के कपड़े और बेहतरीन स्टाइल खोजें।",
      image:
         "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=85",
      category: "Men",
   },
   women: {
      title: "Women's Collection",
      hindiTitle: "महिलाओं का कलेक्शन",
      subtitle: "ELEGANCE IN EVERY DETAIL",
      hindiSubtitle: "हर अंदाज़ में खूबसूरती",
      description:
         "Explore elegant outfits and contemporary fashion designed to express your individuality.",
      hindiDescription:
         "आपकी खूबसूरती और अलग पहचान को दर्शाने वाले शानदार आउटफिट्स खोजें।",
      image:
         "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85",
      category: "Women",
   },
   kids: {
      title: "Kids' Collection",
      hindiTitle: "बच्चों का कलेक्शन",
      subtitle: "LITTLE STYLES, BIG SMILES",
      hindiSubtitle: "नन्हे स्टाइल, बड़ी मुस्कान",
      description:
         "Comfortable, playful and adorable styles for your little ones.",
      hindiDescription:
         "आपके नन्हे-मुन्नों के लिए आरामदायक, प्यारे और शानदार कपड़े।",
      image:
         "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=1800&q=85",
      category: "Kids",
   },
};

export default function CategoryPage() {
   const { slug } = useParams<{ slug: string }>();
   const { isHindi } = useLanguage();

   const [sortBy, setSortBy] = useState("featured");
   const [showFilters, setShowFilters] = useState(false);
   const [maxPrice, setMaxPrice] = useState(10000);

   const categoryKey = slug?.toLowerCase() as CategoryKey;
   const category = categoryContent[categoryKey];

   const categoryProducts = useMemo(() => {
      if (!category) return [];

      let result = products.filter(
         (product) => product.category === category.category
      );

      result = result.filter((product) => product.price <= maxPrice);

      if (sortBy === "price-low") {
         result = [...result].sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-high") {
         result = [...result].sort((a, b) => b.price - a.price);
      } else if (sortBy === "rating") {
         result = [...result].sort((a, b) => b.rating - a.rating);
      } else if (sortBy === "newest") {
         result = [...result].sort(
            (a, b) => Number(b.isNew) - Number(a.isNew)
         );
      }

      return result;
   }, [category, maxPrice, sortBy]);

   if (!category) {
      return (
         <>
            <Navbar />
            <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FCFAF6] px-5 text-center">
               <h1 className="font-serif text-4xl text-[#29251F]">
                  {isHindi ? "कैटेगरी नहीं मिली" : "Category Not Found"}
               </h1>
               <p className="mt-4 text-sm text-[#827A70]">
                  {isHindi
                     ? "कृपया दूसरी कैटेगरी चुनें।"
                     : "Please select another category."}
               </p>
               <Button className="mt-7" onClick={() => (window.location.href = "/shop")}>
                  {isHindi ? "सभी प्रोडक्ट देखें" : "Explore All Products"}
               </Button>
            </main>
            <Footer />
         </>
      );
   }

   return (
      <>
         <Navbar />

         <main className="min-h-screen bg-[#FCFAF6] text-[#29251F]">
            {/* Category Hero */}
            <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#29251F] md:min-h-[500px]">
               <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-45"
               />

               <div className="absolute inset-0 bg-gradient-to-r from-[#171411]/90 via-[#171411]/55 to-transparent" />

               <div className="container relative z-10 mx-auto px-5 py-20">
                  <motion.div
                     initial={{ opacity: 0, y: 25 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.7 }}
                     className="max-w-2xl text-white"
                  >
                     <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9B77F]">
                        {isHindi ? category.hindiSubtitle : category.subtitle}
                     </span>

                     <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
                        {isHindi ? category.hindiTitle : category.title}
                     </h1>

                     <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 md:text-base">
                        {isHindi ? category.hindiDescription : category.description}
                     </p>

                     <a
                        href="#category-products"
                        className="mt-8 inline-flex items-center gap-3 bg-[#B18A58] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#987344]"
                     >
                        {isHindi ? "कलेक्शन देखें" : "Explore Collection"}
                        <ArrowRight size={17} />
                     </a>
                  </motion.div>
               </div>
            </section>

            {/* Products */}
            <section
               id="category-products"
               className="container mx-auto px-5 py-16 md:py-20"
            >
               <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <div>
                     <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18A58]">
                        {isHindi ? "आपके लिए चुना गया" : "CURATED FOR YOU"}
                     </span>

                     <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                        {isHindi ? category.hindiTitle : category.title}
                     </h2>

                     <p className="mt-2 text-sm text-[#827A70]">
                        {categoryProducts.length}{" "}
                        {isHindi ? "प्रोडक्ट उपलब्ध" : "products available"}
                     </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                     <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 border border-[#E5DBCD] bg-white px-4 py-3 text-sm transition hover:border-[#B18A58]"
                     >
                        <SlidersHorizontal size={16} />
                        {isHindi ? "फिल्टर" : "Filters"}
                     </button>

                     <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border border-[#E5DBCD] bg-white px-4 py-3 text-sm outline-none focus:border-[#B18A58]"
                        aria-label={isHindi ? "प्रोडक्ट क्रम" : "Sort products"}
                     >
                        <option value="featured">
                           {isHindi ? "फीचर्ड" : "Featured"}
                        </option>
                        <option value="newest">
                           {isHindi ? "नए प्रोडक्ट" : "Newest"}
                        </option>
                        <option value="price-low">
                           {isHindi ? "कम कीमत पहले" : "Price: Low to High"}
                        </option>
                        <option value="price-high">
                           {isHindi ? "ज्यादा कीमत पहले" : "Price: High to Low"}
                        </option>
                        <option value="rating">
                           {isHindi ? "सबसे अच्छी रेटिंग" : "Top Rated"}
                        </option>
                     </select>
                  </div>
               </div>

               {showFilters && (
                  <div className="mb-8 border border-[#E5DBCD] bg-white p-6">
                     <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                           <label className="text-sm font-semibold">
                              {isHindi ? "अधिकतम कीमत" : "Maximum Price"}
                           </label>
                           <p className="mt-1 text-sm text-[#827A70]">
                              ₹{maxPrice.toLocaleString("en-IN")}
                           </p>
                        </div>

                        <input
                           type="range"
                           min="500"
                           max="10000"
                           step="500"
                           value={maxPrice}
                           onChange={(e) => setMaxPrice(Number(e.target.value))}
                           className="w-full accent-[#B18A58] sm:max-w-xs"
                           aria-label="Maximum product price"
                        />

                        <button
                           onClick={() => setMaxPrice(10000)}
                           className="text-sm font-semibold text-[#B18A58] underline"
                        >
                           {isHindi ? "रीसेट करें" : "Reset"}
                        </button>
                     </div>
                  </div>
               )}

               {categoryProducts.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                     {categoryProducts.map((product, index) => (
                        <motion.div
                           key={product.id}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ delay: Math.min(index * 0.05, 0.3) }}
                        >
                           <ProductCard product={product} />
                        </motion.div>
                     ))}
                  </div>
               ) : (
                  <div className="border border-dashed border-[#E5DBCD] py-20 text-center">
                     <h3 className="font-serif text-2xl">
                        {isHindi ? "कोई प्रोडक्ट नहीं मिला" : "No Products Found"}
                     </h3>
                     <p className="mt-3 text-sm text-[#827A70]">
                        {isHindi
                           ? "कीमत का फिल्टर बदलकर दोबारा देखें।"
                           : "Try adjusting your price filter."}
                     </p>
                     <Button
                        className="mt-6"
                        onClick={() => setMaxPrice(10000)}
                     >
                        {isHindi ? "फिल्टर हटाएं" : "Clear Filters"}
                     </Button>
                  </div>
               )}
            </section>
         </main>

         <Footer />
      </>
   );
}
