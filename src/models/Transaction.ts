import mongoose, { Schema } from "mongoose";

const TransactionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User" },
  type: { type: String, enum: ["buy", "sell", "dividend"] },
  symbol: String,
  shares: Number,
  price: Number,
  total: Number,
  date: { type: Date, default: Date.now },
});

export default mongoose.models.Transaction ||
  mongoose.model("Transaction", TransactionSchema);
