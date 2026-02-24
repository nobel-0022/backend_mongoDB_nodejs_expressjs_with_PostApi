const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect("mongodb+srv://yt:oBXxTtLJp44n69s6@yt-complete-backend.afhjzuq.mongodb.net/halley")
  

  console.log("Connected to DB")
}

module.exports = connectDB