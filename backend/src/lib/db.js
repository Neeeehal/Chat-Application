import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,      // new URL parser
      useUnifiedTopology: true,   // new topology engine
      ssl: true                   // Atlas ke liye SSL
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ Error in connecting to MongoDB:", error.message);
    process.exit(1);
  }
};
