
import { LoaderCircle } from "lucide-react";

interface LoaderProps {
   size?: "sm" | "md" | "lg";
   fullScreen?: boolean;
   text?: string;
   hindiText?: string;
   language?: "en" | "hi";
}

const Loader = ({
   size = "md",
   fullScreen = false,
   text = "Loading...",
   hindiText = "लोड हो रहा है...",
   language = "en",
}: LoaderProps) => {
   const sizes = {
      sm: 18,
      md: 32,
      lg: 48,
   };

   const displayText = language === "hi" ? hindiText : text;

   const content = (
      <div className="flex flex-col items-center justify-center gap-4">
         <div className="relative flex items-center justify-center">
            <div className="absolute h-16 w-16 animate-ping rounded-full border border-[#B18A58]/20" />

            <LoaderCircle
               size={sizes[size]}
               strokeWidth={1.5}
               className="animate-spin text-[#B18A58]"
            />
         </div>

         {displayText && (
            <p className="text-xs font-medium tracking-[2px] text-[#827A70]">
               {displayText}
            </p>
         )}

         <div className="h-[2px] w-24 overflow-hidden bg-[#EAE1D3]">
            <div className="h-full w-1/2 animate-pulse bg-[#B18A58]" />
         </div>
      </div>
   );

   if (fullScreen) {
      return (
         <div className="flex min-h-screen items-center justify-center bg-[#F7F1E7]">
            {content}
         </div>
      );
   }

   return (
      <div className="flex items-center justify-center py-12">
         {content}
      </div>
   );
};

export default Loader;
