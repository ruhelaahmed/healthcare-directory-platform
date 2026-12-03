import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Doctor from './models/Doctor.js';
import Category from './models/Category.js';
import Classified from './models/Classified.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Doctor.deleteMany({});
    await Category.deleteMany({});
    await Classified.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create Admin User
    console.log('Creating admin user...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@demo.com',
      password: 'admin123',
      role: 'admin',
      phone: '0300-1234567'
    });
    console.log('✅ Admin created:', admin.email);

    // Create Doctor User
    console.log('Creating doctor user...');
    const doctorUser = await User.create({
      name: 'Dr. Demo Doctor',
      email: 'doctor@demo.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '0321-9876543'
    });
    console.log('✅ Doctor user created:', doctorUser.email);

    // Create Regular User
    console.log('Creating regular user...');
    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@demo.com',
      password: 'user123',
      role: 'user',
      phone: '0333-5555555'
    });
    console.log('✅ Regular user created:', regularUser.email);

    // Create Doctor Profile
    console.log('Creating doctor profile...');
    const doctorProfile = await Doctor.create({
      userId: doctorUser._id,
      specialization: 'General Physician',
      qualification: ['MBBS', 'FCPS'],
      experience: 10,
      bio: 'Experienced general physician with 10 years of practice.',
      city: 'Karachi',
      consultationFee: 2000,
      availableFor: ['physical', 'virtual'],
      rating: 4.5,
      reviewCount: 0,
      isVerified: true
    });
    console.log('✅ Doctor profile created');

    // Create Categories
    console.log('Creating categories...');
    const categories = await Category.insertMany([
      {
        name: 'Pediatric Neurology',
        slug: 'pediatric-neurology',
        description: 'Specialists in children\'s neurological conditions',
        seoTitle: 'Best Pediatric Neurologists in Pakistan',
        seoDescription: 'Find top pediatric neurologists for your child',
        type: 'doctor'
      },
      {
        name: 'Gastroenterology',
        slug: 'gastroenterology',
        description: 'Digestive system specialists',
        seoTitle: 'Top Gastroenterologists in Pakistan',
        seoDescription: 'Expert gastroenterologists for digestive health',
        type: 'doctor'
      },
      {
        name: 'Medical Equipment',
        slug: 'medical-equipment',
        description: 'Buy and sell medical equipment',
        seoTitle: 'Medical Equipment for Sale',
        seoDescription: 'Find quality medical equipment',
        type: 'classified'
      },
      {
        name: 'Healthcare Services',
        slug: 'healthcare-services',
        description: 'Professional healthcare services',
        seoTitle: 'Healthcare Services in Pakistan',
        seoDescription: 'Quality healthcare services at home',
        type: 'classified'
      }
    ]);
    console.log('✅ Categories created:', categories.length);

    // Create Sample Classified
    console.log('Creating sample classified...');
    const classified = await Classified.create({
      userId: regularUser._id,
      title: 'Wheelchair for Sale',
      description: 'Premium quality wheelchair, barely used, excellent condition',
      category: 'Medical Equipment',
      price: 15000,
      location: 'Karachi',
      status: 'active',
      isApproved: true
    });
    console.log('✅ Sample classified created');

    console.log('\n========================================');
    console.log('✅ DATABASE SEEDED SUCCESSFULLY!');
    console.log('========================================');
    console.log('\nDemo Credentials:');
    console.log('\n1. Admin Account:');
    console.log('   Email: admin@demo.com');
    console.log('   Password: admin123');
    console.log('\n2. Doctor Account:');
    console.log('   Email: doctor@demo.com');
    console.log('   Password: doctor123');
    console.log('\n3. User Account:');
    console.log('   Email: user@demo.com');
    console.log('   Password: user123');
    console.log('========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
