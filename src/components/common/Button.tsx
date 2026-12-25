
import {
   forwardRef,
   type ButtonHTMLAttributes,
   type ReactNode,
} from "react";

import { LoaderCircle } from "lucide-react";

type ButtonVariant =
   | "primary"
   | "secondary"
   | "outline"
   | "gold"
   | "ghost";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps
   extends ButtonHTMLAttributes<HTMLButtonElement> {
   variant?: ButtonVariant;
   size?: ButtonSize;
   loading?: boolean;
   fullWidth?: boolean;
   leftIcon?: ReactNode;
   rightIcon?: ReactNode;
   children: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
   (
      {
         variant = "primary",
         size = "md",
         loading = false,
         fullWidth = false,
         leftIcon,
         rightIcon,
         children,
         disabled,
         className = "",
         type = "button",
         ...props
      },
      ref
   ) => {
      const baseStyles =
         "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B18A58]";

      const variants: Record<ButtonVariant, string> = {
         primary:
            "bg-[#29251F] text-white border border-[#29251F] hover:bg-[#484139] hover:border-[#484139]",

         secondary:
            "bg-[#EAE1D3] text-[#29251F] border border-[#EAE1D3] hover:bg-[#DED1BF]",

         outline:
            "bg-transparent text-[#29251F] border border-[#29251F] hover:bg-[#29251F] hover:text-white",

         gold:
            "bg-[#B18A58] text-white border border-[#B18A58] hover:bg-[#967044] hover:border-[#967044]",

         ghost:
            "bg-transparent text-[#29251F] border border-transparent hover:bg-[#EAE1D3]",
      };

      const sizes: Record<ButtonSize, string> = {
         sm: "px-4 py-2 text-xs",
         md: "px-6 py-3 text-sm",
         lg: "px-8 py-4 text-base",
      };

      return (
         <button
            ref={ref}
            type={type}
            disabled={disabled || loading}
            className={[
               baseStyles,
               variants[variant],
               sizes[size],
               fullWidth ? "w-full" : "",
               className,
            ].join(" ")}
            {...props}
         >
            {loading ? (
               <LoaderCircle
                  size={18}
                  className="animate-spin"
               />
            ) : (
               leftIcon
            )}

            <span>{children}</span>

            {!loading && rightIcon}
         </button>
      );
   }
);

Button.displayName = "Button";

export default Button;
