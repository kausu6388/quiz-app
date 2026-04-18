const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Quiz = require("./models/Quiz");

const MONGO_URI = "mongodb://127.0.0.1:27017/quizDB";

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for Seeding...");

    // 1. Create a Seed User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    let user = await User.findOne({ email: "admin@quizvault.com" });
    if (!user) {
      user = await User.create({
        name: "Quiz Admin",
        email: "admin@quizvault.com",
        password: hashedPassword,
      });
      console.log("Created Admin User: admin@quizvault.com | password123");
    }

    // 2. Clear existing quizzes (Optional, just to prevent duplicates if ran multiple times)
    await Quiz.deleteMany({ title: "JavaScript Fundamentals" });

    // 3. Create a Demo Quiz
    const demoQuiz = await Quiz.create({
      title: "JavaScript Fundamentals",
      description: "Test your basic knowledge of JavaScript syntax, arrays, and functions.",
      creator: user._id,
      questions: [
        {
          questionText: "Which keyword is used to declare a block-scoped variable in JavaScript?",
          options: ["var", "let", "def", "int"],
          correctAnswer: "let",
        },
        {
          questionText: "What does `typeof null` return in JavaScript?",
          options: ["null", "undefined", "object", "string"],
          correctAnswer: "object",
        },
        {
          questionText: "Which array method is used to add an element to the end of an array?",
          options: ["push()", "pop()", "shift()", "unshift()"],
          correctAnswer: "push()",
        },
      ],
    });

    console.log("Created Demo Quiz:", demoQuiz.title);
    console.log("Seeding Completed Successfully! You can now log in and take the quiz.");
    
    process.exit(0);
  } catch (error) {
    console.error("Error Seeding Database:", error);
    process.exit(1);
  }
};

seedData();
