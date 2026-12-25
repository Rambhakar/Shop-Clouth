
import { useState } from "react";
import {
   // Instagram,
   // Facebook,
   // Youtube,
   ArrowRight,
   MapPin,
   Phone,
   Mail,
   Send,
   Heart,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const Footer = () => {
   const { language, t } = useLanguage();

   const [email, setEmail] = useState("");
   const [subscribed, setSubscribed] = useState(false);

   const quickLinks = [
      { label: "Home", hindi: "होम", path: "/" },
      { label: "Shop All", hindi: "सभी प्रोडक्ट्स", path: "/shop" },
      { label: "Men Collection", hindi: "पुरुष कलेक्शन", path: "/men" },
      { label: "Women Collection", hindi: "महिला कलेक्शन", path: "/women" },
      { label: "Kids Collection", hindi: "बच्चों का कलेक्शन", path: "/kids" },
      { label: "About Us", hindi: "हमारे बारे में", path: "/about" },
   ];

   const supportLinks = [
      { label: "Contact Us", hindi: "संपर्क करें", path: "/contact" },
      { label: "Shopping Cart", hindi: "शॉपिंग कार्ट", path: "/cart" },
      { label: "Wishlist", hindi: "विशलिस्ट", path: "/wishlist" },
      { label: "My Account", hindi: "मेरा अकाउंट", path: "/account" },
   ];

   const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!email.trim()) return;

      setSubscribed(true);
      setEmail("");
   };

   return (
      <footer className="bg-[#29251F] text-[#F7F1E7]">

         {/* NEWSLETTER */}

         <div className="border-b border-white/10">
            <div className="container grid gap-8 py-12 md:grid-cols-2 md:items-center">

               <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#C9A675]">
                     {t("STAY IN STYLE", "स्टाइल के साथ जुड़े रहें")}
                  </p>

                  <h2 className="font-serif text-3xl sm:text-4xl">
                     {t(
                        "Get 10% Off Your First Order",
                        "पहले ऑर्डर पर पाएं 10% की छूट"
                     )}
                  </h2>

                  <p className="mt-3 max-w-md text-sm leading-7 text-white/55">
                     {t(
                        "Subscribe to receive exclusive offers, new arrivals and fashion updates.",
                        "खास ऑफर्स, नए कलेक्शन और फैशन अपडेट पाने के लिए सब्सक्राइब करें।"
                     )}
                  </p>
               </div>

               <div>
                  <form
                     onSubmit={handleSubscribe}
                     className="flex border-b border-[#B18A58] pb-3"
                  >
                     <input
                        type="email"
                        required
                        value={email}
                        onChange={(event) => {
                           setEmail(event.target.value);
                           setSubscribed(false);
                        }}
                        placeholder={t(
                           "Enter your email address",
                           "अपना ईमेल एड्रेस दर्ज करें"
                        )}
                        className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                     />

                     <button
                        type="submit"
                        aria-label="Subscribe"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A675] transition hover:text-white"
                     >
                        {t("Subscribe", "सब्सक्राइब")}
                        <ArrowRight size={17} />
                     </button>
                  </form>

                  {subscribed && (
                     <p className="mt-3 text-xs text-[#C9A675]">
                        {t(
                           "Thank you for subscribing!",
                           "सब्सक्राइब करने के लिए धन्यवाद!"
                        )}
                     </p>
                  )}
               </div>

            </div>
         </div>

         {/* MAIN FOOTER */}

         <div className="container grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">

            {/* BRAND */}

            <div>
               <Link to="/" className="inline-block">
                  <h2 className="font-serif text-3xl font-bold tracking-[3px]">
                     SHOP CLOUTH
                  </h2>

                  <p className="mt-2 text-[9px] tracking-[4px] text-[#C9A675]">
                     STYLE YOUR STORY
                  </p>
               </Link>

               <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
                  {t(
                     "Discover fashion that reflects your personality. Explore timeless styles for every occasion.",
                     "ऐसा फैशन चुनें जो आपकी पर्सनैलिटी को दर्शाए। हर मौके के लिए शानदार स्टाइल खोजें।"
                  )}
               </p>

               <div className="mt-6 flex items-center gap-3">
                  {[
                     // { icon: Instagram, label: "Instagram" },
                     // { icon: Facebook, label: "Facebook" },
                     // { icon: Youtube, label: "YouTube" },
                  ].map(({ icon: Icon, label }) => (
                     <a
                        key={label}
                        href="#social"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#B18A58] hover:bg-[#B18A58] hover:text-white"
                     >
                        {/* <Icon size={17} /> */}
                     </a>
                  ))}
               </div>
            </div>

            {/* QUICK LINKS */}

            <div>
               <h3 className="mb-7 text-xs font-semibold uppercase tracking-[2px] text-[#C9A675]">
                  {t("Quick Links", "क्विक लिंक्स")}
               </h3>

               <ul className="space-y-4">
                  {quickLinks.map((link) => (
                     <li key={link.path}>
                        <Link
                           to={link.path}
                           className="text-sm text-white/60 transition hover:pl-1 hover:text-[#C9A675]"
                        >
                           {language === "hi" ? link.hindi : link.label}
                        </Link>
                     </li>
                  ))}
               </ul>
            </div>

            {/* CUSTOMER SUPPORT */}

            <div>
               <h3 className="mb-7 text-xs font-semibold uppercase tracking-[2px] text-[#C9A675]">
                  {t("Customer Care", "ग्राहक सहायता")}
               </h3>

               <ul className="space-y-4">
                  {supportLinks.map((link) => (
                     <li key={link.path}>
                        <Link
                           to={link.path}
                           className="text-sm text-white/60 transition hover:pl-1 hover:text-[#C9A675]"
                        >
                           {language === "hi" ? link.hindi : link.label}
                        </Link>
                     </li>
                  ))}
               </ul>
            </div>

            {/* CONTACT */}

            <div>
               <h3 className="mb-7 text-xs font-semibold uppercase tracking-[2px] text-[#C9A675]">
                  {t("Get In Touch", "संपर्क करें")}
               </h3>

               <div className="space-y-5">

                  <div className="flex items-start gap-3">
                     <MapPin
                        size={18}
                        className="mt-1 shrink-0 text-[#C9A675]"
                     />

                     <p className="text-sm leading-6 text-white/60">
                        Jodhpur, Rajasthan, India
                     </p>
                  </div>

                  <div className="flex items-center gap-3">
                     <Phone size={18} className="text-[#C9A675]" />

                     <span className="text-sm text-white/60">
                        +91 XXXXX XXXXX
                     </span>
                  </div>

                  <div className="flex items-center gap-3">
                     <Mail size={18} className="text-[#C9A675]" />

                     <span className="break-all text-sm text-white/60">
                        hello@shopclouth.com
                     </span>
                  </div>

               </div>
            </div>

         </div>

         {/* BOTTOM FOOTER */}

         <div className="border-t border-white/10">
            <div className="container flex flex-col gap-5 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

               <p className="text-xs text-white/45">
                  © {new Date().getFullYear()} Shop Clouth.{" "}
                  {t("All Rights Reserved.", "सर्वाधिकार सुरक्षित।")}
               </p>

               <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/45">
                  <Link to="/privacy" className="hover:text-[#C9A675]">
                     {t("Privacy Policy", "प्राइवेसी पॉलिसी")}
                  </Link>

                  <Link to="/terms" className="hover:text-[#C9A675]">
                     {t("Terms & Conditions", "नियम और शर्तें")}
                  </Link>
               </div>

               <p className="flex items-center justify-center gap-1 text-xs text-white/45">
                  {t("Made with", "बनाया गया")}
                  <Heart size={12} className="fill-[#B18A58] text-[#B18A58]" />
                  {t("for fashion lovers", "फैशन प्रेमियों के लिए")}
               </p>

            </div>
         </div>

      </footer>
   );
};

export default Footer;

