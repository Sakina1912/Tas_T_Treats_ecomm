import mongoose from "mongoose";

const connectDB = async () => {
  const connection = await mongoose.connect(process.env.MONGODB_URI);
  console.log(`mongoose connected: ${connection.connection.host}`);
};

export default connectDB;
