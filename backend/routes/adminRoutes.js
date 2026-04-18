const express = require("express");
const router = express.Router();
const {
  getAllAdminQuizzes,
  getAdminQuizById,
  createAdminQuiz,
  updateAdminQuiz,
  deleteAdminQuiz,
} = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

// All routes in this file are protected and admin-only
router.use(protect, admin);

router.route("/quizzes")
  .get(getAllAdminQuizzes)
  .post(createAdminQuiz);

router.route("/quizzes/:id")
  .get(getAdminQuizById)
  .put(updateAdminQuiz)
  .delete(deleteAdminQuiz);

module.exports = router;
