import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import ArtisanProfile from '../models/ArtisanProfile.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';

dotenv.config();

const sampleCategories = [
  {
    name: 'Ceylon Tea',
    slug: 'ceylon-tea',
    tagline: 'Single-Estate Nuwara Eliya & Uva',
    description: 'Pure whole leaf, white silver tips, and rare micro-batch high altitude Ceylon teas.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Spices & Botanicals',
    slug: 'spices-botanicals',
    tagline: 'True Ceylon Cinnamon & Spices',
    description: 'Alba-grade cinnamon quills, black pepper, cardamoms, and botanical extracts.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Dumbara Weaving',
    slug: 'dumbara-weaving',
    tagline: 'UNESCO Living Heritage Tapestries',
    description: 'Centuries-old geometric handloom tapestries, table runners, and ceremonial mats.',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Handloom Textiles',
    slug: 'handloom-textiles',
    tagline: 'Organic Cotton Wraps & Sarongs',
    description: 'Hand-spun pure cotton textiles, lightweight wraps, and traditional home linens.',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Wood Carving & Masks',
    slug: 'wood-carving-masks',
    tagline: 'Ambalangoda Heritage Masks',
    description: 'Kaduru wood Raksha masks, carved teak sculptures, and coconut woodwork.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Stoneware & Pottery',
    slug: 'stoneware-pottery',
    tagline: 'Kelaniya Terracotta & Clay',
    description: 'Hand-thrown red clay pots, unglazed cooking vessels, and artisanal stoneware tea sets.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
  },
];

