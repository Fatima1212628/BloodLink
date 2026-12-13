const router = require("express").Router();
const Donor = require("../models/Donor");
const formLimiter = require("../middleware/rateLimit");

// PUBLIC: list approved donors (filter by blood type and city)
router.get("/", async (req, res, next) => {
  try {
    const filter = { status: "approved" };
    if (req.query.bloodType) filter.bloodType = req.query.bloodType;
    if (req.query.city) filter.city = req.query.city;

    const donors = await Donor.find(filter).sort({ createdAt: -1 });
    res.json(donors.map((d) => d.toPublic()));
  } catch (err) { next(err); }
});

// PUBLIC: reveal the phone number of one approved donor (when "Contact" is clicked)
router.get("/:id/contact", async (req, res, next) => {
  try {
    const donor = await Donor.findOne({ _id: req.params.id, status: "approved" });
    if (!donor) return res.status(404).json({ message: "Donor not found" });
    res.json({ phone: donor.phone });
  } catch (err) { next(err); }
});

// PUBLIC: someone applies to become a donor
router.post("/", formLimiter, async (req, res, next) => {
  try {
    const { name, phone, bloodType, city, age, weight, recentIllness, illnessNote, lastDonationDate, consent } = req.body;
    if (!consent) return res.status(400).json({ message: "Consent is required" });

    // Only the listed fields are saved. Status is always "pending" here.
    const donor = await Donor.create({
      name, phone, bloodType, city, age, weight,
      recentIllness, illnessNote,
      lastDonationDate: lastDonationDate || null,
      consent
    });
    res.status(201).json({ message: "Application submitted. Admin will review it.", id: donor._id });
  } catch (err) { next(err); }
});

module.exports = router;
