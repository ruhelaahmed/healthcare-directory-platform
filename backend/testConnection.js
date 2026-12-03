import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('Testing MongoDB Connection...');
console.log('Connection String:', process.env.MONGODB_URI.replace(/test123/, '****'));

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
.then(() => {
  console.log('✅ MongoDB Connected Successfully!');
  console.log('Database:', mongoose.connection.name);
  console.log('Host:', mongoose.connection.host);
  process.exit(0);
})
.catch((error) => {
  console.error('❌ MongoDB Connection Failed:');
  console.error('Error:', error.message);
  console.error('\nPossible solutions:');
  console.error('1. Check if your IP is whitelisted in MongoDB Atlas');
  console.error('2. Verify username and password are correct');
  console.error('3. Check your internet connection');
  console.error('4. Try allowing access from anywhere (0.0.0.0/0) in Network Access');
  process.exit(1);
});
