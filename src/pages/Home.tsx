
import AnnouncementBar from "../components/layout/AnnouncementBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import NewArrivals from "../components/home/NewArrivals";
import PromoBanner from "../components/home/PromoBanner";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";

const Home = () => {
   return (
      <div className="min-h-screen overflow-hidden bg-[#FCFAF6]">
         {/* Announcement */}
         <AnnouncementBar />

         {/* Main Navigation */}
         <Navbar />

         <main>
            {/* Hero Section */}
            <Hero />

            {/* Shop By Category */}
            <CategorySection />

            {/* Featured Collection */}
            <FeaturedProducts />

            {/* Latest Products */}
            <NewArrivals />

            {/* Promotional Banner */}
            <PromoBanner />

            {/* Why Choose Shop Clouth */}
            <WhyChooseUs />

            {/* Customer Reviews */}
            <Testimonials />

            {/* Newsletter Subscription */}
            <Newsletter />
         </main>

         {/* Website Footer */}
         <Footer />
      </div>
   );
};

export default Home;
