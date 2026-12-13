const rateLimit = require("express-rate-limit");

// Max 10 form submissions per 15 minutes per person (stops spam)
module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many requests, please try again later" }
});
