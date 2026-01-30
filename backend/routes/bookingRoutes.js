const router = require("express").Router();
const controller = require("../controllers/bookingController");

router.post("/", controller.createBooking);
router.get("/user/:userId", controller.getMyBookings); // Get user's booking history (phải trước /:id)
router.get("/", controller.getBookings);
router.patch("/:id/status", controller.updateStatus);
router.put("/:id", controller.updateBooking);
router.delete("/:id", controller.deleteBooking);

module.exports = router;
