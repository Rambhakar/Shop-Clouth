
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const PromoBanner = () => {
   const { isHindi } = useLanguage();

   return (
      <section className="section-padding bg-[#F7F1E7]">
         <div className="container mx-auto">
            <motion.div
               initial={{ opacity: 0, scale: 0.97 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="relative isolate overflow-hidden rounded-3xl bg-[#29251F] px-6 py-14 text-[#FCFAF6] sm:px-12 lg:px-20 lg:py-20"
            >
               <div className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full border border-[#B18A58]/30" />
               <div className="absolute -bottom-32 -right-5 -z-10 h-80 w-80 rounded-full border border-[#B18A58]/20" />
               <div className="absolute right-10 top-10 -z-10 h-40 w-40 rounded-full bg-[#B18A58]/10 blur-3xl" />

               <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="max-w-2xl">
                     <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B18A58]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77F]">
                        <Sparkles size={14} />
                        {isHindi ? "खास ऑफर" : "Limited Time Offer"}
                     </div>

                     <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                        {isHindi ? (
                           <>
                              अपने स्टाइल को दें
                              <span className="block italic text-[#D9B77F]">
                                 नया अंदाज़।
                              </span>
                           </>
                        ) : (
                           <>
                              Your Style,
                              <span className="block italic text-[#D9B77F]">
                                 Your Statement.
                              </span>
                           </>
                        )}
                     </h2>

                     <p className="mt-5 max-w-lg text-sm leading-7 text-[#D4C9B9] sm:text-base">
                        {isHindi
                           ? "अपने पसंदीदा फैशन पीसेज़ चुनें और हर दिन को बनाएं खास। Shop Clouth के साथ अपना नया लुक खोजें।"
                           : "Discover pieces that reflect your personality. Refresh your wardrobe with styles made for every occasion."}
                     </p>

                     <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                           to="/shop"
                           className="inline-flex items-center gap-3 rounded-full bg-[#B18A58] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#9B7546]"
                        >
                           {isHindi ? "अभी खरीदें" : "Shop Now"}
                           <ArrowRight size={17} />
                        </Link>

                        <span className="text-xs tracking-wide text-[#BEB2A2]">
                           {isHindi
                              ? "आपका नया पसंदीदा लुक यहीं है"
                              : "Find your next favourite look"}
                        </span>
                     </div>
                  </div>

                  <div className="relative mx-auto w-full max-w-sm">
                     <div className="absolute -inset-4 rounded-[2rem] border border-[#B18A58]/30 rotate-6" />
                     <img
                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"
                        alt="Fashion collection"
                        className="relative h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[420px]"
                        loading="lazy"
                     />
                     <div className="absolute -bottom-5 -left-5 rounded-2xl bg-[#FCFAF6] px-5 py-4 text-[#29251F] shadow-xl">
                        <p className="text-xs uppercase tracking-widest text-[#827A70]">
                           {isHindi ? "नया कलेक्शन" : "New Collection"}
                        </p>
                        <p className="mt-1 font-serif text-xl">
                           {isHindi ? "आपके लिए खास" : "Made for You"}
                        </p>
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>
      </section>
   );
};

export default PromoBanner;
