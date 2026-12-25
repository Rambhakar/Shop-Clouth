
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
   UserRound,
   Package,
   MapPin,
   Settings,
   LogOut,
   ShoppingBag,
   ArrowRight,
   Mail,
   Phone,
   Edit3,
   Plus,
   Trash2,
   ShieldCheck,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/common/Button";
import { useLanguage } from "../context/LanguageContext";

type Tab = "profile" | "orders" | "addresses" | "settings";

interface Address {
   id: number;
   name: string;
   phone: string;
   address: string;
   city: string;
   pincode: string;
   isDefault: boolean;
}

const Account = () => {
   const { isHindi } = useLanguage();

   const [activeTab, setActiveTab] = useState<Tab>("profile");

   const [profile, setProfile] = useState({
      firstName: "Ram",
      lastName: "Sharma",
      email: "customer@example.com",
      phone: "9876543210",
   });

   const [editingProfile, setEditingProfile] = useState(false);

   const [addresses, setAddresses] = useState<Address[]>([
      {
         id: 1,
         name: "Ram Sharma",
         phone: "9876543210",
         address: "123 Main Road, Near City Centre",
         city: "Jodhpur",
         pincode: "342001",
         isDefault: true,
      },
   ]);

   const [showAddressForm, setShowAddressForm] = useState(false);

   const [newAddress, setNewAddress] = useState({
      name: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
   });

   const [notifications, setNotifications] = useState(true);
   const [newsletter, setNewsletter] = useState(true);

   const tabs = [
      {
         id: "profile" as Tab,
         label: isHindi ? "मेरी प्रोफाइल" : "My Profile",
         icon: UserRound,
      },
      {
         id: "orders" as Tab,
         label: isHindi ? "मेरे ऑर्डर" : "My Orders",
         icon: Package,
      },
      {
         id: "addresses" as Tab,
         label: isHindi ? "पते" : "Addresses",
         icon: MapPin,
      },
      {
         id: "settings" as Tab,
         label: isHindi ? "सेटिंग्स" : "Settings",
         icon: Settings,
      },
   ];

   const updateProfile = (
      field: keyof typeof profile,
      value: string
   ) => {
      setProfile((previous) => ({
         ...previous,
         [field]: value,
      }));
   };

   const addAddress = () => {
      if (
         !newAddress.name.trim() ||
         !newAddress.phone.trim() ||
         !newAddress.address.trim() ||
         !newAddress.city.trim() ||
         !/^\d{6}$/.test(newAddress.pincode)
      ) {
         return;
      }

      setAddresses((previous) => [
         ...previous,
         {
            ...newAddress,
            id: Date.now(),
            isDefault: previous.length === 0,
         },
      ]);

      setNewAddress({
         name: "",
         phone: "",
         address: "",
         city: "",
         pincode: "",
      });

      setShowAddressForm(false);
   };

   const removeAddress = (id: number) => {
      setAddresses((previous) => {
         const updated = previous.filter((item) => item.id !== id);

         if (updated.length > 0 && !updated.some((item) => item.isDefault)) {
            updated[0].isDefault = true;
         }

         return updated;
      });
   };

   const setDefaultAddress = (id: number) => {
      setAddresses((previous) =>
         previous.map((item) => ({
            ...item,
            isDefault: item.id === id,
         }))
      );
   };

   const renderProfile = () => (
      <div>
         <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
               <h2 className="font-serif text-2xl text-[#29251F]">
                  {isHindi ? "व्यक्तिगत जानकारी" : "Personal Information"}
               </h2>
               <p className="mt-2 text-sm text-[#827A70]">
                  {isHindi
                     ? "अपनी प्रोफाइल जानकारी मैनेज करें।"
                     : "Manage your personal account information."}
               </p>
            </div>

            <button
               onClick={() => setEditingProfile(!editingProfile)}
               className="inline-flex items-center gap-2 rounded-full border border-[#E5DBCD] px-5 py-3 text-sm font-semibold text-[#29251F] hover:border-[#B18A58]"
            >
               <Edit3 size={16} />
               {editingProfile
                  ? isHindi
                     ? "रद्द करें"
                     : "Cancel"
                  : isHindi
                     ? "एडिट करें"
                     : "Edit Profile"}
            </button>
         </div>

         <div className="grid gap-5 sm:grid-cols-2">
            {(
               [
                  ["firstName", isHindi ? "पहला नाम" : "First Name"],
                  ["lastName", isHindi ? "अंतिम नाम" : "Last Name"],
                  ["email", "Email"],
                  ["phone", isHindi ? "मोबाइल नंबर" : "Phone Number"],
               ] as const
            ).map(([field, label]) => (
               <div key={field}>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#827A70]">
                     {label}
                  </label>

                  <input
                     value={profile[field]}
                     disabled={!editingProfile}
                     onChange={(event) =>
                        updateProfile(field, event.target.value)
                     }
                     className="mt-2 w-full rounded-xl border border-[#E5DBCD] bg-[#F7F1E7] px-4 py-3.5 text-sm text-[#29251F] outline-none focus:border-[#B18A58] disabled:opacity-80"
                  />
               </div>
            ))}
         </div>

         {editingProfile && (
            <Button
               variant="primary"
               className="mt-7"
               onClick={() => setEditingProfile(false)}
            >
               {isHindi ? "सेव करें" : "Save Changes"}
            </Button>
         )}

         <div className="mt-9 rounded-2xl bg-[#F7F1E7] p-5">
            <div className="flex items-center gap-3">
               <ShieldCheck className="text-[#B18A58]" size={23} />
               <div>
                  <h3 className="text-sm font-semibold text-[#29251F]">
                     {isHindi ? "आपका अकाउंट" : "Account Information"}
                  </h3>
                  <p className="mt-1 text-xs text-[#827A70]">
                     {isHindi
                        ? "यह एक डेमो ग्राहक प्रोफाइल है।"
                        : "This is a demo customer profile."}
                  </p>
               </div>
            </div>
         </div>
      </div>
   );

   const renderOrders = () => {
      let demoOrders: any[] = [];

      try {
         demoOrders = JSON.parse(
            localStorage.getItem("shop-clouth-demo-orders") || "[]"
         );
      } catch {
         demoOrders = [];
      }

      return (
         <div>
            <h2 className="font-serif text-2xl text-[#29251F]">
               {isHindi ? "मेरे ऑर्डर" : "My Orders"}
            </h2>

            <p className="mt-2 text-sm text-[#827A70]">
               {isHindi
                  ? "आपके डेमो ऑर्डर यहां दिखाई देंगे।"
                  : "Your demo orders will appear here."}
            </p>

            {demoOrders.length === 0 ? (
               <div className="mt-8 rounded-2xl bg-[#F7F1E7] px-5 py-12 text-center">
                  <Package
                     size={35}
                     className="mx-auto mb-4 text-[#B18A58]"
                  />

                  <h3 className="font-serif text-xl text-[#29251F]">
                     {isHindi ? "अभी कोई ऑर्डर नहीं" : "No Orders Yet"}
                  </h3>

                  <p className="mt-2 text-sm text-[#827A70]">
                     {isHindi
                        ? "शॉपिंग शुरू करें और अपना पहला ऑर्डर करें।"
                        : "Start shopping and place your first order."}
                  </p>

                  <Link to="/shop" className="mt-6 inline-block">
                     <Button variant="primary">
                        {isHindi ? "शॉपिंग करें" : "Shop Now"}
                     </Button>
                  </Link>
               </div>
            ) : (
               <div className="mt-7 space-y-4">
                  {demoOrders
                     .slice()
                     .reverse()
                     .map((order) => (
                        <div
                           key={order.orderNumber}
                           className="rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-5"
                        >
                           <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                 <p className="text-xs text-[#827A70]">
                                    {isHindi ? "ऑर्डर नंबर" : "Order Number"}
                                 </p>
                                 <h3 className="mt-1 font-semibold text-[#29251F]">
                                    {order.orderNumber}
                                 </h3>
                              </div>

                              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                 {isHindi ? "डेमो बनाया गया" : "Demo Created"}
                              </span>
                           </div>

                           <div className="mt-5 border-t border-[#D9CDBB] pt-4">
                              <p className="text-sm text-[#827A70]">
                                 {order.items?.length || 0}{" "}
                                 {isHindi ? "आइटम" : "items"}
                              </p>

                              <p className="mt-2 font-serif text-xl font-bold text-[#B18A58]">
                                 ₹{Number(order.total).toLocaleString("en-IN")}
                              </p>

                              <p className="mt-2 text-xs text-[#827A70]">
                                 {new Date(order.createdAt).toLocaleDateString("en-IN")}
                              </p>
                           </div>
                        </div>
                     ))}
               </div>
            )}
         </div>
      );
   };

   const renderAddresses = () => (
      <div>
         <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
               <h2 className="font-serif text-2xl text-[#29251F]">
                  {isHindi ? "सेव किए गए पते" : "Saved Addresses"}
               </h2>
               <p className="mt-2 text-sm text-[#827A70]">
                  {isHindi
                     ? "अपने डिलीवरी पते मैनेज करें।"
                     : "Manage your delivery addresses."}
               </p>
            </div>

            <button
               onClick={() => setShowAddressForm(!showAddressForm)}
               className="inline-flex items-center gap-2 rounded-full bg-[#29251F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B18A58]"
            >
               <Plus size={17} />
               {isHindi ? "नया पता" : "Add Address"}
            </button>
         </div>

         {showAddressForm && (
            <div className="mb-6 rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-5">
               <h3 className="mb-5 font-serif text-xl text-[#29251F]">
                  {isHindi ? "नया पता जोड़ें" : "Add New Address"}
               </h3>

               <div className="grid gap-4 sm:grid-cols-2">
                  {(
                     [
                        ["name", "Full Name"],
                        ["phone", "Phone Number"],
                        ["address", "Full Address"],
                        ["city", "City"],
                        ["pincode", "PIN Code"],
                     ] as const
                  ).map(([field, label]) => (
                     <input
                        key={field}
                        value={newAddress[field]}
                        onChange={(event) =>
                           setNewAddress((previous) => ({
                              ...previous,
                              [field]: event.target.value,
                           }))
                        }
                        placeholder={label}
                        maxLength={field === "pincode" ? 6 : undefined}
                        className="rounded-xl border border-[#E5DBCD] bg-white px-4 py-3 text-sm outline-none focus:border-[#B18A58]"
                     />
                  ))}
               </div>

               <div className="mt-5 flex gap-3">
                  <Button onClick={addAddress}>
                     {isHindi ? "पता सेव करें" : "Save Address"}
                  </Button>

                  <Button
                     variant="outline"
                     onClick={() => setShowAddressForm(false)}
                  >
                     {isHindi ? "रद्द करें" : "Cancel"}
                  </Button>
               </div>
            </div>
         )}

         {addresses.length === 0 ? (
            <div className="rounded-2xl bg-[#F7F1E7] p-10 text-center text-sm text-[#827A70]">
               {isHindi ? "कोई पता सेव नहीं है।" : "No saved addresses."}
            </div>
         ) : (
            <div className="space-y-4">
               {addresses.map((address) => (
                  <div
                     key={address.id}
                     className="rounded-2xl border border-[#E5DBCD] bg-[#F7F1E7] p-5"
                  >
                     <div className="flex items-start justify-between gap-3">
                        <div>
                           <h3 className="font-semibold text-[#29251F]">
                              {address.name}
                           </h3>
                           <p className="mt-2 text-sm text-[#625A50]">
                              {address.address}
                           </p>
                           <p className="mt-1 text-sm text-[#625A50]">
                              {address.city} - {address.pincode}
                           </p>
                           <p className="mt-2 text-xs text-[#827A70]">
                              {address.phone}
                           </p>
                        </div>

                        <button
                           onClick={() => removeAddress(address.id)}
                           className="rounded-full p-2 text-red-500 hover:bg-red-50"
                           aria-label="Delete address"
                        >
                           <Trash2 size={17} />
                        </button>
                     </div>

                     <div className="mt-4 border-t border-[#D9CDBB] pt-4">
                        {address.isDefault ? (
                           <span className="text-xs font-semibold text-green-700">
                              {isHindi ? "डिफॉल्ट पता" : "DEFAULT ADDRESS"}
                           </span>
                        ) : (
                           <button
                              onClick={() => setDefaultAddress(address.id)}
                              className="text-xs font-semibold text-[#B18A58] hover:underline"
                           >
                              {isHindi
                                 ? "डिफॉल्ट बनाएं"
                                 : "Set as Default"}
                           </button>
                        )}
                     </div>
                  </div>
               ))}
            </div>
         )}
      </div>
   );

   const renderSettings = () => (
      <div>
         <h2 className="font-serif text-2xl text-[#29251F]">
            {isHindi ? "अकाउंट सेटिंग्स" : "Account Settings"}
         </h2>

         <p className="mt-2 text-sm text-[#827A70]">
            {isHindi
               ? "अपनी अकाउंट प्राथमिकताएं मैनेज करें।"
               : "Manage your account preferences."}
         </p>

         <div className="mt-8 space-y-5">
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#E5DBCD] bg-[#F7F1E7] p-5">
               <div>
                  <p className="text-sm font-semibold text-[#29251F]">
                     {isHindi ? "नोटिफिकेशन" : "Notifications"}
                  </p>
                  <p className="mt-1 text-xs text-[#827A70]">
                     {isHindi
                        ? "अपडेट प्राप्त करें"
                        : "Receive account updates"}
                  </p>
               </div>

               <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(event) =>
                     setNotifications(event.target.checked)
                  }
                  className="h-5 w-5 accent-[#B18A58]"
               />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#E5DBCD] bg-[#F7F1E7] p-5">
               <div>
                  <p className="text-sm font-semibold text-[#29251F]">
                     {isHindi ? "न्यूज़लेटर" : "Newsletter"}
                  </p>
                  <p className="mt-1 text-xs text-[#827A70]">
                     {isHindi
                        ? "नए ऑफर्स और कलेक्शन की जानकारी"
                        : "Receive new collection and offer updates"}
                  </p>
               </div>

               <input
                  type="checkbox"
                  checked={newsletter}
                  onChange={(event) =>
                     setNewsletter(event.target.checked)
                  }
                  className="h-5 w-5 accent-[#B18A58]"
               />
            </label>

            <button
               onClick={() => {
                  setProfile({
                     firstName: "",
                     lastName: "",
                     email: "",
                     phone: "",
                  });
                  setAddresses([]);
                  setActiveTab("profile");
               }}
               className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
            >
               <LogOut size={17} />
               {isHindi ? "डेमो प्रोफाइल रीसेट करें" : "Reset Demo Profile"}
            </button>
         </div>
      </div>
   );

   return (
      <div className="min-h-screen bg-[#FCFAF6]">
         <Navbar />

         <main>
            <section className="bg-[#29251F] px-5 py-12 text-white">
               <div className="container mx-auto">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B77F]">
                     {isHindi ? "आपका अकाउंट" : "YOUR ACCOUNT"}
                  </p>

                  <h1 className="mt-3 font-serif text-4xl sm:text-5xl">
                     {isHindi ? "मेरा अकाउंट" : "My Account"}
                  </h1>

                  <p className="mt-3 text-sm text-[#D4C9B9]">
                     {isHindi
                        ? "अपनी प्रोफाइल और शॉपिंग जानकारी मैनेज करें।"
                        : "Manage your profile and shopping experience."}
                  </p>
               </div>
            </section>

            <section className="section-padding">
               <div className="container mx-auto">
                  <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr]">
                     {/* Sidebar */}
                     <aside className="rounded-2xl border border-[#E5DBCD] bg-white p-5">
                        <div className="mb-6 flex items-center gap-3 border-b border-[#E5DBCD] pb-5">
                           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#29251F] font-serif text-lg text-[#D9B77F]">
                              {profile.firstName.charAt(0) || "U"}
                           </div>

                           <div className="min-w-0">
                              <h3 className="truncate font-semibold text-[#29251F]">
                                 {profile.firstName || "Customer"}{" "}
                                 {profile.lastName}
                              </h3>
                              <p className="truncate text-xs text-[#827A70]">
                                 {profile.email}
                              </p>
                           </div>
                        </div>

                        <nav className="space-y-2">
                           {tabs.map((tab) => {
                              const Icon = tab.icon;

                              return (
                                 <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${activeTab === tab.id
                                          ? "bg-[#29251F] text-white"
                                          : "text-[#625A50] hover:bg-[#F7F1E7]"
                                       }`}
                                 >
                                    <Icon size={18} />
                                    {tab.label}
                                 </button>
                              );
                           })}
                        </nav>

                        <div className="mt-6 border-t border-[#E5DBCD] pt-5">
                           <Link
                              to="/shop"
                              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#B18A58] hover:text-[#29251F]"
                           >
                              <ShoppingBag size={18} />
                              {isHindi ? "शॉपिंग करें" : "Continue Shopping"}
                           </Link>
                        </div>
                     </aside>

                     {/* Content */}
                     <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="min-h-[450px] rounded-2xl border border-[#E5DBCD] bg-white p-6 sm:p-8"
                     >
                        {activeTab === "profile" && renderProfile()}
                        {activeTab === "orders" && renderOrders()}
                        {activeTab === "addresses" && renderAddresses()}
                        {activeTab === "settings" && renderSettings()}
                     </motion.div>
                  </div>
               </div>
            </section>
         </main>

         <Footer />
      </div>
   );
};

export default Account;
