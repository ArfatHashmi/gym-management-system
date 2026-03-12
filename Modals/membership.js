const mongoose = require("mongoose");

const membershipSchema = mongoose.Schema(
  {
    months: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    gym: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "gym",
      required: true,
    },
  },
  { timestamps: true }
);

const modalMembership = mongoose.model("membership", membershipSchema);

module.exports = modalMembership;
