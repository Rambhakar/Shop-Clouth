
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "../common/SectionHeading";

const Testimonials = () => {
   const { isHindi } = useLanguage();

   const testimonials = [
      {
         name: "Priya Sharma",
         location: "Jaipur, Rajasthan",
         review:
            "Loved the quality and elegant designs. The outfit looked even better in person!",
         hindiReview:
            "क्वालिटी और डिज़ाइन बहुत अच्छे हैं। प्रोडक्ट असल में और भी खूबसूरत लगा!",
         initials: "PS",
      },
      {
         name: "Aarav Mehta",
         location: "Jodhpur, Rajasthan",
         review:
            "Great collection and a smooth shopping experience. Definitely ordering again.",
         hindiReview:
            "बहुत अच्छा कलेक्शन और आसान शॉपिंग अनुभव। दोबारा जरूर ऑर्डर करूंगा।",
         initials: "AM",
      },
      {
         name: "Sneha Verma",
         location: "Udaipur, Rajasthan",
         review:
            "Beautiful styles, comfortable fabric and a lovely overall experience.",
         hindiReview:
            "खूबसूरत स्टाइल, आरामदायक कपड़ा और बहुत अच्छा अनुभव।",
         initials: "SV",
      },
   ];

   return (
      <section className="section-padding bg-[#F7F1E7]">
         <div className="container mx-auto">
            <SectionHeading
               subtitle={isHindi ? "ग्राहकों की राय" : "Kind Words"}
               title={isHindi ? "हमारे ग्राहक क्या कहते हैं?" : "Loved By Our Customers"}
               hindiTitle="आपका भरोसा, हमारी पहचान"
               description={
                  isHindi
                     ? "हमारे ग्राहकों के अनुभव और उनकी पसंद हमारे लिए बहुत मायने रखते हैं।"
                     : "A little love from people who made Shop Clouth part of their style."
               }
               align="center"
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
               {testimonials.map((item, index) => (
                  <motion.article
                     key={item.name}
                     initial={{ opacity: 0, y: 25 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, amount: 0.2 }}
                     transition={{ duration: 0.5, delay: index * 0.12 }}
                     className="relative rounded-2xl border border-[#E5DBCD] bg-[#FCFAF6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                     <Quote
                        size={34}
                        className="mb-5 text-[#B18A58]/40"
                        strokeWidth={1.5}
                     />

                     <div className="mb-5 flex gap-1 text-[#B18A58]">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                           <Star
                              key={starIndex}
                              size={16}
                              fill="currentColor"
                              strokeWidth={1.5}
                           />
                        ))}
                     </div>

                     <p className="min-h-24 text-sm leading-7 text-[#625A50]">
                        “{isHindi ? item.hindiReview : item.review}”
                     </p>

                     <div className="mt-7 flex items-center gap-3 border-t border-[#E5DBCD] pt-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#29251F] font-serif text-sm text-[#D9B77F]">
                           {item.initials}
                        </div>

                        <div>
                           <h3 className="font-semibold text-[#29251F]">
                              {item.name}
                           </h3>
                           <p className="mt-1 text-xs text-[#827A70]">
                              {item.location}
                           </p>
                        </div>
                     </div>
                  </motion.article>
               ))}
            </div>

            <p className="mt-8 text-center text-xs text-[#827A70]">
               {isHindi
                  ? "डेमो वेबसाइट के लिए उदाहरण ग्राहक समीक्षाएं।"
                  : "Sample customer testimonials for this demo store."}
            </p>
         </div>
      </section>
   );
};

export default Testimonials;
