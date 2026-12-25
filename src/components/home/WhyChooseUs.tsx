
import { motion } from "framer-motion";
import {
   Headphones,
   PackageCheck,
   RefreshCw,
   ShieldCheck,
   Truck,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "../common/SectionHeading";

const WhyChooseUs = () => {
   const { isHindi } = useLanguage();

   const features = [
      {
         icon: Truck,
         title: "Fast Delivery",
         hindiTitle: "तेज़ डिलीवरी",
         description: "Get your favourite styles delivered right to your doorstep.",
         hindiDescription: "आपके पसंदीदा प्रोडक्ट सीधे आपके घर तक।",
      },
      {
         icon: ShieldCheck,
         title: "Secure Shopping",
         hindiTitle: "सुरक्षित शॉपिंग",
         description: "Enjoy a smooth and secure shopping experience.",
         hindiDescription: "आसान और सुरक्षित शॉपिंग का अनुभव।",
      },
      {
         icon: RefreshCw,
         title: "Easy Returns",
         hindiTitle: "आसान रिटर्न",
         description: "Simple return support for a worry-free experience.",
         hindiDescription: "बिना परेशानी के आसान रिटर्न सपोर्ट।",
      },
      {
         icon: Headphones,
         title: "Customer Support",
         hindiTitle: "कस्टमर सपोर्ट",
         description: "We're here to help whenever you need assistance.",
         hindiDescription: "आपकी मदद के लिए हमारी टीम हमेशा तैयार है।",
      },
   ];

   return (
      <section className="section-padding bg-[#FCFAF6]">
         <div className="container mx-auto">
            <SectionHeading
               subtitle={isHindi ? "हमारी खासियत" : "The Shop Clouth Promise"}
               title={isHindi ? "शॉपिंग का बेहतर अनुभव" : "Why Shop With Us?"}
               hindiTitle="आपकी पसंद, हमारी प्राथमिकता"
               description={
                  isHindi
                     ? "हम चाहते हैं कि आपकी हर शॉपिंग आसान, सुरक्षित और यादगार हो।"
                     : "From discovering your style to receiving your order, we want every step to feel effortless."
               }
               align="center"
            />

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
               {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                     <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: index * 0.1 }}
                        className="group rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#B18A58]/50 hover:shadow-xl"
                     >
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#29251F] text-[#D9B77F] transition-transform duration-300 group-hover:rotate-6">
                           <Icon size={27} strokeWidth={1.6} />
                        </div>

                        <h3 className="font-serif text-xl text-[#29251F]">
                           {isHindi ? feature.hindiTitle : feature.title}
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-[#827A70]">
                           {isHindi
                              ? feature.hindiDescription
                              : feature.description}
                        </p>
                     </motion.div>
                  );
               })}
            </div>
         </div>
      </section>
   );
};

export default WhyChooseUs;
