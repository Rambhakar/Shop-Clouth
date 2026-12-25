
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { getNewArrivals } from "../../data/products";
import { useLanguage } from "../../context/LanguageContext";
import ProductCard from "../products/ProductCard";
import SectionHeading from "../common/SectionHeading";

const NewArrivals = () => {
   const { isHindi } = useLanguage();
   const newProducts = getNewArrivals();

   return (
      <section className="section-padding bg-[#FCFAF6]">
         <div className="container mx-auto">
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
               <div>
                  <motion.div
                     initial={{ opacity: 0, y: 15 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E5DBCD] bg-[#F7F1E7] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B18A58]"
                  >
                     <Sparkles size={14} />
                     {isHindi ? "नया कलेक्शन" : "Just Dropped"}
                  </motion.div>

                  <SectionHeading
                     title={isHindi ? "नए अंदाज़, नई पहचान" : "Fresh Arrivals"}
                     hindiTitle="हर दिन के लिए नया स्टाइल"
                     subtitle={
                        isHindi
                           ? "हमारा नया कलेक्शन"
                           : "Discover Our Latest Collection"
                     }
                     description={
                        isHindi
                           ? "आपके स्टाइल को खास बनाने वाले नए और खूबसूरत डिज़ाइन।"
                           : "Explore the latest styles, thoughtfully selected to make every moment look special."
                     }
                     align="left"
                  />
               </div>

               <Link
                  to="/shop?sort=newest"
                  className="group inline-flex w-fit items-center gap-2 border-b border-[#B18A58] pb-2 text-sm font-semibold text-[#29251F] transition-colors hover:text-[#B18A58]"
               >
                  {isHindi ? "सभी नए प्रोडक्ट देखें" : "Explore New Arrivals"}
                  <ArrowRight
                     size={17}
                     className="transition-transform group-hover:translate-x-1"
                  />
               </Link>
            </div>

            {newProducts.length > 0 ? (
               <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                  {newProducts.slice(0, 8).map((product, index) => (
                     <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45, delay: index * 0.07 }}
                     >
                        <ProductCard product={product} />
                     </motion.div>
                  ))}
               </div>
            ) : (
               <div className="rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] px-6 py-14 text-center">
                  <Sparkles className="mx-auto mb-4 text-[#B18A58]" size={30} />
                  <h3 className="font-serif text-xl text-[#29251F]">
                     {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
                  </h3>
                  <p className="mt-2 text-sm text-[#827A70]">
                     {isHindi
                        ? "हम जल्द ही नए प्रोडक्ट जोड़ेंगे।"
                        : "Our latest collection will be available here soon."}
                  </p>
               </div>
            )}

            <div className="mt-10 text-center">
               <Link
                  to="/shop"
                  className="btn-outline inline-flex items-center gap-2"
               >
                  {isHindi ? "पूरा कलेक्शन देखें" : "Shop All Collection"}
                  <ArrowRight size={17} />
               </Link>
            </div>
         </div>
      </section>
   );
};

export default NewArrivals;
