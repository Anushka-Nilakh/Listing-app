const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ListingSchema = new Schema({
  title: {
    type: String,
    
  },
  description: {
    type: String,
  },
  image: {
    filename: {
      type: String,
      default: "listingimage"
    },
    url: {
      type: String,
      default: "https://unsplash.com/photos/sunset-over-a-rocky-beach-with-calm-waves-hL4JNNkWiwI",
      set: (v) =>
        v === ""
          ? "https://unsplash.com/photos/sunset-over-a-rocky-beach-with-calm-waves-hL4JNNkWiwI"
          : v,
    },
  },
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
});

const Listing = mongoose.model("Listing", ListingSchema);
module.exports = Listing;

