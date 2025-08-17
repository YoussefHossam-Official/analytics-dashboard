import mongoose from "mongoose";
const AlertSchema = new mongoose.Schema({
  name: String,
  query: Object, // e.g., { type: "purchase" }
  threshold: Number, // count per minute
  enabled: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model("Alert", AlertSchema);
