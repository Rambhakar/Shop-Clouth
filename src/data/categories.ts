
export interface Category {
   id: number;
   name: string;
   hindiName: string;
   slug: string;
   description: string;
   hindiDescription: string;
   image: string;
   productCount: number;
   featured: boolean;
}

export const categories: Category[] = [
   {
      id: 1,
      name: "Men's Collection",
      hindiName: "पुरुषों का कलेक्शन",
      slug: "men",
      description: "Discover modern styles for every occasion.",
      hindiDescription: "हर मौके के लिए शानदार और मॉडर्न स्टाइल।",
      image:
         "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900",
      productCount: 120,
      featured: true,
   },
   {
      id: 2,
      name: "Women's Collection",
      hindiName: "महिलाओं का कलेक्शन",
      slug: "women",
      description: "Elegant fashion made for your personality.",
      hindiDescription: "आपकी पर्सनैलिटी के लिए खूबसूरत फैशन।",
      image:
         "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      productCount: 180,
      featured: true,
   },
   {
      id: 3,
      name: "Kids Collection",
      hindiName: "बच्चों का कलेक्शन",
      slug: "kids",
      description: "Cute, comfortable and playful fashion.",
      hindiDescription: "बच्चों के लिए प्यारा और आरामदायक फैशन।",
      image:
         "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900",
      productCount: 85,
      featured: true,
   },
   {
      id: 4,
      name: "Accessories",
      hindiName: "फैशन एक्सेसरीज़",
      slug: "accessories",
      description: "Complete your look with the perfect details.",
      hindiDescription: "अपने लुक को खास एक्सेसरीज़ से पूरा करें।",
      image:
         "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=900",
      productCount: 65,
      featured: true,
   },
];

export const getCategoryBySlug = (slug: string) =>
   categories.find((category) => category.slug === slug);

export const getFeaturedCategories = () =>
   categories.filter((category) => category.featured);
