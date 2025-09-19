import mongoose from "mongoose";

const uri = "mongodb+srv://ermib6_db_user:iEU0G6jflKW6t0SL@cluster0.5yylf1u.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas!");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Connection error:", err.message);
    process.exit(1);
  });
