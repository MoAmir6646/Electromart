const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const config = require('./config/config');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');

const categories = [
  { name: 'Smartphones', description: 'Latest smartphones and mobile devices', image: '/uploads/categories/smartphones.jpg' },
  { name: 'Laptops', description: 'Laptops and notebook computers', image: '/uploads/categories/laptops.jpg' },
  { name: 'Tablets', description: 'Tablets and iPad devices', image: '/uploads/categories/tablets.jpg' },
  { name: 'Headphones', description: 'Headphones and earphones', image: '/uploads/categories/headphones.jpg' },
  { name: 'Cameras', description: 'Digital cameras and photography equipment', image: '/uploads/categories/cameras.jpg' },
  { name: 'Televisions', description: 'Smart TVs and entertainment displays', image: '/uploads/categories/tvs.jpg' },
  { name: 'Home Appliances', description: 'Kitchen and home appliances', image: '/uploads/categories/appliances.jpg' },
  { name: 'Gaming', description: 'Gaming consoles and accessories', image: '/uploads/categories/gaming.jpg' },
  { name: 'Wearables', description: 'Smartwatches and fitness trackers', image: '/uploads/categories/wearables.jpg' },
  { name: 'Speakers', description: 'Bluetooth and home speakers', image: '/uploads/categories/speakers.jpg' },
];

