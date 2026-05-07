import mongoose from "mongoose";

const heroSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  realName: {
    type: String
  },

  year: {
    type: Number,
    required: true
  },

  house: {
    type: String,
    enum: ["Marvel", "DC"],
    required: true
  },

  bio: {
    type: String,
    required: true
  },

  equipment: {
    type: String
  },

  images: {
    type: [String],
    required: true
  }
});

export default mongoose.model("Hero", heroSchema);