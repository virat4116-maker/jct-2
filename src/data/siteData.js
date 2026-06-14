// ============================================================
//  JCT SITE DATA — Central source of truth for all content
// ============================================================

export const COMPANY = {
  name: "Jai Chanda Traders",
  brand: "JCT",
  tagline: "Forged in Carbon. Built for Industry.",
  subTagline: "Premium Carbon & Industrial Manufacturing Products",
  founded: 1998,
  email: "info@jaichandatraders.com",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "Plot No. 42, Industrial Area Phase-II, Delhi – 110020, India",
  gst: "07ABCDE1234F1Z5",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6785!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
};

// ============================================================
//  🎬 MEDIA CONFIG — Background Images & Videos
//  Drop files into public/images/backgrounds/ and public/videos/
//  Set value to null to disable (uses SVG pattern instead)
// ============================================================
export const MEDIA = {
  // ── HERO SECTION ──
  heroBgImage:    "/images/backgrounds/hero-bg.jpg",      // ← DROP: hero-bg.jpg
  heroVideo:      "/videos/hero-video.mp4",               // ← DROP: hero-video.mp4 (muted loop)
  // Set heroVideo to null if you only want image, not video:
  // heroVideo: null,

  // ── PAGE HERO BACKGROUNDS ──
  aboutBg:        "/images/backgrounds/about-bg.jpg",     // ← DROP: about-bg.jpg
  productsBg:     "/images/backgrounds/products-bg.jpg",  // ← DROP: products-bg.jpg
  industriesBg:   "/images/backgrounds/industries-bg.jpg",// ← DROP: industries-bg.jpg
  contactBg:      "/images/backgrounds/contact-bg.jpg",   // ← DROP: contact-bg.jpg

  // ── SECTION BACKGROUNDS ──
  factoryBg:      "/images/backgrounds/factory-bg.jpg",   // ← DROP: factory-bg.jpg  (manufacturing section)
  ctaBg:          "/images/backgrounds/cta-bg.jpg",       // ← DROP: cta-bg.jpg      (red CTA block)

  // ── COMPANY / ABOUT ──
  teamPhoto:      "/images/backgrounds/team-photo.jpg",   // ← DROP: team-photo.jpg  (about page team)
  warehousePhoto: "/images/backgrounds/warehouse.jpg",    // ← DROP: warehouse.jpg   (about page)
};

