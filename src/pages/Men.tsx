
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/products";
import { useLanguage } from "../context/LanguageContext";

export default function Men() {
   const { isHindi } = useLanguage();

   const menProducts = products.filter(
      (product) => product.category === "Men"
   );

   return (
      <>
         <Navbar />

         <main className="min-h-screen bg-[#FCFAF6]">
            <section className="bg-[#29251F] px-5 py-20 text-center text-white md:py-28">
               <p className="mb-4 text-xs font-semibold tracking-[4px] text-[#B18A58]">
                  MEN'S FASHION COLLECTION
               </p>

               <h1 className="font-serif text-4xl md:text-6xl">
                  {isHindi ? "पुरुषों का कलेक्शन" : "Men's Collection"}
               </h1>

               <p className="mx-auto mt-5 max-w-xl text-sm text-white/70">
                  {isHindi
                     ? "अपने स्टाइल को नया अंदाज़ दें।"
                     : "Discover your style with our latest fashion collection."}
               </p>
            </section>

            <section className="container mx-auto px-5 py-16">
               <div className="mb-10 flex items-center justify-between">
                  <div>
                     <h2 className="font-serif text-3xl">
                        {isHindi ? "सभी प्रोडक्ट" : "All Products"}
                     </h2>
                     <p className="mt-2 text-sm text-[#827A70]">
                        {menProducts.length} {isHindi ? "प्रोडक्ट" : "Products"}
                     </p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {menProducts.map((product) => (
                     <ProductCard key={product.id} product={product} />
                  ))}
               </div>

               {menProducts.length === 0 && (
                  <p className="py-20 text-center text-[#827A70]">
                     {isHindi ? "अभी कोई प्रोडक्ट उपलब्ध नहीं है।" : "No products available."}
                  </p>
               )}
            </section>
         </main>

         <Footer />
      </>
   );
}
