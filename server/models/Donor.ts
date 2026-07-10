import mongoose, { Schema, Document } from "mongoose";

export interface IDonor extends Document {
  name: string;
  phone: string;
  bloodGroup: string;
  state: string;
  district: string;
  city: string;
  createdAt: Date;
}

const DonorSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
    unique: true,
  },
  bloodGroup: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    default: "Kerala",
    required: true,
  },
  district: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export const Donor = mongoose.models.Donor || mongoose.model<IDonor>("Donor", DonorSchema);
