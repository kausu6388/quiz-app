const Attempt = require("../models/Attempt");
const Quiz = require("../models/Quiz");

// @desc    Submit a quiz attempt
// @route   POST /api/attempts/:quizId
// @access  Private
const submitAttempt = async (req, res) => {
  try {
    const { answers } = req.body;
    const { quizId } = req.params;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Answers array is required" });
    }

    let score = 0;
    const totalQuestions = quiz.questions.length;

    // Calculate score and build detailed analysis
    const analysis = [];
    quiz.questions.forEach((question) => {
      const userAnswer = answers.find(
        (ans) => ans.questionId === question._id.toString()
      );

      const isCorrect = userAnswer && userAnswer.selectedOption === question.correctAnswer;
      if (isCorrect) {
        score++;
      }

      analysis.push({
        questionId: question._id,
        questionText: question.questionText,
        options: question.options,
        userAnswer: userAnswer ? userAnswer.selectedOption : null,
        correctAnswer: question.correctAnswer,
        isCorrect: isCorrect
      });
    });

    const attempt = new Attempt({
      user: req.user.id,
      quiz: quizId,
      score,
      totalQuestions,
    });

    const savedAttempt = await attempt.save();

    res.status(201).json({
      message: "Attempt submitted successfully",
      attempt: savedAttempt,
      analysis: analysis,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user's attempt history
// @route   GET /api/attempts/history
// @access  Private
const getUserHistory = async (req, res) => {
  try {
    const attempts = await Attempt.find({ user: req.user.id })
      .populate("quiz", "title description")
      .sort({ createdAt: -1 });

    res.status(200).json(attempts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get leaderboard for a specific quiz
// @route   GET /api/attempts/:quizId/leaderboard
// @access  Private
const getLeaderboard = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { ObjectId } = require("mongoose").Types;

    const leaderboard = await Attempt.aggregate([
      // 1. Match attempts for this specific quiz
      { $match: { quiz: new ObjectId(quizId) } },
      // 2. Sort by highest score first, then earliest created attempt
      { $sort: { score: -1, createdAt: 1 } },
      // 3. Group by user, meaning we only take their best attempt (first one due to sort)
      {
        $group: {
          _id: "$user",
          score: { $first: "$score" },
          totalQuestions: { $first: "$totalQuestions" },
          attemptId: { $first: "$_id" }
        }
      },
      // 4. Sort the grouped users by their max score again
      { $sort: { score: -1 } },
      // 5. Limit to Top 10
      { $limit: 10 },
      // 6. Look up user details
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "userObj"
        }
      },
      // 7. Unwind user object array
      { $unwind: "$userObj" },
      // 8. Project exactly what the frontend needs
      {
        $project: {
          _id: 0,
          userId: "$_id",
          name: "$userObj.name",
          score: 1,
          totalQuestions: 1
        }
      }
    ]);

    res.status(200).json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get global leaderboard
// @route   GET /api/attempts/leaderboard/global
// @access  Private
const getGlobalLeaderboard = async (req, res) => {
  try {
    const globalLeaderboard = await Attempt.aggregate([
      { $sort: { score: -1, createdAt: 1 } },
      {
        $group: {
          _id: { user: "$user", quiz: "$quiz" },
          maxScore: { $first: "$score" }
        }
      },
      {
        $group: {
          _id: "$_id.user",
          totalScore: { $sum: "$maxScore" }
        }
      },
      { $sort: { totalScore: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "userObj"
        }
      },
      { $unwind: "$userObj" },
      {
        $project: {
          _id: 0,
          userId: "$_id",
          name: "$userObj.name",
          totalScore: 1
        }
      }
    ]);

    res.status(200).json(globalLeaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitAttempt,
  getUserHistory,
  getLeaderboard,
  getGlobalLeaderboard,
};
