
/**
 * SHOP CLOUTH
 * Price Formatting Utilities
 */

// Format price in Indian Rupees
export const formatPrice = (price: number): string => {
   return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
   }).format(price);
};

// Format price in Hindi
export const formatHindiPrice = (price: number): string => {
   return new Intl.NumberFormat("hi-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
   }).format(price);
};

// Calculate discount percentage
export const calculateDiscount = (
   oldPrice: number,
   currentPrice: number
): number => {
   if (oldPrice <= 0 || currentPrice < 0) {
      return 0;
   }

   if (currentPrice >= oldPrice) {
      return 0;
   }

   return Math.round(
      ((oldPrice - currentPrice) / oldPrice) * 100
   );
};

// Calculate savings
export const calculateSavings = (
   oldPrice: number,
   currentPrice: number
): number => {
   return Math.max(0, oldPrice - currentPrice);
};

// Calculate cart item total
export const calculateItemTotal = (
   price: number,
   quantity: number
): number => {
   return price * quantity;
};

// Calculate percentage
export const calculatePercentage = (
   value: number,
   percentage: number
): number => {
   return (value * percentage) / 100;
};
