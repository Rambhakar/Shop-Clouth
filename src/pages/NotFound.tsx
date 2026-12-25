
import { Link } from "react-router-dom";
import { ArrowLeft, Home, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
   const { isHindi } = useLanguage();

   return (
      <>
         <Navbar />

         <main className="flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#FCFAF6] px-5 py-20">
            <motion.div
               initial={{ opacity: 0, y: 25 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6 }}
               className="relative mx-auto w-full max-w-2xl text-center"
            >
               <div className="absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B18A58]/10 blur-3xl" />

               <span className="relative font-serif text-[110px] font-bold leading-none text-[#B18A58]/20 md:text-[180px]">
                  404
               </span>

               <div className="relative -mt-8 md:-mt-14">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B18A58]">
                     {isHindi ? "पेज नहीं मिला" : "PAGE NOT FOUND"}
                  </span>

                  <h1 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
                     {isHindi
                        ? "लगता है आप गलत रास्ते पर आ गए!"
                        : "Looks Like You've Lost Your Way!"}
                  </h1>

                  <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#827A70] md:text-base">
                     {isHindi
                        ? "आप जिस पेज को खोज रहे हैं, वह उपलब्ध नहीं है या उसका लिंक बदल गया है। चलिए आपको वापस सही जगह ले चलते हैं।"
                        : "The page you're looking for doesn't exist or may have been moved. Let's get you back to the right place."}
                  </p>

                  <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                     <Link to="/">
                        <Button fullWidth leftIcon={<Home size={17} />}>
                           {isHindi ? "होम पेज" : "Back to Home"}
                        </Button>
                     </Link>

                     <Link to="/shop">
                        <Button
                           fullWidth
                           variant="outline"
                           leftIcon={<ShoppingBag size={17} />}
                        >
                           {isHindi ? "शॉपिंग करें" : "Explore Shop"}
                        </Button>
                     </Link>
                  </div>

                  <Link
                     to="/"
                     className="mt-8 inline-flex items-center gap-2 text-sm text-[#827A70] transition hover:text-[#B18A58]"
                  >
                     <ArrowLeft size={15} />
                     {isHindi ? "वापस जाएं" : "Return to homepage"}
                  </Link>
               </div>
            </motion.div>
         </main>

         <Footer />
      </>
   );
}