const products = [
  { name: 'iPhone 15 Pro Max', description: 'Apple iPhone 15 Pro Max with A17 Pro chip, 6.7-inch Super Retina XDR display, and titanium design.', price: 1199, salePrice: 1099, featured: true, stock: 50, rating: 4.8, numReviews: 124, specs: [{ key: 'Display', value: '6.7" Super Retina XDR' }, { key: 'Chip', value: 'A17 Pro' }, { key: 'Storage', value: '256GB' }, { key: 'Camera', value: '48MP Main + 12MP Ultra Wide' }] },
  { name: 'Samsung Galaxy S24 Ultra', description: 'Samsung Galaxy S24 Ultra with Snapdragon 8 Gen 3, AI features, and 200MP camera.', price: 1299, salePrice: 1149, featured: true, stock: 40, rating: 4.7, numReviews: 98, specs: [{ key: 'Display', value: '6.8" Dynamic AMOLED' }, { key: 'Chip', value: 'Snapdragon 8 Gen 3' }, { key: 'Storage', value: '256GB' }, { key: 'Camera', value: '200MP Main' }] },
  { name: 'MacBook Pro 16 M3', description: 'Apple MacBook Pro 16-inch with M3 Pro chip, Liquid Retina XDR display, and up to 22 hours battery.', price: 2499, salePrice: null, featured: true, stock: 25, rating: 4.9, numReviews: 87, specs: [{ key: 'Display', value: '16" Liquid Retina XDR' }, { key: 'Chip', value: 'M3 Pro' }, { key: 'Memory', value: '18GB' }, { key: 'Storage', value: '512GB SSD' }] },
  { name: 'Dell XPS 15', description: 'Dell XPS 15 with Intel Core i7, 15.6-inch OLED display, and premium build quality.', price: 1799, salePrice: 1599, featured: true, stock: 30, rating: 4.5, numReviews: 65, specs: [{ key: 'Display', value: '15.6" OLED' }, { key: 'Processor', value: 'Intel Core i7-13700H' }, { key: 'Memory', value: '16GB DDR5' }, { key: 'Storage', value: '512GB NVMe' }] },
  { name: 'Sony WH-1000XM5', description: 'Sony WH-1000XM5 noise-canceling headphones with industry-leading ANC, 30-hour battery, and LDAC support.', price: 399, salePrice: 329, featured: true, stock: 100, rating: 4.8, numReviews: 256, specs: [{ key: 'Type', value: 'Over-ear' }, { key: 'ANC', value: 'Industry-leading' }, { key: 'Battery', value: '30 hours' }, { key: 'Connectivity', value: 'Bluetooth 5.2 + LDAC' }] },
  { name: 'iPad Pro 12.9 M2', description: 'Apple iPad Pro 12.9-inch with M2 chip, Liquid Retina XDR display, and Apple Pencil hover.', price: 1099, salePrice: null, featured: false, stock: 35, rating: 4.7, numReviews: 45, specs: [{ key: 'Display', value: '12.9" Liquid Retina XDR' }, { key: 'Chip', value: 'M2' }, { key: 'Storage', value: '256GB' }, { key: 'Camera', value: '12MP Wide + 10MP Ultra Wide' }] },
  { name: 'Canon EOS R6 Mark II', description: 'Canon EOS R6 Mark II mirrorless camera with 24.2MP sensor, 40fps continuous shooting, and advanced AF.', price: 2499, salePrice: 2299, featured: true, stock: 15, rating: 4.6, numReviews: 32, specs: [{ key: 'Sensor', value: '24.2MP Full-frame CMOS' }, { key: 'AF Points', value: '1,053' }, { key: 'Video', value: '4K 60fps' }, { key: 'ISO Range', value: '100-102400' }] },
  { name: 'Samsung 65" OLED 4K TV', description: 'Samsung 65-inch OLED 4K Smart TV with Dolby Atmos, Neural Quantum Processor, and Gaming Hub.', price: 2199, salePrice: 1899, featured: false, stock: 20, rating: 4.5, numReviews: 28, specs: [{ key: 'Display', value: '65" OLED 4K' }, { key: 'Processor', value: 'Neural Quantum 4K' }, { key: 'Audio', value: 'Dolby Atmos' }, { key: 'Smart TV', value: 'Tizen OS' }] },
  { name: 'PlayStation 5 Console', description: 'Sony PlayStation 5 console with custom AMD Ryzen CPU, ray tracing, and 4K gaming.', price: 499, salePrice: null, featured: false, stock: 60, rating: 4.8, numReviews: 189, specs: [{ key: 'CPU', value: 'AMD Ryzen Zen 2' }, { key: 'GPU', value: 'AMD RDNA 2 ray tracing' }, { key: 'Storage', value: '825GB SSD' }, { key: 'Resolution', value: '4K @ 120fps' }] },
  { name: 'Apple Watch Ultra 2', description: 'Apple Watch Ultra 2 with S9 SIP, 49mm titanium case, precision dual-frequency GPS, and 36-hour battery.', price: 799, salePrice: 749, featured: false, stock: 45, rating: 4.6, numReviews: 76, specs: [{ key: 'Case', value: '49mm Titanium' }, { key: 'Chip', value: 'S9 SiP' }, { key: 'Battery', value: '36 hours' }, { key: 'GPS', value: 'Precision L1+L5' }] },
  { name: 'JBL Charge 5', description: 'JBL Charge 5 portable Bluetooth speaker with IP67 waterproof, 20-hour battery, and powerbank feature.', price: 179, salePrice: 149, featured: false, stock: 200, rating: 4.4, numReviews: 142, specs: [{ key: 'Power', value: '30W' }, { key: 'Battery', value: '20 hours' }, { key: 'Waterproof', value: 'IP67' }, { key: 'Bluetooth', value: '5.1' }] },
  { name: 'Nintendo Switch OLED', description: 'Nintendo Switch OLED Model with 7-inch vibrant OLED screen, wide adjustable stand, and enhanced audio.', price: 349, salePrice: null, featured: false, stock: 75, rating: 4.7, numReviews: 210, specs: [{ key: 'Display', value: '7" OLED' }, { key: 'Storage', value: '64GB' }, { key: 'Battery', value: '4.5-9 hours' }, { key: 'Modes', value: 'TV, Tabletop, Handheld' }] },
  { name: 'Bose QuietComfort Ultra', description: 'Bose QuietComfort Ultra headphones with world-class noise cancellation, spatial audio, and CustomTune.', price: 429, salePrice: 379, featured: true, stock: 80, rating: 4.7, numReviews: 89, specs: [{ key: 'Type', value: 'Over-ear' }, { key: 'ANC', value: 'World-class' }, { key: 'Battery', value: '24 hours' }, { key: 'Features', value: 'Spatial Audio + CustomTune' }] },
  { name: 'GoPro HERO12 Black', description: 'GoPro HERO12 Black action camera with 5.3K video, HyperSmooth 6.0 stabilization, and HDR.', price: 399, salePrice: 349, featured: false, stock: 50, rating: 4.3, numReviews: 54, specs: [{ key: 'Video', value: '5.3K60 + 4K120' }, { key: 'Stabilization', value: 'HyperSmooth 6.0' }, { key: 'Waterproof', value: '33ft / 10m' }, { key: 'Battery', value: '1,720mAh' }] },
  { name: 'AirPods Pro 2nd Gen', description: 'Apple AirPods Pro 2nd Generation with H2 chip, Adaptive ANC, Personalized Spatial Audio, and USB-C.', price: 249, salePrice: 199, featured: true, stock: 150, rating: 4.8, numReviews: 320, specs: [{ key: 'Chip', value: 'H2' }, { key: 'ANC', value: 'Adaptive Active Noise Cancellation' }, { key: 'Battery', value: '6h listening / 30h with case' }, { key: 'Connectivity', value: 'Bluetooth 5.3' }] },
  { name: 'LG 55" C3 OLED', description: 'LG 55-inch C3 OLED 4K TV with α9 Gen6 AI processor, Dolby Vision IQ, and webOS 23.', price: 1499, salePrice: 1299, featured: false, stock: 18, rating: 4.6, numReviews: 41, specs: [{ key: 'Display', value: '55" OLED evo 4K' }, { key: 'Processor', value: 'α9 Gen6 AI' }, { key: 'HDR', value: 'Dolby Vision IQ + HDR10+' }, { key: 'Gaming', value: '0.1ms response + 120Hz VRR' }] },
  { name: 'Dyson V15 Detect', description: 'Dyson V15 Detect vacuum with laser dust detection, piezo sensor, and HEPA filtration.', price: 749, salePrice: null, featured: false, stock: 22, rating: 4.5, numReviews: 38, specs: [{ key: 'Suction', value: '230 AW' }, { key: 'Runtime', value: '60 minutes' }, { key: 'Filter', value: 'Whole-machine HEPA' }, { key: 'Features', value: 'Laser Dust Detection + Piezo Sensor' }] },
  { name: 'Xbox Series X', description: 'Microsoft Xbox Series X console with 12TF GPU, 4K gaming, Quick Resume, and backward compatibility.', price: 499, salePrice: null, featured: false, stock: 55, rating: 4.7, numReviews: 165, specs: [{ key: 'GPU', value: '12 TF RDNA 2' }, { key: 'Storage', value: '1TB Custom NVMe SSD' }, { key: 'Resolution', value: '4K @ 120fps' }, { key: 'Features', value: 'Quick Resume + Smart Delivery' }] },
  { name: 'Samsung Galaxy Watch 6', description: 'Samsung Galaxy Watch 6 with BioActive Sensor, sleep coaching, and customizable watch faces.', price: 329, salePrice: 279, featured: false, stock: 60, rating: 4.3, numReviews: 55, specs: [{ key: 'Display', value: '1.5" Super AMOLED' }, { key: 'Sensor', value: 'BioActive' }, { key: 'Battery', value: '40 hours' }, { key: 'OS', value: 'Wear OS + One UI 5' }] },
  { name: 'Marshall Stanmore III', description: 'Marshall Stanmore III Bluetooth speaker with iconic design, multi-host functionality, and classic rock sound.', price: 379, salePrice: null, featured: false, stock: 30, rating: 4.4, numReviews: 22, specs: [{ key: 'Power', value: '80W (2x15W + 1x50W)' }, { key: 'Connectivity', value: 'Bluetooth 5.2 + RCA + 3.5mm' }, { key: 'Design', value: 'Classic Marshall' }, { key: 'App', value: 'Marshall Bluetooth App' }] },
  { name: 'Google Pixel 8 Pro', description: 'Google Pixel 8 Pro with Tensor G3 chip, Magic Eraser, 50MP camera, and 7 years of updates.', price: 999, salePrice: 899, featured: false, stock: 35, rating: 4.5, numReviews: 72, specs: [{ key: 'Display', value: '6.7" LTPO OLED 120Hz' }, { key: 'Chip', value: 'Tensor G3' }, { key: 'Camera', value: '50MP + 48MP + 48MP' }, { key: 'Updates', value: '7 years OS + security' }] },
  { name: 'Lenovo ThinkPad X1 Carbon', description: 'Lenovo ThinkPad X1 Carbon Gen 11 with Intel vPro, 14-inch 2.8K OLED, and ultra-light design.', price: 1699, salePrice: 1499, featured: false, stock: 20, rating: 4.6, numReviews: 48, specs: [{ key: 'Display', value: '14" 2.8K OLED' }, { key: 'Processor', value: 'Intel Core i7 vPro' }, { key: 'Weight', value: '1.12 kg' }, { key: 'Battery', value: 'Up to 13.5 hours' }] },
  { name: 'Fitbit Sense 2', description: 'Fitbit Sense 2 advanced health watch with EDA sensor, continuous SpO2, and stress management.', price: 299, salePrice: 249, featured: false, stock: 70, rating: 4.2, numReviews: 88, specs: [{ key: 'Display', value: '1.58" AMOLED' }, { key: 'Health', value: 'EDA + cEDA + SpO2 + ECG' }, { key: 'Battery', value: '6+ days' }, { key: 'GPS', value: 'Built-in + Connected' }] },
  { name: 'Breville Barista Express', description: 'Breville Barista Express espresso machine with integrated grinder, PID temperature control, and 15 bar pump.', price: 699, salePrice: null, featured: false, stock: 12, rating: 4.6, numReviews: 156, specs: [{ key: 'Grinder', value: 'Integrated conical burr' }, { key: 'Pump', value: '15 bar Italian' }, { key: 'Temp Control', value: 'PID + digital display' }, { key: 'Boiler', value: 'Stainless steel thermocoil' }] },
];

const seedDB = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('MongoDB Connected for seeding');

    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});
    await User.deleteMany({});

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@electromart.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Admin user created: admin@electromart.com / admin123');

    // Create test customer
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'customer',
    });
    console.log('Customer created: john@example.com / password123');

    // Create categories (use create() to trigger pre-save middleware for slug generation)
    const createdCategories = await Category.create(categories);
    console.log(`${createdCategories.length} categories created`);

    // Generate slug from name (same algorithm as Product schema pre-save hook)
    const generateSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

    // Create products with category references (use create() to trigger slug generation)
    const productsWithCategories = products.map((product, index) => {
      const categoryIndex = index % createdCategories.length;
      return {
        ...product,
        category: createdCategories[categoryIndex]._id,
        images: ['/uploads/products/' + generateSlug(product.name) + '.jpg'],
      };
    });

    const createdProducts = await Product.create(productsWithCategories);
    console.log(`${createdProducts.length} products created`);

    console.log('\nSeeding complete!');
    console.log('\nTest accounts:');
    console.log('  Admin:    admin@electromart.com / admin123');
    console.log('  Customer: john@example.com / password123');
    process.exit(0);
  } catch (error) { 
    console.error('Seeding error:', error);
    process.exit(1); 
  }
};

seedDB();