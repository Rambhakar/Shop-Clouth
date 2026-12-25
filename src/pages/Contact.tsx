
import { useState, type FormEvent } from "react";
import {
   Mail,
   Phone,
   MapPin,
   MessageCircle,
   Clock,
   Send,
   CheckCircle2,
   // Instagram,
   ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
   const { isHindi } = useLanguage();

   const [form, setForm] = useState({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
   });

   const [submitted, setSubmitted] = useState(false);

   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
         return;
      }

      setSubmitted(true);
      setForm({
         name: "",
         email: "",
         phone: "",
         subject: "",
         message: "",
      });
   };

   const contactDetails = [
      {
         icon: Mail,
         title: isHindi ? "ईमेल करें" : "Email Us",
         value: "hello@shopclouth.com",
         href: "mailto:hello@shopclouth.com",
         description: isHindi
            ? "अपने सवाल हमें ईमेल करें।"
            : "Send us your questions anytime.",
      },
      {
         icon: Phone,
         title: isHindi ? "कॉल करें" : "Call Us",
         value: "+91 XXXXX XXXXX",
         href: undefined,
         description: isHindi
            ? "हमसे संपर्क करने के लिए कॉल करें।"
            : "Reach out to our support team.",
      },
      {
         icon: MapPin,
         title: isHindi ? "हमारा स्थान" : "Our Location",
         value: "Jodhpur, Rajasthan",
         href: undefined,
         description: isHindi
            ? "राजस्थान, भारत"
            : "Rajasthan, India",
      },
   ];

   return (
      <>
         <Navbar />

         <main className="min-h-screen bg-[#FCFAF6] text-[#29251F]">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#F7F1E7] px-5 py-20 md:py-28">
               <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#B18A58]/10 blur-3xl" />
               <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#B18A58]/10 blur-3xl" />

               <div className="container relative mx-auto max-w-5xl text-center">
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.6 }}
                  >
                     <span className="mb-5 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-[#B18A58]">
                        {isHindi ? "हमसे जुड़ें" : "GET IN TOUCH"}
                     </span>

                     <h1 className="mb-6 font-serif text-4xl leading-tight md:text-6xl">
                        {isHindi ? (
                           <>
                              हम आपकी मदद के लिए
                              <span className="block text-[#B18A58]">यहाँ हैं।</span>
                           </>
                        ) : (
                           <>
                              We'd Love to
                              <span className="block text-[#B18A58]">Hear From You.</span>
                           </>
                        )}
                     </h1>

                     <p className="mx-auto max-w-2xl text-sm leading-7 text-[#827A70] md:text-base">
                        {isHindi
                           ? "कोई सवाल, सुझाव या मदद चाहिए? हमें मैसेज भेजें। हमारी टीम आपकी सहायता करने के लिए तैयार है।"
                           : "Have a question, suggestion, or need assistance? Send us a message. Our team is always happy to help."}
                     </p>
                  </motion.div>
               </div>
            </section>

            {/* Contact details */}
            <section className="px-5 py-16 md:py-20">
               <div className="container mx-auto max-w-6xl">
                  <div className="grid gap-5 md:grid-cols-3">
                     {contactDetails.map((item, index) => {
                        const Icon = item.icon;

                        return (
                           <motion.div
                              key={item.title}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 }}
                              className="border border-[#E5DBCD] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                           >
                              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F1E7] text-[#B18A58]">
                                 <Icon size={22} />
                              </div>

                              <h3 className="mb-2 font-serif text-xl">
                                 {item.title}
                              </h3>

                              {item.href ? (
                                 <a
                                    href={item.href}
                                    className="break-all text-sm font-semibold text-[#B18A58] hover:underline"
                                 >
                                    {item.value}
                                 </a>
                              ) : (
                                 <p className="text-sm font-semibold">{item.value}</p>
                              )}

                              <p className="mt-3 text-sm text-[#827A70]">
                                 {item.description}
                              </p>
                           </motion.div>
                        );
                     })}
                  </div>
               </div>
            </section>

            {/* Form and support */}
            <section className="px-5 pb-20">
               <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                  <motion.div
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="border border-[#E5DBCD] bg-white p-6 shadow-sm md:p-10"
                  >
                     <SectionHeading
                        subtitle={isHindi ? "संपर्क फॉर्म" : "SEND A MESSAGE"}
                        title={isHindi ? "हमें लिखें" : "Drop Us a Line"}
                        description={
                           isHindi
                              ? "नीचे दिए गए फॉर्म को भरें।"
                              : "Fill out the form and tell us how we can help."
                        }
                        align="left"
                     />

                     {submitted ? (
                        <div className="mt-8 rounded-sm border border-green-200 bg-green-50 p-8 text-center">
                           <CheckCircle2
                              size={42}
                              className="mx-auto mb-4 text-green-600"
                           />
                           <h3 className="mb-2 font-serif text-2xl text-green-800">
                              {isHindi ? "धन्यवाद!" : "Thank You!"}
                           </h3>
                           <p className="text-sm text-green-700">
                              {isHindi
                                 ? "आपका डेमो मैसेज सबमिट हो गया है।"
                                 : "Your demo message has been submitted successfully."}
                           </p>
                           <button
                              onClick={() => setSubmitted(false)}
                              className="mt-5 text-sm font-semibold text-green-800 underline"
                           >
                              {isHindi ? "दूसरा मैसेज भेजें" : "Send another message"}
                           </button>
                        </div>
                     ) : (
                        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                           <div className="grid gap-5 sm:grid-cols-2">
                              <div>
                                 <label className="mb-2 block text-sm font-medium">
                                    {isHindi ? "आपका नाम *" : "Your Name *"}
                                 </label>
                                 <input
                                    required
                                    value={form.name}
                                    onChange={(e) =>
                                       setForm({ ...form, name: e.target.value })
                                    }
                                    placeholder={isHindi ? "अपना नाम लिखें" : "Enter your name"}
                                    className="w-full border border-[#E5DBCD] bg-[#FCFAF6] px-4 py-3 text-sm outline-none transition focus:border-[#B18A58]"
                                 />
                              </div>

                              <div>
                                 <label className="mb-2 block text-sm font-medium">
                                    {isHindi ? "ईमेल एड्रेस *" : "Email Address *"}
                                 </label>
                                 <input
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={(e) =>
                                       setForm({ ...form, email: e.target.value })
                                    }
                                    placeholder="you@example.com"
                                    className="w-full border border-[#E5DBCD] bg-[#FCFAF6] px-4 py-3 text-sm outline-none transition focus:border-[#B18A58]"
                                 />
                              </div>
                           </div>

                           <div className="grid gap-5 sm:grid-cols-2">
                              <div>
                                 <label className="mb-2 block text-sm font-medium">
                                    {isHindi ? "फोन नंबर" : "Phone Number"}
                                 </label>
                                 <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={(e) =>
                                       setForm({ ...form, phone: e.target.value })
                                    }
                                    placeholder="+91"
                                    className="w-full border border-[#E5DBCD] bg-[#FCFAF6] px-4 py-3 text-sm outline-none transition focus:border-[#B18A58]"
                                 />
                              </div>

                              <div>
                                 <label className="mb-2 block text-sm font-medium">
                                    {isHindi ? "विषय" : "Subject"}
                                 </label>
                                 <input
                                    value={form.subject}
                                    onChange={(e) =>
                                       setForm({ ...form, subject: e.target.value })
                                    }
                                    placeholder={
                                       isHindi ? "मैसेज का विषय" : "Message subject"
                                    }
                                    className="w-full border border-[#E5DBCD] bg-[#FCFAF6] px-4 py-3 text-sm outline-none transition focus:border-[#B18A58]"
                                 />
                              </div>
                           </div>

                           <div>
                              <label className="mb-2 block text-sm font-medium">
                                 {isHindi ? "आपका मैसेज *" : "Your Message *"}
                              </label>
                              <textarea
                                 required
                                 rows={5}
                                 value={form.message}
                                 onChange={(e) =>
                                    setForm({ ...form, message: e.target.value })
                                 }
                                 placeholder={
                                    isHindi
                                       ? "हमें बताएं कि हम आपकी कैसे मदद कर सकते हैं..."
                                       : "Tell us how we can help you..."
                                 }
                                 className="w-full resize-none border border-[#E5DBCD] bg-[#FCFAF6] px-4 py-3 text-sm outline-none transition focus:border-[#B18A58]"
                              />
                           </div>

                           <Button type="submit" fullWidth rightIcon={<Send size={16} />}>
                              {isHindi ? "मैसेज सबमिट करें" : "Send Message"}
                           </Button>

                           <p className="text-center text-xs text-[#827A70]">
                              {isHindi
                                 ? "यह केवल फ्रंटएंड डेमो फॉर्म है। मैसेज सर्वर पर नहीं भेजा जाता।"
                                 : "Frontend demo only. Messages are not sent to a server."}
                           </p>
                        </form>
                     )}
                  </motion.div>

                  {/* Support panel */}
                  <motion.div
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="flex flex-col justify-between bg-[#29251F] p-8 text-white md:p-10"
                  >
                     <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18A58]">
                           {isHindi ? "हम आपकी सुन रहे हैं" : "WE ARE HERE FOR YOU"}
                        </span>

                        <h2 className="mt-5 font-serif text-3xl leading-snug md:text-4xl">
                           {isHindi
                              ? "आपका अनुभव हमारे लिए मायने रखता है।"
                              : "Your Experience Matters to Us."}
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-white/60">
                           {isHindi
                              ? "Shop Clouth में हमारा लक्ष्य आपको शानदार शॉपिंग अनुभव देना है। किसी भी मदद के लिए हमसे संपर्क करें।"
                              : "At Shop Clouth, our goal is to make your shopping experience simple, enjoyable, and memorable. Reach out whenever you need assistance."}
                        </p>

                        <div className="mt-10 space-y-6">
                           <div className="flex items-center gap-4">
                              <Clock className="shrink-0 text-[#B18A58]" size={22} />
                              <div>
                                 <p className="font-semibold">
                                    {isHindi ? "सपोर्ट टाइमिंग" : "Support Hours"}
                                 </p>
                                 <p className="mt-1 text-sm text-white/60">
                                    {isHindi
                                       ? "सोमवार - शनिवार"
                                       : "Monday - Saturday"}
                                 </p>
                              </div>
                           </div>

                           <div className="flex items-center gap-4">
                              <MessageCircle
                                 className="shrink-0 text-[#B18A58]"
                                 size={22}
                              />
                              <div>
                                 <p className="font-semibold">
                                    {isHindi ? "कस्टमर सपोर्ट" : "Customer Support"}
                                 </p>
                                 <p className="mt-1 text-sm text-white/60">
                                    {isHindi
                                       ? "हम आपकी सहायता के लिए तैयार हैं।"
                                       : "We're happy to help you."}
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="mt-12 border-t border-white/15 pt-8">
                        <p className="mb-5 text-sm text-white/60">
                           {isHindi
                              ? "हमारे सोशल मीडिया पर जुड़ें"
                              : "Connect with us on social media"}
                        </p>

                        <a
                           href="https://www.instagram.com/"
                           target="_blank"
                           rel="noreferrer"
                           className="inline-flex items-center gap-3 border border-white/20 px-5 py-3 text-sm transition hover:border-[#B18A58] hover:text-[#B18A58]"
                        >
                           {/* <Instagram size={18} /> */}
                           Instagram
                           <ArrowRight size={15} />
                        </a>
                     </div>
                  </motion.div>
               </div>
            </section>
         </main>

         <Footer />
      </>
   );
}


