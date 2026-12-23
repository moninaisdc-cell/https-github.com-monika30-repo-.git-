const BRIDAL_PRODUCTS = [
  {
    id: "gown-ivory-lace",
    title: "Celeste Ivory Lace A-Line Wedding Gown",
    category: "Wedding Gowns",
    price: 899,
    oldPrice: 1299,
    rating: 4.9,
    reviews: 412,
    express: true,
    badge: "Bestseller",
    icon: "👰",
    gradient: "linear-gradient(135deg, #c9a79d, #7f4d57)",
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    description:
      "Romantic Chantilly lace bodice paired with a flowing tulle A-line skirt, pearl back buttons, and a sweeping chapel train."
  },
  {
    id: "gown-satin-mermaid",
    title: "Evelyn Off-Shoulder Satin Mermaid Gown",
    category: "Wedding Gowns",
    price: 1140,
    oldPrice: 1490,
    rating: 4.8,
    reviews: 286,
    express: true,
    badge: "Designer Pick",
    icon: "🤍",
    gradient: "linear-gradient(135deg, #d8c3b8, #8c6a64)",
    sizes: ["XS", "S", "M", "L", "Custom"],
    description:
      "Sculpted duchesse satin silhouette with soft off-shoulder draping, boned corset support, and covered button detailing."
  },
  {
    id: "lehenga-crimson-zardozi",
    title: "Maharani Crimson Velvet Zardozi Bridal Lehenga",
    category: "Bridal Lehengas",
    price: 1280,
    oldPrice: 1650,
    rating: 4.9,
    reviews: 534,
    express: true,
    badge: "Top Rated",
    icon: "💃",
    gradient: "linear-gradient(135deg, #8e2438, #4b1220)",
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    description:
      "Heirloom micro-velvet lehenga richly hand-embroidered with antique gold zardozi motifs, paired with a sheer double dupatta."
  },
  {
    id: "lehenga-blush-organza",
    title: "Aarna Blush Pink Floral Embroidered Lehenga",
    category: "Bridal Lehengas",
    price: 649,
    oldPrice: 899,
    rating: 4.7,
    reviews: 198,
    express: false,
    badge: "Trending",
    icon: "🌸",
    gradient: "linear-gradient(135deg, #e5a3b0, #9d5466)",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Lightweight pastel organza lehenga featuring delicate resham florals, mirror accents, and a scalloped hem."
  },
  {
    id: "saree-kanjeevaram-gold",
    title: "Kanchipuram Pure Silk Gold Zari Bridal Saree",
    category: "Sarees",
    price: 540,
    oldPrice: 720,
    rating: 4.8,
    reviews: 342,
    express: true,
    badge: "Handwoven",
    icon: "✨",
    gradient: "linear-gradient(135deg, #c79a4b, #7a4b1f)",
    sizes: ["Free Size + Unstitched Blouse", "Custom Blouse"],
    description:
      "Lustrous pure mulberry silk saree woven with traditional temple borders and rich antique gold zari pallu."
  },
  {
    id: "saree-red-banarasi",
    title: "Royal Ruby Banarasi Brocade Bridal Saree",
    category: "Sarees",
    price: 429,
    oldPrice: 599,
    rating: 4.6,
    reviews: 274,
    express: true,
    badge: "Deal of the Day",
    icon: "🧣",
    gradient: "linear-gradient(135deg, #a82034, #5e1324)",
    sizes: ["Free Size + Unstitched Blouse", "Custom Blouse"],
    description:
      "Classic Banarasi silk weave accented with intricate floral jaal brocade and a matching raw silk blouse piece."
  },
  {
    id: "reception-champagne-sequin",
    title: "Noelle Champagne Sequin Reception Gown",
    category: "Reception Dresses",
    price: 389,
    oldPrice: 520,
    rating: 4.7,
    reviews: 165,
    express: true,
    badge: "New Arrival",
    icon: "🥂",
    gradient: "linear-gradient(135deg, #d7b793, #7c5840)",
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Glamorous champagne tulle evening gown encrusted with hand-sewn micro sequins and a flattering sweetheart neckline."
  },
  {
    id: "reception-emerald-silk",
    title: "Seraphina Emerald Silk Slip Reception Dress",
    category: "Reception Dresses",
    price: 279,
    oldPrice: 369,
    rating: 4.5,
    reviews: 121,
    express: false,
    badge: "Limited Stock",
    icon: "💚",
    gradient: "linear-gradient(135deg, #2d6f5c, #183d35)",
    sizes: ["XS", "S", "M", "L"],
    description:
      "Fluid bias-cut charmeuse reception dress with delicate criss-cross back straps and a subtle side slit."
  },
  {
    id: "veil-pearl-cathedral",
    title: "Lumina Pearl-Scattered Cathedral Bridal Veil",
    category: "Veils & Accessories",
    price: 129,
    oldPrice: 179,
    rating: 4.8,
    reviews: 489,
    express: true,
    badge: "Bestseller",
    icon: "🪽",
    gradient: "linear-gradient(135deg, #cbbdc4, #7c6872)",
    sizes: ["Fingertip", "Cathedral"],
    description:
      "Sheer illusion tulle veil hand-studded with luminous ivory pearls and secured with a hidden gold comb."
  },
  {
    id: "accessories-kundan-set",
    title: "Aurelia Kundan & Pearl Bridal Jewelry Set",
    category: "Veils & Accessories",
    price: 195,
    oldPrice: 280,
    rating: 4.7,
    reviews: 230,
    express: true,
    badge: "Gift Ready",
    icon: "💎",
    gradient: "linear-gradient(135deg, #bfa07a, #644732)",
    sizes: ["One Size"],
    description:
      "Statement choker necklace with matching chandbali earrings and maang tikka finished in 22k gold plating."
  },
  {
    id: "shoes-ivory-block",
    title: "Claire Ivory Pearl Satin Bridal Block Heels",
    category: "Bridal Shoes",
    price: 149,
    oldPrice: 199,
    rating: 4.6,
    reviews: 318,
    express: true,
    badge: "Comfort Fit",
    icon: "👠",
    gradient: "linear-gradient(135deg, #d7c5c9, #8d6d76)",
    sizes: ["US 6", "US 7", "US 8", "US 9", "US 10"],
    description:
      "Cushioned ivory satin block heels with ankle pearl strap designed for effortless all-day ceremony and dance comfort."
  },
  {
    id: "shoes-gold-juttis",
    title: "Noor Hand-Embroidered Gold Bridal Juttis",
    category: "Bridal Shoes",
    price: 89,
    oldPrice: 129,
    rating: 4.4,
    reviews: 154,
    express: false,
    badge: "Value Pick",
    icon: "🥿",
    gradient: "linear-gradient(135deg, #d0a86f, #7d592b)",
    sizes: ["US 6", "US 7", "US 8", "US 9"],
    description:
      "Soft leather bridal flats adorned with dabka and pearl beadwork—ideal for pairing with lehengas and sarees."
  }
];

const CATEGORIES = [
  "All",
  "Wedding Gowns",
  "Bridal Lehengas",
  "Sarees",
  "Reception Dresses",
  "Veils & Accessories",
  "Bridal Shoes"
];
