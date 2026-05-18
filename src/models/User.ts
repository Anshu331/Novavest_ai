import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  role: {
    type: String,
    enum: ["investor", "analyst", "admin"],
    default: "investor",
  },
  notifications: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    aiSignals: { type: Boolean, default: true },
  },
  aiPreferences: {
    riskTolerance: { type: Number, default: 5 },
    signalFrequency: { type: Number, default: 5 },
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);
