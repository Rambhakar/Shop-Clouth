
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface SectionHeadingProps {
   subtitle?: string;
   hindiSubtitle?: string;
   title: string;
   hindiTitle?: string;
   description?: string;
   hindiDescription?: string;
   language?: "en" | "hi";
   align?: "left" | "center";
   viewAllText?: string;
   hindiViewAllText?: string;
   viewAllLink?: string;
   showViewAll?: boolean;
   className?: string;
}

const SectionHeading = ({
   subtitle,
   hindiSubtitle,
   title,
   hindiTitle,
   description,
   hindiDescription,
   language = "en",
   align = "left",
   viewAllText = "View All",
   hindiViewAllText = "सभी देखें",
   viewAllLink = "/shop",
   showViewAll = false,
   className = "",
}: SectionHeadingProps) => {
   const isHindi = language === "hi";

   const displaySubtitle = isHindi
      ? hindiSubtitle || subtitle
      : subtitle;

   const displayTitle = isHindi
      ? hindiTitle || title
      : title;

   const displayDescription = isHindi
      ? hindiDescription || description
      : description;

   const centered = align === "center";

   return (
      <div
         className={[
            "mb-10 flex flex-col gap-5",
            centered
               ? "items-center text-center"
               : "items-start text-left",
            className,
         ].join(" ")}
      >
         <div
            className={[
               "flex w-full items-end justify-between gap-4",
               centered ? "flex-col items-center" : "",
            ].join(" ")}
         >
            <div
               className={
                  centered
                     ? "flex flex-col items-center"
                     : "flex flex-col items-start"
               }
            >
               {displaySubtitle && (
                  <span className="mb-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#B18A58]">
                     {displaySubtitle}
                  </span>
               )}

               <h2
                  className="font-serif text-3xl font-medium leading-tight text-[#29251F] sm:text-4xl lg:text-5xl"
                  style={{
                     fontFamily: isHindi
                        ? '"Noto Sans Devanagari", sans-serif'
                        : 'Georgia, "Times New Roman", serif',
                  }}
               >
                  {displayTitle}
               </h2>

               <div className="mt-4 h-[2px] w-14 bg-[#B18A58]" />
            </div>

            {showViewAll && (
               <Link
                  to={viewAllLink}
                  className="group inline-flex shrink-0 items-center gap-2 border-b border-[#B18A58] pb-1 text-xs font-semibold uppercase tracking-wider text-[#29251F] transition-colors hover:text-[#B18A58]"
               >
                  {isHindi ? hindiViewAllText : viewAllText}

                  <ArrowRight
                     size={15}
                     className="transition-transform duration-300 group-hover:translate-x-1"
                  />
               </Link>
            )}
         </div>

         {displayDescription && (
            <p className="max-w-xl text-sm leading-7 text-[#827A70] sm:text-base">
               {displayDescription}
            </p>
         )}
      </div>
   );
};

export default SectionHeading;
