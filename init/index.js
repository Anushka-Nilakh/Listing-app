const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

main().then(()=>{console.log("connection successful"); }).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wandarlust');
}

const initDB = async () => {
  await Listing.deleteMany({});
  try {
    const result = await Listing.insertMany(initData.data);
    console.log("Database Initialized");
    console.log(result);
  } catch (err) {
    console.error("Insert error:", err);
  }
};


initDB();


