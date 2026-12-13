const router = require("express").Router();
const Donor = require("../models/Donor");
const Request = require("../models/Request");

// PUBLIC: numbers for the home page
router.get("/", async (req, res, next) => {
  try {
    const totalDonors = await Donor.countDocuments({ status: "approved" });
    const requestsFulfilled = await Request.countDocuments({ status: "fulfilled" });
    res.json({ totalDonors, requestsFulfilled });
  } catch (err) { next(err); }
});

module.exports = router;
