import mongoose from "mongoose";

const dbConnection = async () => {
  if (!process.env.MONGODB_URI) {
    console.error("DB Error: MONGODB_URI is not set in environment variables");
    return false;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Database Connected");
    return true;
  } catch (error) {
    console.error("DB Error: " + error.message);
    return false;
  }
};

export default dbConnection;