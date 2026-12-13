const mongoose = require("mongoose");
const C = require("../config/constants");

const donorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    bloodType: { type: String, required: true, enum: C.BLOOD_TYPES },
    city: { type: String, required: true, enum: C.CITIES },
    age: { type: Number, required: true },
    weight: { type: Number, required: true },
    recentIllness: { type: Boolean, default: false },
    illnessNote: { type: String, default: "" },
    lastDonationDate: { type: Date, default: null }, // null = never donated
    consent: { type: Boolean, required: true },

    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    rejectionReason: { type: String, default: "" },
    isAvailable: { type: Boolean, default: true } // admin switch
  },
  { timestamps: true }
);

// Makes the public search faster
donorSchema.index({ status: 1, bloodType: 1, city: 1 });

// Date when this donor can donate again (null = can donate now)
donorSchema.methods.availableFrom = function () {
  if (!this.lastDonationDate) return null;
  const d = new Date(this.lastDonationDate);
  d.setDate(d.getDate() + C.DAYS_BETWEEN_DONATIONS);
  return d;
};

// Final availability = admin switch ON and the waiting period is over
donorSchema.methods.isAvailableNow = function () {
  const from = this.availableFrom();
  return this.isAvailable && (!from || from <= new Date());
};

// Warnings shown to the admin (they do NOT reject automatically)
donorSchema.methods.warnings = function () {
  const w = [];
  if (this.age < C.MIN_AGE || this.age > C.MAX_AGE) w.push("Age outside " + C.MIN_AGE + "-" + C.MAX_AGE);
  if (this.weight < C.MIN_WEIGHT) w.push("Weight under " + C.MIN_WEIGHT + " kg");
  if (this.recentIllness) w.push("Recent illness reported");
  return w;
};

// Shape of the data we send to the public (no phone number here)
donorSchema.methods.toPublic = function () {
  return {
    _id: this._id,
    name: this.name,
    bloodType: this.bloodType,
    city: this.city,
    available: this.isAvailableNow(),
    availableFrom: this.availableFrom()
  };
};

// Shape of the data we send to the admin
donorSchema.methods.toAdmin = function () {
  return { ...this.toObject(), available: this.isAvailableNow(), availableFrom: this.availableFrom(), warnings: this.warnings() };
};

module.exports = mongoose.model("Donor", donorSchema);
