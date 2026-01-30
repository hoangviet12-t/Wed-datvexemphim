const router = require("express").Router();
const controller = require("../controllers/userController");

// Auth routes
router.post("/register", controller.register);
router.post("/login", controller.login);

// Profile routes
router.put("/:id/profile", controller.updateProfile);
router.post("/:id/change-password", controller.changePassword);

// Test route
router.get("/test/all", controller.testUsers);

// User management routes (admin)
router.get("/", controller.getAllUsers);
router.get("/:id", controller.getUserById);
router.put("/:id", controller.updateUser);
router.delete("/:id", controller.deleteUser);

module.exports = router;
