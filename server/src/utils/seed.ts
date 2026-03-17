import mongoose from 'mongoose';
import User from '../models/User';
import Product from '../models/Product';
import Order from '../models/Order';
import Review from '../models/Review';

const seedDatabase = async (connectFirst = false): Promise<void> => {
  try {
    if (connectFirst) {
      await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/velora');
      console.log('Connected to MongoDB for seeding');
    }

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing data from User, Product, Order, Review collections');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@velora.com',
      password: 'admin123',
      isAdmin: true,
    });
    console.log(`Admin created: ${admin.email}`);

    // Create test user
    const testUser = await User.create({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'password123',
    });
    console.log(`Test user created: ${testUser.email}`);

    // Create products
    const products = [
      // ===== Lips =====
      {
        name: 'Velvet Matte Lipstick - Rouge',
        description:
          'A richly pigmented matte lipstick that glides on like velvet and stays put all day. The Rouge shade delivers a bold, classic red with a weightless feel. Infused with vitamin E to keep lips soft and hydrated.',
        price: 28,
        originalPrice: 35,
        category: 'Lips',
        images: [
          'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80',
        ],
        rating: 4.7,
        numReviews: 128,
        countInStock: 45,
        featured: true,
      },
      {
        name: 'Glossy Lip Lacquer - Berry Kiss',
        description:
          'A high-shine lip lacquer that delivers intense color with a mirror-like finish. Berry Kiss is a luscious berry-plum shade perfect for day or night. Non-sticky formula keeps lips looking juicy for hours.',
        price: 22,
        category: 'Lips',
        images: [
          'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80',
        ],
        rating: 4.3,
        numReviews: 67,
        countInStock: 60,
        featured: false,
      },
      {
        name: 'Lip Liner Pencil - Nude',
        description:
          'A creamy, long-wearing lip liner that defines and shapes your lips with precision. The Nude shade pairs beautifully with any lipstick or gloss for a polished look. Waterproof formula resists smudging throughout the day.',
        price: 16,
        originalPrice: 20,
        category: 'Lips',
        images: [
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
        ],
        rating: 4.1,
        numReviews: 42,
        countInStock: 80,
        featured: false,
      },
      {
        name: 'Hydrating Lip Balm - Rose',
        description:
          'A nourishing lip balm infused with rosehip oil and shea butter for ultimate hydration. The delicate Rose tint gives lips a natural, healthy flush. Perfect as a base layer or worn alone for a subtle everyday look.',
        price: 14,
        category: 'Lips',
        images: [
          'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80',
        ],
        rating: 4.5,
        numReviews: 89,
        countInStock: 100,
        featured: false,
      },

      // ===== Eyes =====
      {
        name: 'Shimmer Eyeshadow Palette - Golden Hour',
        description:
          'A stunning 12-shade eyeshadow palette inspired by the warm hues of golden hour. Features a mix of buttery mattes, luminous shimmers, and dazzling metallics. Highly blendable formula with intense color payoff that lasts all day.',
        price: 45,
        originalPrice: 55,
        category: 'Eyes',
        images: [
          'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80',
        ],
        rating: 4.8,
        numReviews: 150,
        countInStock: 30,
        featured: true,
      },
      {
        name: 'Volumizing Mascara - Jet Black',
        description:
          'A buildable volumizing mascara that delivers dramatic lashes without clumping. The hourglass-shaped brush coats every lash from root to tip for maximum impact. Smudge-proof and flake-free formula lasts up to 16 hours.',
        price: 24,
        category: 'Eyes',
        images: [
          'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=800&q=80',
        ],
        rating: 4.4,
        numReviews: 95,
        countInStock: 70,
        featured: false,
      },
      {
        name: 'Precision Eyeliner - Midnight',
        description:
          'An ultra-fine tip liquid eyeliner for creating precise lines and dramatic wings. The Midnight shade is a deep, intense black that pops against any eye look. Quick-drying, waterproof, and designed to stay sharp all day long.',
        price: 18,
        category: 'Eyes',
        images: [
          'https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=800&q=80',
        ],
        rating: 4.2,
        numReviews: 58,
        countInStock: 55,
        featured: false,
      },
      {
        name: 'Brow Sculpting Gel - Brunette',
        description:
          'A tinted brow gel that sculpts, fills, and sets brows in one easy step. The Brunette shade suits medium to dark hair tones with a natural-looking finish. Micro-fiber formula adds volume and definition for fuller-looking brows.',
        price: 20,
        category: 'Eyes',
        images: [
          'https://images.unsplash.com/photo-1597225244660-1cd128c64284?w=800&q=80',
        ],
        rating: 4.0,
        numReviews: 36,
        countInStock: 65,
        featured: false,
      },

      // ===== Face =====
      {
        name: 'Luminous Foundation - Porcelain',
        description:
          'A lightweight, buildable foundation that gives skin a luminous, dewy finish. The Porcelain shade is perfect for fair skin tones with neutral undertones. Enriched with hyaluronic acid to hydrate and plump skin throughout the day.',
        price: 42,
        originalPrice: 52,
        category: 'Face',
        images: [
          'https://images.unsplash.com/photo-1599733594230-6b823276abcc?w=800&q=80',
        ],
        rating: 4.6,
        numReviews: 112,
        countInStock: 35,
        featured: true,
      },
      {
        name: 'Silk Setting Powder - Translucent',
        description:
          'A finely milled setting powder that blurs imperfections and locks makeup in place. The translucent formula works on all skin tones without leaving a white cast. Gives a soft-focus, airbrushed finish that lasts for hours.',
        price: 34,
        category: 'Face',
        images: [
          'https://images.unsplash.com/photo-1599733594230-6b823276abcc?w=800&q=80',
        ],
        rating: 4.5,
        numReviews: 73,
        countInStock: 50,
        featured: false,
      },
      {
        name: 'Radiant Blush - Peach Glow',
        description:
          'A silky-smooth powder blush that adds a natural, radiant flush to cheeks. Peach Glow is a warm, peachy-pink shade that complements all skin tones beautifully. Buildable pigment lets you go from subtle warmth to a vibrant pop of color.',
        price: 26,
        category: 'Face',
        images: [
          'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=800&q=80',
        ],
        rating: 4.3,
        numReviews: 47,
        countInStock: 55,
        featured: false,
      },
      {
        name: 'Contour & Highlight Duo',
        description:
          'A versatile duo palette featuring a matte contour shade and a luminous highlighter. Sculpt and define your features with the perfectly cool-toned contour powder. The champagne highlighter catches light for a gorgeous, lit-from-within glow.',
        price: 38,
        category: 'Face',
        images: [
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
        ],
        rating: 4.4,
        numReviews: 61,
        countInStock: 40,
        featured: false,
      },

      // ===== Skincare =====
      {
        name: 'Hydra Glow Serum',
        description:
          'A powerful hydrating serum packed with hyaluronic acid and niacinamide for plump, glowing skin. Lightweight gel texture absorbs instantly without any sticky residue. Visibly reduces fine lines and boosts radiance with consistent use.',
        price: 58,
        originalPrice: 72,
        category: 'Skincare',
        images: [
          'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
        ],
        rating: 4.9,
        numReviews: 134,
        countInStock: 25,
        featured: true,
      },
      {
        name: 'Rose Water Toner',
        description:
          'A gentle, alcohol-free toner made with pure rose water and aloe vera extracts. Balances skin pH, tightens pores, and provides a refreshing burst of hydration. Use after cleansing to prep skin for serums and moisturizers.',
        price: 28,
        category: 'Skincare',
        images: [
          'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
        ],
        rating: 4.6,
        numReviews: 87,
        countInStock: 60,
        featured: false,
      },
      {
        name: 'Night Repair Cream',
        description:
          'A rich, restorative night cream formulated with retinol and peptides to repair skin while you sleep. Deeply nourishes and firms skin, reducing the appearance of wrinkles and dark spots. Wake up to visibly smoother, more youthful-looking skin.',
        price: 48,
        category: 'Skincare',
        images: [
          'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80',
        ],
        rating: 4.7,
        numReviews: 98,
        countInStock: 30,
        featured: false,
      },
      {
        name: 'Vitamin C Brightening Mask',
        description:
          'A weekly treatment mask infused with stabilized vitamin C and turmeric for brighter, even-toned skin. Gently exfoliates dead skin cells while deeply nourishing with antioxidants. Leaves skin feeling refreshed, smooth, and visibly more luminous after just one use.',
        price: 32,
        category: 'Skincare',
        images: [
          'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
        ],
        rating: 4.4,
        numReviews: 56,
        countInStock: 45,
        featured: false,
      },

      // ===== Tools =====
      {
        name: 'Professional Brush Set (12pc)',
        description:
          'A complete set of 12 professional-grade makeup brushes crafted with ultra-soft synthetic bristles. Includes brushes for foundation, powder, blush, contour, eyeshadow, and blending. Comes in a sleek vegan leather case for easy storage and travel.',
        price: 65,
        originalPrice: 85,
        category: 'Tools',
        images: [
          'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80',
        ],
        rating: 4.8,
        numReviews: 142,
        countInStock: 20,
        featured: true,
      },
      {
        name: 'Beauty Blender Duo',
        description:
          'A set of two ultra-soft, latex-free beauty sponges for flawless foundation and concealer application. The unique teardrop shape reaches every contour of the face for seamless blending. Use damp for a dewy finish or dry for fuller coverage.',
        price: 18,
        category: 'Tools',
        images: [
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
        ],
        rating: 4.2,
        numReviews: 78,
        countInStock: 90,
        featured: false,
      },

      // ===== Sets =====
      {
        name: 'The Essentials Collection',
        description:
          'A curated collection of Velora bestsellers, perfect for building a complete beauty routine from scratch. Includes a foundation, setting powder, mascara, lipstick, blush, and a travel brush set. Beautifully packaged in a signature Velora gift box, ideal for gifting or treating yourself.',
        price: 120,
        originalPrice: 160,
        category: 'Sets',
        images: [
          'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&q=80',
        ],
        rating: 4.9,
        numReviews: 89,
        countInStock: 15,
        featured: true,
      },
      {
        name: 'Date Night Kit',
        description:
          'Everything you need for a stunning evening look in one luxurious kit. Features a shimmer eyeshadow quad, volumizing mascara, velvet matte lipstick, and a mini setting spray. Packaged in an elegant clutch-style case you can take straight from your vanity to your night out.',
        price: 85,
        originalPrice: 110,
        category: 'Sets',
        images: [
          'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800&q=80',
        ],
        rating: 4.7,
        numReviews: 64,
        countInStock: 20,
        featured: true,
      },
    ];

    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created`);

    // Log summary
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    const reviewCount = await Review.countDocuments();

    console.log('\n--- Seed Summary ---');
    console.log(`Users: ${userCount}`);
    console.log(`Products: ${productCount}`);
    console.log(`Orders: ${orderCount}`);
    console.log(`Reviews: ${reviewCount}`);
    console.log('Seeding completed successfully!');

    if (connectFirst) process.exit(0);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Seed error: ${error.message}`);
    } else {
      console.error('Unknown error during seeding');
    }
    if (connectFirst) process.exit(1);
  }
};

export default seedDatabase;

// Run directly with: ts-node src/utils/seed.ts
if (require.main === module) {
  seedDatabase(true);
}
