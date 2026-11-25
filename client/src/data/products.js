import categories from './categories';

/**
 * 12 Curated Sri Lankan Handcrafted Products
 * Complete with LKR base prices, craft specifications, categories, and artisan linkages.
 */
export const products = [
  {
    id: "prod-1",
    name: "Handwoven Dumbara Cushion Cover",
    artisanId: "art-rohini",
    artisanName: "Rohini Jayawardena",
    brandName: "Dumbara Heritage Looms",
    location: "Dumbara Valley, Kandy",
    price: 18500, // LKR
    category: "Dumbara Weaving",
    tab: "bestsellers",
    rating: 5.0,
    numReviews: 46,
    countInStock: 6,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["100% Handspun Organic Cotton", "Natural Indigo Botanical Dye"],
    description: "Woven on traditional pit looms in the historic Dumbara valley. Showcases ancestral geometric diamond motifs symbolizing protection, resilience, and tranquility.",
    dimensions: "45cm x 45cm (18\" x 18\")",
  },
  {
    id: "prod-2",
    name: "Golden Ceylon Silver Tips Tea (100g)",
    artisanId: "art-rohini",
    artisanName: "Uva Highlands Guild",
    brandName: "Single-Estate Nuwara Eliya",
    location: "Nuwara Eliya, High Altitude",
    price: 7800, // LKR
    category: "Ceylon Tea",
    tab: "bestsellers",
    rating: 4.95,
    numReviews: 89,
    countInStock: 25,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Hand-plucked Unopened Silver Buds", "Sun-dried Silk Leaves"],
    description: "The crown jewel of Ceylon teas. Grown at 6,200ft above sea level and hand-plucked before sunrise. Yields an exquisite golden liquor with delicate floral honey notes.",
    dimensions: "100g Airtight Glass Cask with Wood Stopper",
  },
  {
    id: "prod-3",
    name: "Traditional Gurulu Raksha Mask (Hand-Carved)",
    artisanId: "art-bandara",
    artisanName: "Bandara Wijesinghe",
    brandName: "Ruhunu Traditional Masks",
    location: "Ambalangoda, Southern Coast",
    price: 14500, // LKR
    category: "Wood Carving & Masks",
    tab: "new",
    rating: 4.9,
    numReviews: 32,
    countInStock: 4,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Seasoned Kaduru Wood", "Natural Mineral & Botanical Pigments"],
    description: "Carved entirely by hand using chisels from lightweight Kaduru wood. Features the mythical Gurulu bird symbolizing harmony and protection against negative energy.",
    dimensions: "30cm height x 24cm width",
  },
  {
    id: "prod-4",
    name: "Heavy Brass Traditional Oil Lamp (Pahana)",
    artisanId: "art-somapala",
    artisanName: "Somapala Gunasekara",
    brandName: "Pilimathalawa Brassworks",
    location: "Pilimathalawa, Kandy",
    price: 26000, // LKR
    category: "Wood Carving & Masks",
    tab: "bestsellers",
    rating: 5.0,
    numReviews: 28,
    countInStock: 3,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Solid Cast Golden Brass", "Hand-Chiseled Kandyan Crest"],
    description: "Lost-wax cast in solid brass with a majestic pinnacle Hansa bird finial. Designed for coconut oil and pure cotton wick ceremonial lighting.",
    dimensions: "42cm height, Weight: 3.4kg",
  },
  {
    id: "prod-5",
    name: "Pure Ceylon Alba Cinnamon Sticks (150g)",
    artisanId: "art-rohini",
    artisanName: "Mirissa Estate",
    brandName: "Southern Spice Cooperative",
    location: "Mirissa, Southern Province",
    price: 3400, // LKR
    category: "Spices & Botanicals",
    tab: "eco",
    rating: 5.0,
    numReviews: 73,
    countInStock: 40,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["100% Pure Ceylon Cinnamomum verum (True Cinnamon)"],
    description: "Hand-rolled ultra-thin quill feathers (Alba Grade). Naturally sweet with low coumarin levels. Hand-harvested and sun-cured in southern Sri Lanka.",
    dimensions: "150g Airtight Glass Jar",
  },
  {
    id: "prod-6",
    name: "Indigo Dumbara Handloom Throw Blanket",
    artisanId: "art-rohini",
    artisanName: "Rohini Jayawardena",
    brandName: "Dumbara Heritage Looms",
    location: "Dumbara Valley, Kandy",
    price: 16800, // LKR
    category: "Dumbara Weaving",
    tab: "new",
    rating: 4.85,
    numReviews: 21,
    countInStock: 5,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Handspun Cotton", "Organic Indigo Leaf Dye"],
    description: "A lightweight yet warm all-season handloom throw featuring traditional border stripes and hand-tied fringes, crafted over four days.",
    dimensions: "140cm x 200cm (55\" x 79\")",
  },
  {
    id: "prod-7",
    name: "Hand-Carved Coconut Shell Spoon Set (4 Pcs)",
    artisanId: "art-sunil",
    artisanName: "Matara Eco Craft",
    brandName: "Ruhunu Coconut Guild",
    location: "Matara, Southern Province",
    price: 2800, // LKR
    category: "Wood Carving & Masks",
    tab: "eco",
    rating: 4.9,
    numReviews: 54,
    countInStock: 18,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Upcycled Hard Coconut Shell", "Kithul Palm Wood Handle"],
    description: "Zero-waste kitchen spoons bound with natural non-toxic plant resin. Sealed exclusively with cold-pressed virgin coconut oil.",
    dimensions: "Set of 4 spoons (lengths 22cm - 28cm)",
  },
  {
    id: "prod-8",
    name: "Traditional Red Clay Teapot & 4 Cups",
    artisanId: "art-sunil",
    artisanName: "Sunil Fernando",
    brandName: "Kelani Terracotta Works",
    location: "Kelaniya, Western Province",
    price: 8900, // LKR
    category: "Stoneware & Pottery",
    tab: "bestsellers",
    rating: 4.95,
    numReviews: 39,
    countInStock: 7,
    isFeatured: true,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Kelani River Red Clay", "Kiln-Smoked Terracotta"],
    description: "Natural unglazed earthenware teapot with natural thermal retention. Enhances the organic aroma and flavor profile of pure Ceylon teas.",
    dimensions: "Teapot (750ml) + 4 Cups (150ml each)",
  },
  {
    id: "prod-9",
    name: "Organic Handloom Cotton Sarong",
    artisanId: "art-rohini",
    artisanName: "Rohini Jayawardena",
    brandName: "Dumbara Heritage Looms",
    location: "Dumbara Valley, Kandy",
    price: 6500, // LKR
    category: "Handloom Textiles",
    tab: "bestsellers",
    rating: 4.92,
    numReviews: 62,
    countInStock: 14,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["100% Breathable Handspun Cotton", "Azo-Free Dyes"],
    description: "Classic Sri Lankan checkered handloom sarong. Exceptionally breathable, soft, and hand-stitched for comfort in tropical climates.",
    dimensions: "2m length x 1.15m width",
  },
  {
    id: "prod-10",
    name: "Hand-Thrown Terracotta Curd Pot (Matte Finish)",
    artisanId: "art-sunil",
    artisanName: "Sunil Fernando",
    brandName: "Kelani Terracotta Works",
    location: "Kelaniya, Western Province",
    price: 3200, // LKR
    category: "Stoneware & Pottery",
    tab: "eco",
    rating: 4.88,
    numReviews: 44,
    countInStock: 20,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Natural Alluvium Red Clay", "Smoked Wood Firing"],
    description: "Authentic porous clay curd vessel designed to set traditional buffalo curd naturally by wicking excess whey. Keeps contents chilled without refrigeration.",
    dimensions: "20cm diameter x 10cm depth (1.2L capacity)",
  },
  {
    id: "prod-11",
    name: "Wild Forest Cardamom & Black Pepper Duo (100g each)",
    artisanId: "art-rohini",
    artisanName: "Matale Spice Farmers",
    brandName: "Central Highlands Organic",
    location: "Matale, Central Province",
    price: 4200, // LKR
    category: "Spices & Botanicals",
    tab: "new",
    rating: 4.96,
    numReviews: 51,
    countInStock: 30,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Grade-1 Green Cardamom Pods", "Sun-Dried Bold Black Pepper"],
    description: "Sustainably harvested from shady mountain home-gardens in Matale. Pungent, intensely aromatic, and rich in natural volatile essential oils.",
    dimensions: "Two 100g Reusable Glass Shakers",
  },
  {
    id: "prod-12",
    name: "Engraved Brass Incense Burner & Tray",
    artisanId: "art-somapala",
    artisanName: "Somapala Gunasekara",
    brandName: "Pilimathalawa Brassworks",
    location: "Pilimathalawa, Kandy",
    price: 11200, // LKR
    category: "Wood Carving & Masks",
    tab: "new",
    rating: 4.9,
    numReviews: 19,
    countInStock: 8,
    isFeatured: false,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    ],
    materials: ["Solid Heavy Brass", "Hand-Etched Floral Motifs"],
    description: "Traditional dummala / sambrani incense burner with ventilated lattice lid and protective catch tray. Hand-buffed to a radiant golden gleam.",
    dimensions: "Burner: 16cm height, Tray: 18cm diameter",
  },
];

export { categories };
export default products;
