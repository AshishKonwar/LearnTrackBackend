const mongoose = require("mongoose");

const seedUsers = require("./seedUsers");
const seedCourses = require("./seedCourses");
const seedLessons = require("./seedLessons");
const seedProgress = require("./seedProgress");
const seedActivities = require("./seedActivities");

const Users = require("../src/models/User");

const dotenv = require("dotenv"); 

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    await seedUsers();
    await seedCourses();
    await seedLessons();
    await seedProgress();
    await seedActivities();

    console.log(
      "Database seeded successfully"
    );

    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });