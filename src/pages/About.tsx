
import { motion } from "framer-motion";
import {
   ArrowRight,
   Heart,
   Gem,
   Leaf,
   Sparkles,
   Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
   const { isHindi } = useLanguage();

   const values = [
      {
         icon: Gem,
         title: "Quality First",
         hindiTitle: "क्वालिटी सबसे पहले",
         description:
            "We believe great style begins with thoughtful quality and attention to detail.",
         hindiDescription:
            "हम मानते हैं कि बेहतरीन स्टाइल की शुरुआत अच्छी क्वालिटी से होती है।",
      },
      {
         icon: Heart,
         title: "Customer Love",
         hindiTitle: "ग्राहकों का प्यार",
         description:
            "Every customer deserves a shopping experience that feels personal and special.",
         hindiDescription:
            "हर ग्राहक एक खास और व्यक्तिगत शॉपिंग अनुभव का हकदार है।",
      },
      {
         icon: Sparkles,
         title: "Timeless Style",
         hindiTitle: "हमेशा रहने वाला स्टाइल",
         description:
            "We celebrate styles that make you feel confident beyond passing trends.",
         hindiDescription:
            "हम ऐसे स्टाइल पसंद करते हैं जो बदलते ट्रेंड से आगे हों।",
      },
      {
         icon: Leaf,
         title: "Thoughtful Choices",
         hindiTitle: "सोच-समझकर चुनाव",
         description:
            "We aim to make fashion choices feel more considered and meaningful.",
         hindiDescription:
            "हम फैशन को सोच-समझकर चुनने के अनुभव को बढ़ावा देते हैं।",
      },
   ];

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#29251F] px-5 py-20 text-center text-white sm:py-28">
               <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full border border-[#B18A58]/30" />
               <div className="absolute -bottom-32 -right-10 h-80 w-80 rounded-full border border-[#B18A58]/20" />

               <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="relative mx-auto max-w-3xl"
               >
                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9B77F]">
                     {isHindi ? "हमारी कहानी" : "OUR STORY"}
                  </p>

                  <h1 className="font-serif text-5xl leading-tight sm:text-7xl">
                     {isHindi ? "हम हैं" : "We Are"}{" "}
                     <span className="italic text-[#D9B77F]">
                        Shop Clouth
                     </span>
                  </h1>

                  <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#D4C9B9] sm:text-base">
                     {isHindi
                        ? "फैशन सिर्फ कपड़े पहनना नहीं, बल्कि अपनी पहचान और आत्मविश्वास को दिखाने का तरीका है।"
                        : "Fashion is more than what you wear. It is a reflection of your personality, confidence and individuality."}
                  </p>

                  <Link to="/shop" className="mt-9 inline-block">
                     <Button
                        variant="gold"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                     >
                        {isHindi ? "हमारा कलेक्शन देखें" : "Explore Our Collection"}
                     </Button>
                  </Link>
               </motion.div>
            </section>

            {/* Brand Story */}
            <section className="section-padding">
               <div className="container mx-auto">
                  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                     <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                     >
                        <img
                           src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85"
                           alt="Shop Clouth fashion collection"
                           className="h-[430px] w-full rounded-2xl object-cover sm:h-[550px]"
                           loading="lazy"
                        />

                        <div className="absolute -bottom-6 -right-4 rounded-2xl bg-[#29251F] p-6 text-white shadow-xl sm:-right-8">
                           <Sparkles className="mb-2 text-[#D9B77F]" size={25} />
                           <p className="font-serif text-xl">
                              Style With Purpose
                           </p>
                           <p className="mt-1 text-xs text-[#D4C9B9]">
                              {isHindi ? "अपनी पहचान बनाएं" : "Express Yourself"}
                           </p>
                        </div>
                     </motion.div>

                     <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                     >
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B18A58]">
                           {isHindi ? "हमारे बारे में" : "ABOUT THE BRAND"}
                        </p>

                        <h2 className="font-serif text-4xl leading-tight text-[#29251F] sm:text-5xl">
                           {isHindi
                              ? "हर अंदाज़ की अपनी एक कहानी।"
                              : "Every Style Has A Story."}
                        </h2>

                        <p className="mt-7 text-sm leading-8 text-[#827A70]">
                           {isHindi
                              ? "Shop Clouth एक ऐसा फैशन डेस्टिनेशन है जहां स्टाइल, आराम और आपकी व्यक्तिगत पसंद को महत्व दिया जाता है। हमारा उद्देश्य फैशन को आसान और आकर्षक बनाना है।"
                              : "Shop Clouth is a fashion destination built around personal style, everyday comfort and thoughtful choices. We want discovering your next favourite look to feel simple, inspiring and enjoyable."}
                        </p>

                        <p className="mt-5 text-sm leading-8 text-[#827A70]">
                           {isHindi
                              ? "हमारा मानना है कि हर व्यक्ति का अपना अलग अंदाज़ होता है। इसी सोच के साथ हम अलग-अलग अवसरों के लिए फैशन कलेक्शन पेश करते हैं।"
                              : "We believe everyone has a style of their own. That is why our collection brings together different looks for different moods, moments and occasions."}
                        </p>

                        <Link to="/shop" className="mt-8 inline-block">
                           <Button
                              variant="primary"
                              rightIcon={<ArrowRight size={17} />}
                           >
                              {isHindi ? "शॉपिंग शुरू करें" : "Discover Our Store"}
                           </Button>
                        </Link>
                     </motion.div>
                  </div>
               </div>
            </section>

            {/* Mission and Vision */}
            <section className="section-padding bg-[#F7F1E7]">
               <div className="container mx-auto">
                  <SectionHeading
                     subtitle={isHindi ? "हमारा उद्देश्य" : "WHAT DRIVES US"}
                     title={isHindi ? "हमारा मिशन और विज़न" : "Our Mission & Vision"}
                     description={
                        isHindi
                           ? "हम फैशन को हर किसी के लिए अधिक व्यक्तिगत और आसान बनाना चाहते हैं।"
                           : "A clear purpose behind every collection and every customer experience."
                     }
                     align="center"
                  />

                  <div className="mt-12 grid gap-6 md:grid-cols-2">
                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-2xl bg-[#29251F] p-8 text-white sm:p-10"
                     >
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#B18A58]/20 text-[#D9B77F]">
                           <Heart size={26} />
                        </div>

                        <h3 className="font-serif text-3xl">
                           {isHindi ? "हमारा मिशन" : "Our Mission"}
                        </h3>

                        <p className="mt-5 text-sm leading-8 text-[#D4C9B9]">
                           {isHindi
                              ? "हर ग्राहक को ऐसा फैशन अनुभव देना जो उसकी पसंद, आराम और आत्मविश्वास को महत्व दे।"
                              : "To create an enjoyable fashion experience where personal expression, comfort and customer satisfaction come first."}
                        </p>
                     </motion.div>

                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="rounded-2xl border border-[#D9CDBB] bg-[#FCFAF6] p-8 sm:p-10"
                     >
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#B18A58]/15 text-[#B18A58]">
                           <Sparkles size={26} />
                        </div>

                        <h3 className="font-serif text-3xl text-[#29251F]">
                           {isHindi ? "हमारा विज़न" : "Our Vision"}
                        </h3>

                        <p className="mt-5 text-sm leading-8 text-[#827A70]">
                           {isHindi
                              ? "एक ऐसा भरोसेमंद फैशन ब्रांड बनना जहां हर व्यक्ति अपनी पसंद का स्टाइल आसानी से खोज सके।"
                              : "To become a trusted fashion destination where everyone can discover styles that feel truly their own."}
                        </p>
                     </motion.div>
                  </div>
               </div>
            </section>

            {/* Brand Values */}
            <section className="section-padding">
               <div className="container mx-auto">
                  <SectionHeading
                     subtitle={isHindi ? "हमारी पहचान" : "OUR PRINCIPLES"}
                     title={isHindi ? "वे बातें जो हमें खास बनाती हैं" : "What We Believe In"}
                     align="center"
                  />

                  <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                     {values.map((value, index) => {
                        const Icon = value.icon;

                        return (
                           <motion.div
                              key={value.title}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 }}
                              className="rounded-2xl border border-[#E5DBCD] bg-white p-7 text-center transition hover:-translate-y-2 hover:shadow-lg"
                           >
                              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F7F1E7] text-[#B18A58]">
                                 <Icon size={25} />
                              </div>

                              <h3 className="font-serif text-xl text-[#29251F]">
                                 {isHindi ? value.hindiTitle : value.title}
                              </h3>

                              <p className="mt-3 text-sm leading-7 text-[#827A70]">
                                 {isHindi
                                    ? value.hindiDescription
                                    : value.description}
                              </p>
                           </motion.div>
                        );
                     })}
                  </div>
               </div>
            </section>

            {/* Community Section */}
            <section className="section-padding bg-[#29251F] text-center text-white">
               <div className="container mx-auto max-w-3xl">
                  <Users
                     size={35}
                     className="mx-auto mb-5 text-[#D9B77F]"
                  />

                  <h2 className="font-serif text-3xl sm:text-5xl">
                     {isHindi
                        ? "अपनी स्टाइल जर्नी शुरू करें।"
                        : "Be A Part Of Our Style Story."}
                  </h2>

                  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#D4C9B9]">
                     {isHindi
                        ? "अपना पसंदीदा लुक खोजें और Shop Clouth के साथ अपनी पहचान बनाएं।"
                        : "Discover your favourites, find your signature look and make every outfit your own."}
                  </p>

                  <Link to="/shop" className="mt-8 inline-block">
                     <Button
                        variant="gold"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                     >
                        {isHindi ? "अभी शॉप करें" : "Shop The Collection"}
                     </Button>
                  </Link>
               </div>
            </section>
         </main>

         <Footer />
      </div>
   );
};

export default About;
