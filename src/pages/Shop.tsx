
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
   ArrowDownWideNarrow,
   ArrowRight,
   Search,
   SlidersHorizontal,
   X,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";

type CategoryFilter = "All" | "Men" | "Women" | "Kids";

const Shop = () => {
   const { isHindi } = useLanguage();
   const [searchParams, setSearchParams] = useSearchParams();

   const [search, setSearch] = useState(
      searchParams.get("search") || ""
   );

   const [category, setCategory] = useState<CategoryFilter>("All");
   const [sortBy, setSortBy] = useState("featured");
   const [maxPrice, setMaxPrice] = useState(10000);
   const [showFilters, setShowFilters] = useState(false);

   const categories: CategoryFilter[] = [
      "All",
      "Men",
      "Women",
      "Kids",
   ];

   const filteredProducts = useMemo(() => {
      let result = [...products];

      if (category !== "All") {
         result = result.filter(
            (product) => product.category === category
         );
      }

      if (search.trim()) {
         const query = search.toLowerCase();

         result = result.filter(
            (product) =>
               product.name.toLowerCase().includes(query) ||
               product.hindiName.toLowerCase().includes(query) ||
               product.description.toLowerCase().includes(query)
         );
      }

      result = result.filter(
         (product) => product.price <= maxPrice
      );

      if (sortBy === "price-low") {
         result.sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-high") {
         result.sort((a, b) => b.price - a.price);
      } else if (sortBy === "newest") {
         result.sort(
            (a, b) => Number(b.isNew) - Number(a.isNew)
         );
      } else if (sortBy === "rating") {
         result.sort((a, b) => b.rating - a.rating);
      }

      return result;
   }, [category, search, sortBy, maxPrice]);

   const handleSearch = (value: string) => {
      setSearch(value);
      setSearchParams(value ? { search: value } : {});
   };

   const clearFilters = () => {
      setSearch("");
      setCategory("All");
      setSortBy("featured");
      setMaxPrice(10000);
      setSearchParams({});
   };

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            {/* Shop Hero */}
            <section className="relative overflow-hidden bg-[#29251F] px-5 py-16 text-center text-white sm:py-20">
               <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#B18A58]/30" />

               <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative mx-auto max-w-2xl"
               >
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9B77F]">
                     {isHindi ? "अपना स्टाइल खोजें" : "Discover Your Style"}
                  </p>

                  <h1 className="font-serif text-4xl sm:text-6xl">
                     {isHindi ? "हमारा कलेक्शन" : "The Collection"}
                  </h1>

                  <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#D4C9B9]">
                     {isHindi
                        ? "हर मौके के लिए खूबसूरत और स्टाइलिश फैशन कलेक्शन।"
                        : "Explore thoughtfully selected styles for every mood, moment and occasion."}
                  </p>

                  <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#BEB2A2]">
                     <Link to="/" className="hover:text-white">
                        {isHindi ? "होम" : "Home"}
                     </Link>
                     <span>/</span>
                     <span className="text-[#D9B77F]">
                        {isHindi ? "शॉप" : "Shop"}
                     </span>
                  </div>
               </motion.div>
            </section>

            {/* Shop Content */}
            <section className="section-padding">
               <div className="container mx-auto">
                  {/* Search and Filter Bar */}
                  <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                     <div className="relative w-full lg:max-w-md">
                        <Search
                           size={19}
                           className="absolute left-4 top-1/2 -translate-y-1/2 text-[#827A70]"
                        />

                        <input
                           type="search"
                           value={search}
                           onChange={(event) =>
                              handleSearch(event.target.value)
                           }
                           placeholder={
                              isHindi
                                 ? "प्रोडक्ट खोजें..."
                                 : "Search products..."
                           }
                           className="w-full rounded-full border border-[#E5DBCD] bg-white py-3.5 pl-12 pr-5 text-sm text-[#29251F] outline-none transition focus:border-[#B18A58]"
                        />
                     </div>

                     <div className="flex flex-wrap items-center gap-3">
                        <button
                           onClick={() => setShowFilters(!showFilters)}
                           className="inline-flex items-center gap-2 rounded-full border border-[#E5DBCD] bg-white px-5 py-3 text-sm font-medium text-[#29251F] hover:border-[#B18A58]"
                        >
                           <SlidersHorizontal size={17} />
                           {isHindi ? "फिल्टर" : "Filters"}
                        </button>

                        <div className="relative">
                           <ArrowDownWideNarrow
                              size={17}
                              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#827A70]"
                           />

                           <select
                              value={sortBy}
                              onChange={(event) =>
                                 setSortBy(event.target.value)
                              }
                              className="appearance-none rounded-full border border-[#E5DBCD] bg-white py-3 pl-11 pr-8 text-sm text-[#29251F] outline-none focus:border-[#B18A58]"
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
                                 {isHindi ? "टॉप रेटेड" : "Top Rated"}
                              </option>
                           </select>
                        </div>
                     </div>
                  </div>

                  {/* Filter Panel */}
                  {showFilters && (
                     <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mb-8 rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-6"
                     >
                        <div className="flex items-center justify-between">
                           <h3 className="font-serif text-xl text-[#29251F]">
                              {isHindi ? "फिल्टर करें" : "Refine Your Search"}
                           </h3>

                           <button
                              onClick={() => setShowFilters(false)}
                              className="text-[#827A70] hover:text-[#29251F]"
                              aria-label="Close filters"
                           >
                              <X size={20} />
                           </button>
                        </div>

                        <div className="mt-6 grid gap-7 md:grid-cols-2">
                           <div>
                              <label className="mb-3 block text-sm font-semibold text-[#29251F]">
                                 {isHindi ? "कैटेगरी" : "Category"}
                              </label>

                              <div className="flex flex-wrap gap-2">
                                 {categories.map((item) => (
                                    <button
                                       key={item}
                                       onClick={() => setCategory(item)}
                                       className={`rounded-full px-5 py-2 text-sm transition ${category === item
                                             ? "bg-[#29251F] text-white"
                                             : "border border-[#E5DBCD] bg-white text-[#625A50] hover:border-[#B18A58]"
                                          }`}
                                    >
                                       {item === "All"
                                          ? isHindi
                                             ? "सभी"
                                             : "All"
                                          : item}
                                    </button>
                                 ))}
                              </div>
                           </div>

                           <div>
                              <div className="mb-3 flex justify-between">
                                 <label className="text-sm font-semibold text-[#29251F]">
                                    {isHindi ? "अधिकतम कीमत" : "Maximum Price"}
                                 </label>

                                 <span className="text-sm font-semibold text-[#B18A58]">
                                    ₹{maxPrice.toLocaleString("en-IN")}
                                 </span>
                              </div>

                              <input
                                 type="range"
                                 min="500"
                                 max="10000"
                                 step="500"
                                 value={maxPrice}
                                 onChange={(event) =>
                                    setMaxPrice(Number(event.target.value))
                                 }
                                 className="w-full accent-[#B18A58]"
                              />
                              <div className="mt-2 flex justify-between text-xs text-[#827A70]">
                                 <span>₹500</span>
                                 <span>₹10,000</span>
                              </div>
                           </div>
                        </div>

                        <button
                           onClick={clearFilters}
                           className="mt-6 text-sm font-semibold text-[#B18A58] underline underline-offset-4"
                        >
                           {isHindi ? "सभी फिल्टर हटाएं" : "Clear All Filters"}
                        </button>
                     </motion.div>
                  )}

                  {/* Product Count */}
                  <div className="mb-6 flex items-center justify-between border-b border-[#E5DBCD] pb-5">
                     <p className="text-sm text-[#827A70]">
                        {isHindi
                           ? `${filteredProducts.length} प्रोडक्ट मिले`
                           : `Showing ${filteredProducts.length} products`}
                     </p>

                     {(search || category !== "All" || maxPrice !== 10000) && (
                        <button
                           onClick={clearFilters}
                           className="text-xs font-semibold text-[#B18A58]"
                        >
                           {isHindi ? "रीसेट करें" : "Reset Filters"}
                        </button>
                     )}
                  </div>

                  {/* Products Grid */}
                  {filteredProducts.length > 0 ? (
                     <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
                        {filteredProducts.map((product, index) => (
                           <motion.div
                              key={product.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                 duration: 0.35,
                                 delay: Math.min(index * 0.04, 0.3),
                              }}
                           >
                              <ProductCard product={product} />
                           </motion.div>
                        ))}
                     </div>
                  ) : (
                     <div className="rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] px-5 py-16 text-center">
                        <Search
                           size={35}
                           className="mx-auto mb-4 text-[#B18A58]"
                        />

                        <h3 className="font-serif text-2xl text-[#29251F]">
                           {isHindi
                              ? "कोई प्रोडक्ट नहीं मिला"
                              : "No Products Found"}
                        </h3>

                        <p className="mt-3 text-sm text-[#827A70]">
                           {isHindi
                              ? "अपनी सर्च या फिल्टर बदलकर देखें।"
                              : "Try changing your search or filters."}
                        </p>

                        <button
                           onClick={clearFilters}
                           className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#29251F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B18A58]"
                        >
                           {isHindi ? "फिल्टर हटाएं" : "Clear Filters"}
                           <ArrowRight size={16} />
                        </button>
                     </div>
                  )}
               </div>
            </section>
         </main>

         <Footer />
      </div>
   );
};

export default Shop;
