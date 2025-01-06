const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27018/social_movies");
    console.log(`MongoDB connecté...`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
