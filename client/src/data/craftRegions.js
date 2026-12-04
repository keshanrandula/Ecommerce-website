/**
 * Sri Lankan Heritage Craft Regions & Interactive Map Coordinates
 * Maps geographic craft hubs (viewBox 0 0 320 420) to categories, artisans, and filter keywords.
 */
export const craftRegions = [
  {
    id: 'kandy',
    name: 'Kandy & Dumbara Valley',
    province: 'Central Province',
    coords: { x: 162, y: 214 },
    tagline: 'UNESCO Living Heritage Looms & Royal Brassworks',
    description:
      'Nestled in the central hill capital, Dumbara weavers craft geometric cotton tapestries while Pilimathalawa brassmiths preserve centuries-old lost-wax casting.',
    signatureCrafts: ['Dumbara Weaving', 'Pilimathalawa Brass', 'Kandyan Silver'],
    categoryFilter: 'Dumbara Weaving',
    keywords: ['dumbara', 'kandy', 'brass', 'pilimathalawa', 'pahana'],
    artisanIds: ['art-rohini', 'art-somapala'],
  },
  {
    id: 'matale',
    name: 'Matale & Knuckles Foothills',
    province: 'Central Province',
    coords: { x: 166, y: 178 },
    tagline: 'Heirloom Spices, Botanicals & Traditional Lacquerware',
    description:
      'Known for aromatic spice gardens, wild-harvested botanical dyes, and Matale lacquerware hand-turned with natural lac resin.',
    signatureCrafts: ['Ceylon Spices', 'Botanical Dyes', 'Matale Lacquer'],
    categoryFilter: 'Spices & Botanicals',
    keywords: ['spice', 'cinnamon', 'pepper', 'cardamom', 'matale', 'botanical'],
    artisanIds: ['art-rohini'],
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya & Uva',
    province: 'Central & Uva Highlands',
    coords: { x: 176, y: 252 },
    tagline: 'Single-Estate High-Altitude Ceylon Tea',
    description:
      'Misty mountain estates above 6,000 feet producing rare hand-plucked Silver Tips and single-origin orthodox Ceylon black teas.',
    signatureCrafts: ['Ceylon Silver Tips', 'High-Grown Tea', 'Artisan Infusions'],
    categoryFilter: 'Ceylon Tea',
    keywords: ['tea', 'nuwara eliya', 'uva', 'silver tips', 'ceylon'],
    artisanIds: ['art-rohini'],
  },
  {
    id: 'kelaniya',
    name: 'Kelaniya & Colombo',
    province: 'Western Province',
    coords: { x: 96, y: 242 },
    tagline: 'Riverbed Red Clay Terracotta & Pottery',
    description:
      'Along the Kelani riverbanks, fifth-generation potters throw alluvial red clay on traditional wheels and fire vessels in wood-burning brick kilns.',
    signatureCrafts: ['Kelani Terracotta', 'Unglazed Clay Tea Ware', 'Earthenware'],
    categoryFilter: 'Stoneware & Pottery',
    keywords: ['kelani', 'clay', 'terracotta', 'pottery', 'stoneware'],
    artisanIds: ['art-sunil'],
  },
  {
    id: 'ambalangoda',
    name: 'Ambalangoda',
    province: 'Southern Province',
    coords: { x: 112, y: 312 },
    tagline: 'Sacred Kaduru Wood Raksha & Kolam Masks',
    description:
      'Sri Lanka’s coastal mask-carving capital, where master woodcarvers sculpt lightweight Kaduru timber and paint folklore motifs with mineral pigments.',
    signatureCrafts: ['Raksha Masks', 'Kolam Folk Art', 'Kaduru Woodcarving'],
    categoryFilter: 'Wood Carving & Masks',
    keywords: ['ambalangoda', 'mask', 'raksha', 'kaduru', 'wood'],
    artisanIds: ['art-bandara'],
  },
  {
    id: 'galle',
    name: 'Galle Maritime Heritage',
    province: 'Southern Province',
    coords: { x: 128, y: 338 },
    tagline: 'Coastal Handloom Textiles & Heritage Crafts',
    description:
      'Historic southern workshops blending maritime heritage with hand-spun organic cotton sarongs, wraps, and coastal artisan woodwork.',
    signatureCrafts: ['Handloom Textiles', 'Organic Cotton', 'Coastal Crafts'],
    categoryFilter: 'Handloom Textiles',
    keywords: ['handloom', 'cotton', 'galle', 'textile', 'southern'],
    artisanIds: ['art-bandara'],
  },
];

// O(1) lookup map by region id
export const craftRegionMap = Object.fromEntries(
  craftRegions.map((region) => [region.id, region])
);

export default craftRegions;
