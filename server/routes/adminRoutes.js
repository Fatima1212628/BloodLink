const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Donor = require("../models/Donor");
const Request = require("../models/Request");
const requireAdmin = require("../middleware/auth");

// ---------- LOGIN (the only public admin route) ----------
router.post("/login", async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      return res.status(401).json({ message: "Wrong username or password" });
    }
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ token });
  } catch (err) { next(err); }
});

// Everything below this line needs a valid login token
router.use(requireAdmin);

// DONORS 
router.get("/donors", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.bloodType) filter.bloodType = req.query.bloodType;
    if (req.query.city) filter.city = req.query.city;
    const donors = await Donor.find(filter).sort({ createdAt: -1 });
    res.json(donors.map((d) => d.toAdmin()));
  } catch (err) { next(err); }
});

// Admin adds a donor directly (already approved)
router.post("/donors", async (req, res, next) => {
  try {
    const donor = await Donor.create({ ...req.body, consent: true, status: "approved" });
    res.status(201).json(donor.toAdmin());
  } catch (err) { next(err); }
});

// Approve or reject
router.patch("/donors/:id/status", async (req, res, next) => {
  try {
    const { status, rejectionReason } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }
    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      { status, rejectionReason: rejectionReason || "" },
      { new: true }
    );
    if (!donor) return res.status(404).json({ message: "Donor not found" });
    res.json(donor.toAdmin());
  } catch (err) { next(err); }
});

// Availability switch (and optionally update last donation date)
router.patch("/donors/:id/availability", async (req, res, next) => {
  try {
    const update = {};
    if (typeof req.body.isAvailable === "boolean") update.isAvailable = req.body.isAvailable;
    if (req.body.lastDonationDate) update.lastDonationDate = req.body.lastDonationDate;
    const donor = await Donor.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!donor) return res.status(404).json({ message: "Donor not found" });
    res.json(donor.toAdmin());
  } catch (err) { next(err); }
});

router.delete("/donors/:id", async (req, res, next) => {
  try {
    await Donor.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { next(err); }
});

// ---------- EMERGENCY REQUESTS ----------
router.get("/requests", async (req, res, next) => {
  try {
    const requests = await Request.find().sort({ status: -1, createdAt: -1 });
    res.json(requests);
  } catch (err) { next(err); }
});

router.patch("/requests/:id", async (req, res, next) => {
  try {
    const request = await Request.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!request) return res.status(404).json({ message: "Request not found" });
    res.json(request);
  } catch (err) { next(err); }
});

module.exports = router;
