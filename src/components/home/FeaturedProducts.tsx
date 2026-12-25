
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { getFeaturedProducts } from "../../data/products";
import { useLanguage } from "../../context/LanguageContext";

import ProductCard from "../products/ProductCard";
import SectionHeading from "../common/SectionHeading";

const FeaturedProducts = () => {
   const { language, t } = useLanguage();

   const featuredProducts = getFeaturedProducts();

   return (
      <section className="bg-[#F7F1E7] py-20 sm:py-24">

         <div className="container">

            {/* SECTION HEADING */}

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

               <div className="flex-1">
                  <SectionHeading
                     subtitle="CURATED FOR YOU"
                     hindiSubtitle="आपके लिए खास"
                     title="Featured Collection"
                     hindiTitle="खास कलेक्शन"
                     description="Explore our handpicked favourites, selected to bring effortless style to your everyday wardrobe."
                     hindiDescription="आपके रोज़ाना के वॉर्डरोब को खास बनाने के लिए चुने गए हमारे पसंदीदा फैशन कलेक्शन को देखें।"
                     language={language}
                  />
               </div>

               <Link
                  to="/shop"
                  className="mb-10 inline-flex shrink-0 items-center gap-3 border-b border-[#B18A58] pb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#29251F] transition hover:text-[#B18A58]"
               >
                  {t("View All Products", "सभी प्रोडक्ट देखें")}

                  <ArrowRight size={16} />
               </Link>

            </div>

            {/* FEATURED PRODUCTS */}

            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-12">

               {featuredProducts.map((product, index) => (
                  <ProductCard
                     key={product.id}
                     product={product}
                     index={index}
                  />
               ))}

            </div>

            {/* BOTTOM CTA */}

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="mt-16 flex flex-col items-center border-t border-[#E5DBCD] pt-12 text-center"
            >

               <Sparkles
                  size={23}
                  className="mb-4 text-[#B18A58]"
               />

               <h3 className="font-serif text-2xl text-[#29251F] sm:text-3xl">
                  {t(
                     "Your Next Favourite Is Waiting",
                     "आपका अगला पसंदीदा स्टाइल आपका इंतज़ार कर रहा है"
                  )}
               </h3>

               <p className="mt-3 max-w-md text-sm leading-7 text-[#827A70]">
                  {t(
                     "Discover more styles and find something made just for you.",
                     "और भी शानदार स्टाइल खोजें और अपने लिए कुछ खास चुनें।"
                  )}
               </p>

               <Link
                  to="/shop"
                  className="mt-7 inline-flex items-center gap-3 bg-[#29251F] px-8 py-4 text-[10px] font-semibold uppercase tracking-[2px] text-white transition hover:bg-[#B18A58]"
               >
                  {t("Explore All Styles", "सभी स्टाइल देखें")}

                  <ArrowRight size={16} />
               </Link>

            </motion.div>

         </div>

      </section>
   );
};

export default FeaturedProducts;
