import mongoose from "mongoose";

const database = async () => {
  try {
    // Check if MONGODB_URI is defined
    if (!process.env.MONGODB_URI) {
      console.error("❌ ERROR: MONGODB_URI is not defined in .env file");
      console.error("Please add MONGODB_URI to your .env file");
      process.exit(1);
    }

    console.log("🔄 Connecting to MongoDB...");
    
    // Configure Mongoose connection options
    const mongooseOptions = {
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 30000,
      family: 4, // Use IPv4, skip trying IPv6
      retryWrites: true,
      w: 'majority',
      maxPoolSize: 10,
      minPoolSize: 5,
    };

    await mongoose.connect(process.env.MONGODB_URI, mongooseOptions);
    
    console.log("✅ MongoDB Connected Successfully!");
    console.log("📍 Database URI:", process.env.MONGODB_URI.replace(/:[^:]*@/, ":****@"));
    
  } catch (err) {
    console.error("❌ MongoDB Connection Failed!");
    console.error("Error:", err.message);
    console.error("\n💡 Troubleshooting Tips:");
    console.error("1. Make sure MONGODB_URI is set in .env file");
    console.error("2. Check if MongoDB server is running");
    console.error("3. Verify your internet connection");
    console.error("4. If using MongoDB Atlas, check your IP whitelist");
    console.error("5. Make sure username/password are correct\n");
    
    // Retry connection after 5 seconds
    console.log("🔄 Retrying in 5 seconds...");
    setTimeout(() => {
      database();
    }, 5000);
  }

  // Log connection events
  mongoose.connection.on('connected', () => {
    console.log('✅ Mongoose connected to MongoDB');
  });

  mongoose.connection.on('error', (err) => {
    console.error('❌ Mongoose connection error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️  Mongoose disconnected from MongoDB');
  });
};

export default database;