export const STATS = [
  { value: 25, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Products in Portfolio" },
  { value: 12, suffix: "+", label: "Sub-brands & Divisions" },
  { value: 1200, suffix: "+", label: "Clients Nationwide" },
  { value: 18, suffix: "", label: "States Served" },
  { value: 99, suffix: "%", label: "Client Retention Rate" },
];

export const BRANDS = [
  {
    id: "jct-carbon",
    name: "JCT Carbon",
    short: "JCTC",
    tagline: "The Backbone of Industry",
    description: "Our flagship carbon product line, supplying premium-grade Carbon Black (Powder & Granule grades), Activated Carbon, and specialty carbons to rubber, paint, plastic, and coating industries across India.",
    color: "#D42A0A",
    accentColor: "#ff5533",
    products: ["Carbon Black – ASP (Powder)", "Carbon Black – KP (Powder)", "Carbon Black – WP (Powder)", "JCT Granule (Granule)", "KD Granule (Granule)"],
    icon: "⬡",
  },
  {
    id: "jct-graphite",
    name: "JCT Graphite",
    short: "JCTG",
    tagline: "Precision in Every Layer",
    description: "High-purity graphite products including flake graphite, expandable graphite, and colloidal dispersions — engineered for energy, lubricants, and refractory applications.",
    color: "#555555",
    accentColor: "#888888",
    products: ["Flake Graphite", "Expanded Graphite", "Colloidal Graphite", "Graphite Electrodes", "Graphite Powder"],
    icon: "◈",
  },
  {
    id: "jct-chem",
    name: "JCT Chem",
    short: "JCTCH",
    tagline: "Molecules That Move Industry",
    description: "Industrial chemicals and mineral products including Zinc Oxide (multiple grades), Precipitated Calcium Carbonate, Talc Powder, and China Clay for rubber, paint, plastics, and paper industries.",
    color: "#0077aa",
    accentColor: "#33aadd",
    products: ["Zinc Oxide – Gold N", "Zinc Oxide – Platinum", "Zinc Oxide – Diamond", "Precipitated Calcium Carbonate (PCC)", "Talc Powder (Super Quality)", "China Clay (High Whiteness)"],
    icon: "⚗",
  },
  {
    id: "jct-poly",
    name: "JCT Poly",
    short: "JCTP",
    tagline: "Engineering Polymers for Tomorrow",
    description: "Advanced polymer compounds, masterbatches, and specialty blends for automotive, packaging, electrical insulation, and consumer goods sectors.",
    color: "#c88800",
    accentColor: "#ffaa00",
    products: ["Carbon Black Masterbatch", "Color Masterbatch", "EPDM Compounds", "Nitrile Compounds", "Reclaim Rubber"],
    icon: "◉",
  },
];

// ============================================================
//  📸 PRODUCT IMAGES — Drop your image files into:
//  public/images/products/
//  Then set image: "/images/products/YOUR-FILE.jpg" below
//  Set image: null to show the icon placeholder instead
// ============================================================
export const PRODUCTS = [
  // ── CARBON BLACK (POWDER GRADES) ──
  {
    id: "cb-asp",
    category: "Carbon Black",
    brand: "JCT Carbon",
    name: "Carbon Black – ASP",
    description: "Powder grade carbon black for general rubber, tyres, and industrial applications. Delivers high reinforcement and excellent tensile strength.",
    specs: ["Type: Powder", "Application: General Rubber", "Application: Tyres", "Application: Industrial"],
    image: "/images/products/cb-asp.jpg",        // ← DROP: cb-asp.jpg in public/images/products/
    badge: "Best Seller",
  },
  {
    id: "cb-kp",
    category: "Carbon Black",
    brand: "JCT Carbon",
    name: "Carbon Black – KP",
    description: "Premium powder grade carbon black designed for tubes, footwear, and industrial goods — providing superior abrasion resistance.",
    specs: ["Type: Powder", "Application: Tubes", "Application: Footwear", "Application: Industrial Goods"],
    image: "/images/products/cb-kp.jpg",         // ← DROP: cb-kp.jpg in public/images/products/
    badge: null,
  },
  {
    id: "cb-wp",
    category: "Carbon Black",
    brand: "JCT Carbon",
    name: "Carbon Black – WP",
    description: "Specialty powder carbon black optimized for rubber compounds and polymer applications requiring consistent dispersion.",
    specs: ["Type: Powder", "Application: Rubber Compounds", "Application: Polymer Applications"],
    image: "/images/products/cb-wp.jpg",         // ← DROP: cb-wp.jpg in public/images/products/
    badge: null,
  },
  // ── CARBON BLACK (GRANULE GRADES) ──
  {
    id: "cb-jct-granule",
    category: "Carbon Black",
    brand: "JCT Carbon",
    name: "JCT Granule",
    description: "Granule grade carbon black for tyres, rubber goods, and industrial applications — preferred for dust-free handling and easy mixing.",
    specs: ["Type: Granule", "Application: Tyres", "Application: Rubber Goods", "Application: Industrial"],
    image: "/images/products/cb-jct-granule.jpg", // ← DROP: cb-jct-granule.jpg in public/images/products/
    badge: "Premium",
  },
  {
    id: "cb-kd-granule",
    category: "Carbon Black",
    brand: "JCT Carbon",
    name: "KD Granule",
    description: "Heavy-duty granule carbon black engineered for tubes, conveyor belts, and moulded goods with excellent structural integrity.",
    specs: ["Type: Granule", "Application: Tubes", "Application: Conveyor Belts", "Application: Moulded Goods"],
    image: "/images/products/cb-kd-granule.jpg",  // ← DROP: cb-kd-granule.jpg in public/images/products/
    badge: null,
  },
  // ── ZINC OXIDE ──
  {
    id: "zno-gold-n",
    category: "Zinc Oxide",
    brand: "JCT Chem",
    name: "Zinc Oxide – Gold N",
    description: "High-quality zinc oxide with ZnO min 65%, fine white to creamish free flowing powder. Ideal as rubber activator and catalyst acid absorber.",
    specs: ["ZnO (Min): 65%", "Surface Area: Min. 40 m²/g", "Moisture (@105°C): Max. 1.5%", "Applications: Rubber Activator, Catalysts (Acid Absorber)"],
    image: "/images/products/zno-gold-n.jpg",    // ← DROP: zno-gold-n.jpg in public/images/products/
    badge: null,
  },
  {
    id: "zno-platinum",
    category: "Zinc Oxide",
    brand: "JCT Chem",
    name: "Zinc Oxide – Platinum",
    description: "High purity fine powder zinc oxide with ZnO min 80%. Excellent for rubber applications, catalysts, and acid absorption.",
    specs: ["ZnO (Min): 80%", "Surface Area: Min. 40 m²/g", "Moisture (@105°C): Max. 1.5%", "Applications: Rubber Activator, Catalysts (Acid Absorber)"],
    image: "/images/products/zno-platinum.jpg",  // ← DROP: zno-platinum.jpg in public/images/products/
    badge: null,
  },
  {
    id: "zno-diamond",
    category: "Zinc Oxide",
    brand: "JCT Chem",
    name: "Zinc Oxide – Diamond",
    description: "Ultra fine, ultra high purity zinc oxide with ZnO min 95%. Premium grade for high-performance rubber, tyres, and high performance compounds.",
    specs: ["ZnO (Min): 95%", "Surface Area: Min. 50 m²/g", "Moisture (@105°C): Max. 1.0%", "Applications: Premium Rubber, Tyres, High Performance Compounds"],
    image: "/images/products/zno-diamond.jpg",   // ← DROP: zno-diamond.jpg in public/images/products/
    badge: "Premium",
  },
  // ── MINERAL PRODUCTS ──
  {
    id: "pcc",
    category: "Mineral Products",
    brand: "JCT Chem",
    name: "Precipitated Calcium Carbonate (PCC)",
    description: "High whiteness, consistent particle size PCC with low oil absorption. Improves hardness and surface finish in rubber, plastic, paints, paper, sealants, and adhesives.",
    specs: ["High Whiteness", "Consistent Particle Size", "Low Oil Absorption", "Applications: Rubber, Plastic, Paints, Paper, Sealants, Adhesives"],
    image: "/images/products/pcc.jpg",           // ← DROP: pcc.jpg in public/images/products/
    badge: null,
  },
  {
    id: "talc-powder",
    category: "Mineral Products",
    brand: "JCT Chem",
    name: "Talc Powder (Super Quality)",
    description: "Super quality talc powder with high whiteness, excellent brightness & purity, and smooth texture. Enhances processability in plastics, paints, rubber, ceramics, and paper.",
    specs: ["High Whiteness", "Excellent Brightness & Purity", "Smooth Texture", "Applications: Plastics, Paints, Rubber, Ceramics, Paper, Detergents"],
    image: "/images/products/talc-powder.jpg",   // ← DROP: talc-powder.jpg in public/images/products/
    badge: null,
  },
  {
    id: "china-clay",
    category: "Mineral Products",
    brand: "JCT Chem",
    name: "China Clay (High Whiteness)",
    description: "High whiteness, high mesh China Clay with low oil absorption and excellent coverage. Used in paints, paper, plastics, rubber, ceramics, detergents, and inks.",
    specs: ["High Whiteness", "High Mesh", "Low Oil Absorption", "Applications: Paints, Paper, Plastics, Rubber, Ceramics, Detergents, Inks"],
    image: "/images/products/china-clay.jpg",    // ← DROP: china-clay.jpg in public/images/products/
    badge: null,
  },
  // ── GRAPHITE ──
  {
    id: "gph-flake",
    category: "Graphite",
    brand: "JCT Graphite",
    name: "Flake Graphite",
    description: "Natural crystalline flake graphite with high carbon content — ideal for lubricants, batteries, and crucible applications.",
    specs: ["Carbon Content: ≥95%", "Moisture: ≤0.5%", "Ash: ≤5%", "Mesh: -100 to +325"],
    image: "/images/products/gph-flake.jpg",     // ← DROP: gph-flake.jpg in public/images/products/
    badge: null,
  },
  {
    id: "gph-expanded",
    category: "Graphite",
    brand: "JCT Graphite",
    name: "Expanded Graphite",
    description: "Thermally exfoliated graphite used in flame retardants, seals, gaskets, and thermal management systems.",
    specs: ["Expansion Vol: ≥250 ml/g", "Carbon: ≥98%", "Sulphur: ≤3%", "Mesh: 50–200"],
    image: "/images/products/gph-expanded.jpg",  // ← DROP: gph-expanded.jpg in public/images/products/
    badge: "Premium",
  },
  // ── MASTERBATCH ──
  {
    id: "poly-mb",
    category: "Masterbatch",
    brand: "JCT Poly",
    name: "Carbon Black Masterbatch",
    description: "Pre-dispersed carbon black masterbatch in PE/PP carriers for consistent colouring and UV protection in plastics.",
    specs: ["CB Loading: 40–50%", "Carrier: LDPE/HDPE", "MFI: 2–4 g/10min", "Moisture: <0.1%"],
    image: "/images/products/poly-mb.jpg",       // ← DROP: poly-mb.jpg in public/images/products/
    badge: "New Launch",
  },
];

export const PRODUCT_CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

export const INDUSTRIES = [
  { name: "Tyre & Rubber", icon: "◎", description: "Carbon black, rubber chemicals, zinc oxide, and process oils for India's tyre manufacturing giants." },
  { name: "Paint & Coatings", icon: "▦", description: "Pigment-grade carbon, PCC, china clay, and talc for architectural, automotive, and industrial coatings." },
  { name: "Plastics & Polymers", icon: "⬡", description: "Masterbatches, fillers, china clay, talc, and PCC for plastic compounding and blown film." },
  { name: "Energy & Batteries", icon: "⚡", description: "Graphite and conductive carbons for energy storage, supercapacitors, and electrode production." },
  { name: "Water Treatment", icon: "◈", description: "Activated carbon solutions for municipal and industrial water purification applications." },
  { name: "Automotive", icon: "⬛", description: "Carbon black, zinc oxide, and rubber compounds for seals, hoses, belts, and NVH components." },
  { name: "Paper & Packaging", icon: "≋", description: "China clay, talc powder, and PCC for paper coating, packaging board, and print quality enhancement." },
  { name: "Ceramics & Detergents", icon: "▲", description: "China clay, talc, and mineral powders for ceramics, tiles, detergents, and ink manufacturing." },
];

export const WHY_JCT = [
  { icon: "◉", title: "25+ Years of Expertise", body: "A legacy built on deep material knowledge and consistent quality across thousands of product grades." },
  { icon: "▦", title: "Pan-India Distribution", body: "Robust logistics network covering 18+ states with on-time delivery commitments and real-time tracking." },
  { icon: "⬡", title: "ISO Certified Quality", body: "Stringent quality assurance at every stage — from sourcing to dispatch — backed by third-party testing." },
  { icon: "⚗", title: "Technical Support", body: "Dedicated application engineers who go beyond selling — delivering formulation and processing expertise." },
  { icon: "⬛", title: "Multi-Brand Portfolio", body: "4 specialist sub-brands under one roof, enabling single-vendor convenience for complex industrial requirements." },
  { icon: "◎", title: "Competitive Pricing", body: "Direct manufacturer relationships and scale economies allow us to offer industry-best pricing without compromising quality." },
];

export const CERTIFICATIONS = [
  { name: "ISO 9001:2015", body: "Bureau Veritas Certification", desc: "Quality Management System" },
  { name: "ISO 14001:2015", body: "TÜV Rheinland", desc: "Environmental Management System" },
  { name: "REACH Compliant", body: "European Chemical Regulation", desc: "Compliant Export Formulations" },
  { name: "BIS Registered", body: "Bureau of Indian Standards", desc: "Domestic Quality Certification" },
];

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Brands", path: "/brands" },
  { label: "Products", path: "/products" },
  { label: "Industries", path: "/industries" },
  { label: "Quality", path: "/quality" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];
