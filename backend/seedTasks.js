
import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/userModel.js";
import Task from "./models/taskModel.js";

const sampleTasks = [
  ["Complete DSA assignment", "high", "todo"],
  ["Prepare DBMS notes", "medium", "todo"],
  ["Practice SQL queries", "low", "todo"],
  ["Build authentication API", "high", "in progress"],
  ["Fix React dashboard", "medium", "in progress"],
  ["Write project documentation", "normal", "in progress"],
  ["Complete OS assignment", "high", "completed"],
  ["Revise computer networks", "normal", "completed"],
  ["Update GitHub README", "low", "completed"],
];

try {
  await mongoose.connect(process.env.MONGODB_URI);

  const user = await User.findOne({ isAdmin: false })
    .sort({ createdAt: -1 });

  if (!user) {
    throw new Error("No regular user found in database.");
  }

  const existing = await Task.find({
    team: user._id,
    title: { $in: sampleTasks.map(task => task[0]) },
  }).select("title");

  const existingTitles = new Set(existing.map(task => task.title));

  const tasks = sampleTasks
    .filter(([title]) => !existingTitles.has(title))
    .map(([title, priority, stage]) => ({
      title,
      priority,
      stage,
      description: `Sample task for testing: ${title}`,
      team: [user._id],
      isTrashed: false,
    }));

  if (tasks.length) {
    await Task.insertMany(tasks);
  }

  console.log(`Inserted ${tasks.length} sample tasks.`);
  console.log(`User: ${user.email}`);
  console.log(`Total sample tasks: ${sampleTasks.length}`);
} catch (error) {
  console.error("Seeding failed:", error.message);
} finally {
  await mongoose.disconnect();
}
