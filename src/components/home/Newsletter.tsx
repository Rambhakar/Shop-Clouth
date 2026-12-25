
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const Newsletter = () => {
   const { isHindi } = useLanguage();
   const [email, setEmail] = useState("");
   const [subscribed, setSubscribed] = useState(false);

   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!email.trim()) return;

      setSubscribed(true);
      setEmail("");
   };

   return (
      <section className="bg-[#FCFAF6] px-4 py-16 sm:px-6 lg:py-20">
         <div className="container mx-auto">
            <motion.div
               initial={{ opacity: 0, y: 25 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="relative overflow-hidden rounded-3xl bg-[#EAE1D3] px-6 py-12 text-center sm:px-12 lg:py-16"
            >
               <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#B18A58]/30" />
               <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#B18A58]/30" />

               <div className="relative mx-auto max-w-2xl">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#29251F] text-[#D9B77F]">
                     <Sparkles size={24} />
                  </div>

                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
                     {isHindi ? "हमसे जुड़े रहें" : "Stay In The Loop"}
                  </p>

                  <h2 className="font-serif text-3xl leading-tight text-[#29251F] sm:text-4xl lg:text-5xl">
                     {isHindi
                        ? "नए स्टाइल की खबर सबसे पहले पाएं"
                        : "A Little Style In Your Inbox"}
                  </h2>

                  <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#827A70]">
                     {isHindi
                        ? "नए कलेक्शन, खास ऑफर्स और फैशन अपडेट सीधे अपने इनबॉक्स में पाएं।"
                        : "Get updates on fresh collections, special offers and style inspiration delivered straight to your inbox."}
                  </p>

                  {subscribed ? (
                     <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-xl border border-green-700/20 bg-green-700/10 px-5 py-4 text-sm font-medium text-green-800">
                        <CheckCircle2 size={19} />
                        {isHindi
                           ? "डेमो सब्सक्रिप्शन सफल रहा!"
                           : "Demo subscription successful!"}
                     </div>
                  ) : (
                     <form
                        onSubmit={handleSubmit}
                        className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
                     >
                        <div className="flex flex-1 items-center gap-3 rounded-full border border-[#E5DBCD] bg-[#FCFAF6] px-5 py-1">
                           <Mail size={19} className="shrink-0 text-[#B18A58]" />

                           <input
                              type="email"
                              value={email}
                              onChange={(event) => setEmail(event.target.value)}
                              placeholder={
                                 isHindi ? "अपना ईमेल दर्ज करें" : "Enter your email address"
                              }
                              required
                              className="w-full bg-transparent py-3 text-sm text-[#29251F] outline-none placeholder:text-[#A49A8D]"
                           />
                        </div>

                        <button
                           type="submit"
                           className="inline-flex items-center justify-center gap-2 rounded-full bg-[#29251F] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#B18A58]"
                        >
                           {isHindi ? "सब्सक्राइब करें" : "Subscribe"}
                           <ArrowRight size={17} />
                        </button>
                     </form>
                  )}

                  <p className="mt-5 text-xs text-[#827A70]">
                     {isHindi
                        ? "कोई स्पैम नहीं। आप कभी भी अनसब्सक्राइब कर सकते हैं।"
                        : "No spam, just style. Unsubscribe whenever you like."}
                  </p>
               </div>
            </motion.div>
         </div>
      </section>
   );
};

export default Newsletter;
