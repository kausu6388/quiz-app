const Quiz = require("../models/Quiz");

// @desc    Get all quizzes (including correct answers)
// @route   GET /api/admin/quizzes
// @access  Private/Admin
const getAllAdminQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate("creator", "name");
    res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single quiz (including correct answers)
// @route   GET /api/admin/quizzes/:id
// @access  Private/Admin
const getAdminQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate("creator", "name");
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create quiz (as admin)
// @route   POST /api/admin/quizzes
// @access  Private/Admin
const createAdminQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({ message: "Title and questions are required" });
    }

    const quiz = new Quiz({
      title,
      description,
      questions,
      creator: req.user.id,
    });

    const createdQuiz = await quiz.save();
    res.status(201).json(createdQuiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update any quiz (as admin)
// @route   PUT /api/admin/quizzes/:id
// @access  Private/Admin
const updateAdminQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const updatedQuiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedQuiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete any quiz (as admin)
// @route   DELETE /api/admin/quizzes/:id
// @access  Private/Admin
const deleteAdminQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    await quiz.deleteOne();

    res.status(200).json({ message: "Quiz removed successfully", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllAdminQuizzes,
  getAdminQuizById,
  createAdminQuiz,
  updateAdminQuiz,
  deleteAdminQuiz,
};
