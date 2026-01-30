const router = require("express").Router();
const controller = require("../controllers/showtimeController");

router.get("/", controller.getShowtimes);
router.post("/", controller.createShowtime);
router.delete("/:id", controller.deleteShowtime);

module.exports = router;
