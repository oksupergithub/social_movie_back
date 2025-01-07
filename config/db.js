const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose
      .connect("mongodb://127.0.0.1:27018/social_movies", {})
      .then(() => {
        console.log(`MongoDB connecté...`);
      })
      .catch((error) => {
        console.log(error);
      });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
module.exports = connectDB;
