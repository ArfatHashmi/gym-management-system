const express = require("express");
const router = express.Router();
const MembershipController = require("../Controllers/membership");
const auth = require("../Middleware/auth");

router.post("/add-membership", auth, MembershipController.addMembership);
router.get("/get-membership", auth, MembershipController.getmembership);

module.exports = router;
