const router = require("express").Router();
const Request = require("../models/Request");
const formLimiter = require("../middleware/rateLimit");

// PUBLIC: emergency blood request
router.post("/", formLimiter, async (req, res, next) => {
  try {
    const { patientName, contactPhone, bloodType, bottles, city, hospital } = req.body;
    await Request.create({ patientName, contactPhone, bloodType, bottles, city, hospital });
    res.status(201).json({ message: "Request sent. Admin has been notified." });
  } catch (err) { next(err); }
});

module.exports = router;
