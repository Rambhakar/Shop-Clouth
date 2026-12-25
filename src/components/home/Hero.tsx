
import { motion } from "framer-motion";
import { ArrowRight, MoveDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const Hero = () => {
   const { t } = useLanguage();

   return (
      <section className="relative overflow-hidden bg-[#F7F1E7]">

         <div className="container grid min-h-[650px] items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">

            {/* LEFT CONTENT */}

            <motion.div
               initial={{ opacity: 0, x: -35 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.9 }}
               className="relative z-10 order-2 lg:order-1"
            >
               <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#B18A58]" />

                  <span className="text-[10px] font-semibold uppercase tracking-[4px] text-[#B18A58]">
                     {t("THE ART OF EVERYDAY STYLE", "हर दिन का खास अंदाज़")}
                  </span>
               </div>

               <h1
                  className="max-w-xl font-serif text-[48px] leading-[1.12] text-[#29251F] sm:text-6xl lg:text-[76px]"
               >
                  {t("Dress Beyond", "स्टाइल से आगे")}

                  <span className="mt-2 block italic text-[#B18A58]">
                     {t("Ordinary.", "की पहचान।")}
                  </span>
               </h1>

               <p className="mt-7 max-w-md text-sm leading-8 text-[#827A70] sm:text-base">
                  {t(
                     "Discover thoughtfully curated fashion for every mood, every moment and every version of you.",
                     "हर मूड, हर मौके और आपकी हर पहचान के लिए चुने गए शानदार फैशन कलेक्शन को एक्सप्लोर करें।"
                  )}
               </p>

               {/* BUTTONS */}

               <div className="mt-9 flex flex-wrap gap-4">

                  <Link
                     to="/shop"
                     className="group inline-flex items-center gap-3 bg-[#29251F] px-7 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-white transition-all duration-300 hover:bg-[#B18A58]"
                  >
                     {t("Shop Collection", "कलेक्शन देखें")}

                     <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                     />
                  </Link>

                  <Link
                     to="/about"
                     className="inline-flex items-center border border-[#29251F] px-7 py-4 text-xs font-semibold uppercase tracking-[1.5px] text-[#29251F] transition hover:bg-[#29251F] hover:text-white"
                  >
                     {t("Our Story", "हमारी कहानी")}
                  </Link>

               </div>

               {/* STATS */}

               <div className="mt-14 flex flex-wrap gap-10 border-t border-[#E5DBCD] pt-7">

                  <div>
                     <h3 className="font-serif text-3xl text-[#29251F]">
                        100+
                     </h3>

                     <p className="mt-1 text-[10px] uppercase tracking-wider text-[#827A70]">
                        {t("Unique Styles", "खास स्टाइल")}
                     </p>
                  </div>

                  <div>
                     <h3 className="font-serif text-3xl text-[#29251F]">
                        3
                     </h3>

                     <p className="mt-1 text-[10px] uppercase tracking-wider text-[#827A70]">
                        {t("Collections", "कलेक्शन")}
                     </p>
                  </div>

                  <div>
                     <h3 className="font-serif text-3xl text-[#29251F]">
                        100%
                     </h3>

                     <p className="mt-1 text-[10px] uppercase tracking-wider text-[#827A70]">
                        {t("Style Focus", "स्टाइल पर फोकस")}
                     </p>
                  </div>

               </div>
            </motion.div>

            {/* RIGHT IMAGE */}

            <motion.div
               initial={{ opacity: 0, scale: 0.94 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.1 }}
               className="relative order-1 mx-auto w-full max-w-[550px] lg:order-2"
            >

               <div className="absolute -right-4 -top-4 h-full w-full border border-[#B18A58]/40" />

               <div className="relative h-[420px] overflow-hidden bg-[#EAE1D3] sm:h-[550px]">

                  <img
                     src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=90"
                     alt="Shop Clouth premium fashion collection"
                     className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                  <div className="absolute bottom-7 left-7 text-white">
                     <p className="text-[10px] uppercase tracking-[3px]">
                        {t("NEW SEASON", "नया कलेक्शन")}
                     </p>

                     <h2 className="mt-2 font-serif text-3xl italic">
                        {t("Timeless Elegance", "हमेशा खूबसूरत")}
                     </h2>
                  </div>

               </div>

               {/* FLOATING LABEL */}

               <div className="absolute -bottom-5 -left-5 hidden bg-[#FCFAF6] px-6 py-5 shadow-xl sm:block">
                  <p className="text-[9px] uppercase tracking-[2px] text-[#B18A58]">
                     {t("EST. FOR STYLE", "स्टाइल के लिए")}
                  </p>

                  <p className="mt-1 font-serif text-xl text-[#29251F]">
                     Shop Clouth
                  </p>
               </div>

            </motion.div>

         </div>

         {/* SCROLL INDICATOR */}

         <div className="hidden justify-center pb-7 lg:flex">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[3px] text-[#827A70]">
               <MoveDown size={14} className="animate-bounce" />

               {t("SCROLL TO DISCOVER", "आगे देखें")}
            </div>
         </div>

      </section>
   );
};

export default Hero;
