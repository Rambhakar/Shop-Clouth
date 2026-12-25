
import { useEffect, useState } from "react";
import { Truck, Sparkles, X } from "lucide-react";

interface AnnouncementBarProps {
   language?: "en" | "hi";
   dismissible?: boolean;
}

const announcements = [
   {
      en: "FREE SHIPPING ON ORDERS ABOVE ₹1,999",
      hi: "₹1,999 से अधिक के ऑर्डर पर फ्री डिलीवरी",
      icon: Truck,
   },
   {
      en: "DISCOVER OUR NEW COLLECTION",
      hi: "हमारा नया कलेक्शन एक्सप्लोर करें",
      icon: Sparkles,
   },
   {
      en: "EXCLUSIVE STYLES. SPECIAL PRICES.",
      hi: "खास स्टाइल और शानदार कीमतें",
      icon: Sparkles,
   },
];

const AnnouncementBar = ({
   language = "en",
   dismissible = true,
}: AnnouncementBarProps) => {
   const [activeIndex, setActiveIndex] = useState(0);
   const [isVisible, setIsVisible] = useState(true);

   useEffect(() => {
      const interval = window.setInterval(() => {
         setActiveIndex((previous) =>
            (previous + 1) % announcements.length
         );
      }, 4000);

      return () => window.clearInterval(interval);
   }, []);

   if (!isVisible) return null;

   const announcement = announcements[activeIndex];
   const Icon = announcement.icon;

   return (
      <div className="relative flex min-h-10 items-center justify-center bg-[#29251F] px-10 py-2 text-center text-white">
         <div
            key={activeIndex}
            className="flex items-center justify-center gap-2 animate-[fadeIn_0.5s_ease]"
         >
            <Icon size={14} className="shrink-0 text-[#C9A675]" />

            <p className="text-[9px] font-medium tracking-[1.5px] sm:text-[10px] sm:tracking-[2px]">
               {language === "hi"
                  ? announcement.hi
                  : announcement.en}
            </p>
         </div>

         {dismissible && (
            <button
               type="button"
               onClick={() => setIsVisible(false)}
               aria-label="Close announcement"
               className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/70 transition hover:text-white"
            >
               <X size={15} />
            </button>
         )}
      </div>
   );
};

export default AnnouncementBar;
