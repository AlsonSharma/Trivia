// data/seedData.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  {
    category: "Science",
    difficulty: "easy",
    type: "multiple",
    question: "What is the chemical symbol for gold?",
    correctAnswer: "Au",
    incorrectAnswers: ["Ag", "Fe", "Cu"],
    explanation: "Au comes from the Latin word 'aurum' meaning gold."
  },
  {
    category: "Science",
    difficulty: "medium",
    type: "multiple",
    question: "Which planet is known as the Red Planet?",
    correctAnswer: "Mars",
    incorrectAnswers: ["Venus", "Jupiter", "Saturn"],
    explanation: "Mars appears red due to iron oxide (rust) on its surface."
  },
  {
    category: "History",
    difficulty: "easy",
    type: "multiple",
    question: "In which year did World War II end?",
    correctAnswer: "1945",
    incorrectAnswers: ["1939", "1918", "1950"],
    explanation: "World War II ended on September 2, 1945."
  },
  {
    category: "Sports",
    difficulty: "easy",
    type: "multiple",
    question: "How many players are in a soccer team?",
    correctAnswer: "11",
    incorrectAnswers: ["10", "12", "9"],
    explanation: "A standard soccer team has 11 players on the field."
  },
  {
    category: "Entertainment",
    difficulty: "medium",
    type: "multiple",
    question: "Who played Iron Man in the Marvel Cinematic Universe?",
    correctAnswer: "Robert Downey Jr.",
    incorrectAnswers: ["Chris Evans", "Chris Hemsworth", "Mark Ruffalo"],
    explanation: "Robert Downey Jr. portrayed Tony Stark/Iron Man."
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Question.deleteMany();
    console.log('Cleared existing questions');

    // Insert sample data
    await Question.insertMany(sampleQuestions);
    console.log('Sample questions inserted successfully');

    // Count questions by category
    const counts = await Question.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    
    console.log('\nQuestion counts by category:');
    counts.forEach(item => {
      console.log(`${item._id}: ${item.count} questions`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();