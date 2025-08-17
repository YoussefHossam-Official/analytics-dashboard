import mongoose from "mongoose";
const EventSchema = new mongoose.Schema({
  app: String,
  userId: String,
  type: String,
  payload: Object
}, { timestamps: true });
export default mongoose.model("Event", EventSchema);
