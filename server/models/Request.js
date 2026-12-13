const mongoose = require("mongoose");
const C = require("../config/constants");

const requestSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true },
    contactPhone: { type: String, required: true, trim: true },
    bloodType: { type: String, required: true, enum: C.BLOOD_TYPES },
    bottles: { type: Number, required: true, min: 1, max: 20 },
    city: { type: String, required: true, enum: C.CITIES },
    hospital: { type: String, required: true, trim: true },
    status: { type: String, enum: ["pending", "fulfilled"], default: "pending" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);
