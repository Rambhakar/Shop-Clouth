
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { categories } from "../../data/categories";
import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "../common/SectionHeading";

const CategorySection = () => {
   const { language } = useLanguage();

   return (
      <section className="bg-[#FCFAF6] py-20 sm:py-24">

         <div className="container">

            {/* SECTION HEADING */}

            <SectionHeading
               subtitle="EXPLORE OUR COLLECTION"
               hindiSubtitle="हमारा कलेक्शन एक्सप्लोर करें"
               title="Shop By Category"
               hindiTitle="अपनी पसंद का कलेक्शन चुनें"
               description="Find your perfect style from our thoughtfully curated collections."
               hindiDescription="हमारे खास कलेक्शन में से अपना पसंदीदा स्टाइल चुनें।"
               language={language}
               align="center"
            />

            {/* CATEGORY GRID */}

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

               {categories
                  .filter((category) => category.slug !== "accessories")
                  .map((category, index) => (

                     <motion.div
                        key={category.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                           duration: 0.6,
                           delay: index * 0.15,
                        }}
                     >

                        <Link
                           to={`/${category.slug}`}
                           className="group relative block overflow-hidden bg-[#EAE1D3]"
                        >

                           {/* IMAGE */}

                           <div className="relative h-[430px] overflow-hidden sm:h-[480px]">

                              <img
                                 src={category.image}
                                 alt={
                                    language === "hi"
                                       ? category.hindiName
                                       : category.name
                                 }
                                 loading="lazy"
                                 className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                              />

                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition duration-500 group-hover:from-black/80" />

                              {/* CONTENT */}

                              <div className="absolute bottom-0 left-0 w-full p-7 text-white sm:p-9">

                                 <span className="text-[10px] font-medium uppercase tracking-[3px] text-[#D8B786]">
                                    {String(index + 1).padStart(2, "0")} / 03
                                 </span>

                                 <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                                    {language === "hi"
                                       ? category.hindiName
                                       : category.name}
                                 </h3>

                                 <p className="mt-3 max-w-xs text-xs leading-6 text-white/75">
                                    {language === "hi"
                                       ? category.hindiDescription
                                       : category.description}
                                 </p>

                                 <div className="mt-6 flex items-center justify-between border-t border-white/30 pt-5">

                                    <span className="text-[10px] font-semibold uppercase tracking-[2px]">
                                       {language === "hi"
                                          ? "कलेक्शन देखें"
                                          : "EXPLORE COLLECTION"}
                                    </span>

                                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:border-[#B18A58] group-hover:bg-[#B18A58]">
                                       <ArrowUpRight size={19} />
                                    </span>

                                 </div>

                              </div>

                           </div>

                        </Link>

                     </motion.div>

                  ))}

            </div>

            {/* BOTTOM TEXT */}

            <div className="mt-12 text-center">

               <p className="font-serif text-lg italic text-[#827A70]">
                  {language === "hi"
                     ? "हर स्टाइल में अपनी पहचान बनाएं।"
                     : "Find the style that tells your story."}
               </p>

            </div>

         </div>

      </section>
   );
};

export default CategorySection;