const importData = async () => {
  try {
    await connectDB();

    await Review.deleteMany();
    await Order.deleteMany();
    await Product.deleteMany();
    await ArtisanProfile.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    // 1. Seed Users (Customer, 4 Artisans, Admin)
    const users = await User.create([
      {
        name: 'Anula Perera',
        email: 'admin@lankacraft.lk',
        password: 'password123',
        phone: '+94 77 100 0001',
        role: 'admin',
      },
      {
        name: 'Kasun Jayasuriya',
        email: 'collector@lankacraft.lk',
        password: 'password123',
        phone: '+94 77 200 0002',
        role: 'customer',
        address: {
          street: 'No. 45, Alfred House Gardens',
          city: 'Colombo 03',
          postalCode: '00300',
          province: 'Western Province',
          country: 'Sri Lanka',
        },
      },
      {
        name: 'Sunil Fernando',
        email: 'sunil@lankacraft.lk',
        password: 'password123',
        phone: '+94 77 300 0003',
        role: 'artisan',
      },
      {
        name: 'Rohini Jayawardena',
        email: 'rohini@lankacraft.lk',
        password: 'password123',
        phone: '+94 77 400 0004',
        role: 'artisan',
      },
      {
        name: 'Somapala Gunasekara',
        email: 'somapala@lankacraft.lk',
        password: 'password123',
        phone: '+94 77 500 0005',
        role: 'artisan',
      },
      {
        name: 'Bandara Wijesinghe',
        email: 'bandara@lankacraft.lk',
        password: 'password123',
        phone: '+94 77 600 0006',
        role: 'artisan',
      },
    ]);

    const customerUser = users[1];
    const [sunilUser, rohiniUser, somapalaUser, bandaraUser] = users.slice(2);

    // 2. Seed Categories
    await Category.insertMany(sampleCategories);

    // 3. Seed Artisan Profiles
    const artisans = await ArtisanProfile.create([
      {
        user: sunilUser._id,
        name: 'Sunil Fernando',
        brandName: 'Kelani Terracotta Works',
        craft: 'Terracotta & Red Clay Pottery',
        location: 'Kelaniya, Sri Lanka',
        district: 'Kelaniya',
        avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80',
        bio: 'Carrying forward five generations of Kelani red clay throwing.',
        yearsOfExperience: 34,
        rating: 4.95,
        reviewsCount: 168,
        badges: ['5th Gen Master', 'Natural Red Clay', 'Heritage Guild'],
        status: 'Approved',
        isVerified: true,
      },
      {
        user: rohiniUser._id,
        name: 'Rohini Jayawardena',
        brandName: 'Dumbara Heritage Looms',
        craft: 'Dumbara Geometric Weaving',
        location: 'Dumbara Valley, Kandy',
        district: 'Kandy',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80',
        bio: 'Custodian of UNESCO-inscribed Dumbara Rata Kalala weaving.',
        yearsOfExperience: 28,
        rating: 5.0,
        reviewsCount: 142,
        badges: ['UNESCO Living Heritage', 'Organic Cotton', 'Fair Wage Leader'],
        status: 'Approved',
        isVerified: true,
      },
      {
        user: somapalaUser._id,
        name: 'Somapala Gunasekara',
        brandName: 'Pilimathalawa Brassworks',
        craft: 'Traditional Brass Ware & Lost-Wax Casting',
        location: 'Pilimathalawa, Kandy',
        district: 'Kandy',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
        bio: 'Royal brassmith lineage crafting solid cast ceremonial oil lamps (Pahana).',
        yearsOfExperience: 40,
        rating: 4.9,
        reviewsCount: 119,
        badges: ['Royal Guild Lineage', 'Lost-Wax Cast', '100% Solid Brass'],
        status: 'Approved',
        isVerified: true,
      },
      {
        user: bandaraUser._id,
        name: 'Bandara Wijesinghe',
        brandName: 'Ruhunu Traditional Masks',
        craft: 'Kaduru Wood Carving & Mask Art',
        location: 'Ambalangoda, Southern Sri Lanka',
        district: 'Ambalangoda',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
        bio: 'Master artisan preserving traditional southern Raksha devil masks and Kolam folk-theatre masks.',
        yearsOfExperience: 31,
        rating: 4.88,
        reviewsCount: 98,
        badges: ['Master Woodcarver', 'Natural Botanical Pigments', 'Ambalangoda Guild'],
        status: 'Approved',
        isVerified: true,
      },
    ]);

    const [sunilArt, rohiniArt, somapalaArt, bandaraArt] = artisans;

    // 4. Seed 12 Handcrafted Products
    const products = await Product.create([
      {
        name: 'Handwoven Dumbara Cushion Cover',
        artisan: rohiniArt._id,
        user: rohiniUser._id,
        artisanName: 'Rohini Jayawardena',
        brandName: 'Dumbara Heritage Looms',
        location: 'Dumbara Valley, Kandy',
        price: 18500,
        category: 'Dumbara Weaving',
        tab: 'bestsellers',
        rating: 5.0,
        numReviews: 1,
        countInStock: 6,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
        images: ['https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80'],
        materials: ['100% Handspun Organic Cotton', 'Natural Indigo Botanical Dye'],
        description: 'Woven on traditional pit looms in the historic Dumbara valley.',
        dimensions: '45cm x 45cm',
      },
      {
        name: 'Golden Ceylon Silver Tips Tea (100g)',
        artisan: rohiniArt._id,
        user: rohiniUser._id,
        artisanName: 'Uva Highlands Guild',
        brandName: 'Single-Estate Nuwara Eliya',
        location: 'Nuwara Eliya, High Altitude',
        price: 7800,
        category: 'Ceylon Tea',
        tab: 'bestsellers',
        rating: 4.95,
        numReviews: 0,
        countInStock: 25,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
        images: ['https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80'],
        materials: ['Hand-plucked Unopened Silver Buds'],
        description: 'The crown jewel of Ceylon teas grown at 6,200ft above sea level.',
        dimensions: '100g Airtight Glass Cask',
      },
      {
        name: 'Traditional Gurulu Raksha Mask (Hand-Carved)',
        artisan: bandaraArt._id,
        user: bandaraUser._id,
        artisanName: 'Bandara Wijesinghe',
        brandName: 'Ruhunu Traditional Masks',
        location: 'Ambalangoda, Southern Coast',
        price: 14500,
        category: 'Wood Carving & Masks',
        tab: 'new',
        rating: 4.9,
        numReviews: 0,
        countInStock: 4,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
        images: ['https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80'],
        materials: ['Seasoned Kaduru Wood', 'Natural Mineral Pigments'],
        description: 'Carved entirely by hand using chisels from lightweight Kaduru wood.',
        dimensions: '30cm x 24cm',
      },
      {
        name: 'Heavy Brass Traditional Oil Lamp (Pahana)',
        artisan: somapalaArt._id,
        user: somapalaUser._id,
        artisanName: 'Somapala Gunasekara',
        brandName: 'Pilimathalawa Brassworks',
        location: 'Pilimathalawa, Kandy',
        price: 26000,
        category: 'Wood Carving & Masks',
        tab: 'bestsellers',
        rating: 5.0,
        numReviews: 0,
        countInStock: 3,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
        images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'],
        materials: ['Solid Cast Golden Brass'],
        description: 'Lost-wax cast in solid brass with a majestic pinnacle Hansa bird finial.',
        dimensions: '42cm height, 3.4kg',
      },
      {
        name: 'Pure Ceylon Alba Cinnamon Sticks (150g)',
        artisan: rohiniArt._id,
        user: rohiniUser._id,
        artisanName: 'Mirissa Estate',
        brandName: 'Southern Spice Cooperative',
        location: 'Mirissa, Southern Province',
        price: 3400,
        category: 'Spices & Botanicals',
        tab: 'eco',
        rating: 5.0,
        numReviews: 0,
        countInStock: 40,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
        images: ['https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'],
        materials: ['100% Pure Ceylon Cinnamomum verum'],
        description: 'Hand-rolled ultra-thin quill feathers (Alba Grade), naturally sweet.',
        dimensions: '150g Glass Jar',
      },
      {
        name: 'Traditional Red Clay Teapot & 4 Cups',
        artisan: sunilArt._id,
        user: sunilUser._id,
        artisanName: 'Sunil Fernando',
        brandName: 'Kelani Terracotta Works',
        location: 'Kelaniya, Western Province',
        price: 8900,
        category: 'Stoneware & Pottery',
        tab: 'bestsellers',
        rating: 4.95,
        numReviews: 0,
        countInStock: 7,
        isFeatured: true,
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
        images: ['https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80'],
        materials: ['Kelani River Red Clay', 'Kiln-Smoked Terracotta'],
        description: 'Natural unglazed earthenware teapot with natural thermal retention.',
        dimensions: 'Teapot 750ml + 4 Cups',
      },
    ]);

    // 5. Seed Sample Review & Order
    await Review.create({
      product: products[0]._id,
      user: customerUser._id,
      name: customerUser.name,
      rating: 5,
      comment: 'Exquisite craftsmanship! The indigo geometric weave looks breathtaking in our living room.',
      isVerifiedPurchase: true,
    });

    await Order.create({
      orderNumber: 'LK-849204',
      user: customerUser._id,
      orderItems: [
        {
          name: products[0].name,
          qty: 2,
          image: products[0].image,
          price: products[0].price,
          product: products[0]._id,
          artisan: rohiniUser._id,
        },
      ],
      shippingAddress: {
        fullName: customerUser.name,
        email: customerUser.email,
        phone: customerUser.phone,
        address: 'No. 45, Alfred House Gardens',
        city: 'Colombo 03',
        postalCode: '00300',
        province: 'Western Province',
        country: 'Sri Lanka',
      },
      paymentMethod: 'card',
      itemsPrice: 37000,
      shippingPrice: 0,
      totalPrice: 37000,
      isPaid: true,
      paidAt: Date.now(),
      status: 'In Production',
    });

    console.log('[Seeder] Sample LankaCraft data imported successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Review.deleteMany();
    await Order.deleteMany();
    await Product.deleteMany();
    await ArtisanProfile.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();
    console.log('[Seeder] All database collections cleared!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Destroy Error]: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
