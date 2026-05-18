import mongoose, { Schema } from "mongoose";

const PortfolioSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User" },
  totalValue: Number,
  monthlyGrowth: Number,
  riskScore: Number,
  assets: [
    {
      symbol: String,
      name: String,
      value: Number,
      allocation: Number,
      change: Number,
    },
  ],
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Portfolio ||
  mongoose.model("Portfolio", PortfolioSchema);
