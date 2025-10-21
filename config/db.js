// import mongoose from "mongoose";
// import dotenv from 'dotenv';

// dotenv.config();

// const connectDB = async () => {
//   try {
//     // Remove deprecated options and use only necessary ones
//     const options = {
//       serverApi: {
//         version: '1',
//         strict: true,
//         deprecationErrors: true
//       }
//     };

//     // Add connection and error handlers before connecting
//     mongoose.connection.on('connected', () => {
//       console.log("✅ MongoDB Atlas Connected Successfully");
//     });

//     mongoose.connection.on('error', err => {
//       console.error('MongoDB connection error:', err);
//     });

//     mongoose.connection.on('disconnected', () => {
//       console.warn('MongoDB disconnected. Attempting to reconnect...');
//     });

//     mongoose.connection.on('reconnected', () => {
//       console.log('MongoDB reconnected successfully');
//     });

//     // Attempt connection
//     await mongoose.connect(process.env.MONGO_URI, options);

//   } catch (error) {
//     console.error("❌ MongoDB Connection Failed", error);
//     // Log more details about the error
//     if (error.name === 'MongooseServerSelectionError') {
//       console.error("Connection Details:", {
//         uri: process.env.MONGO_URI?.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'), // Hide credentials
//         error: error.message
//       });
//     }
//     process.exit(1);
//   }
// };

// export default connectDB;





// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGO_URI, {
//       serverSelectionTimeoutMS: 10000,
//       ssl: true,
//       tlsInsecure: true, // 👈 Windows/OpenSSL ke SSL issue ko bypass karta hai
//     });
//     console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error("❌ MongoDB Connection Failed", error);
//   }
// };

// export default connectDB;








import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed", error);
    process.exit(1);
  }
};

export default connectDB;
