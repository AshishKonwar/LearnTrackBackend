const bcrypt = require("bcryptjs");
const User = require("../src/models/User");

const seedUsers = async () => {
  await User.deleteMany();

  const password = await bcrypt.hash(
    "123456",
    10
  );

  const users = [
    {
      name: "Admin User",
      email: "admin@learntrack.com",
      password,
      role: "admin",
    },

    {
      name: "Ashish Konwar",
      email: "ashish@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Ritul Bora",
      email: "ritul@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Manash Gogoi",
      email: "manash@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Joonmoni Saikia",
      email: "joonmoni@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Pranjal Dutta",
      email: "pranjal@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Rupam Kalita",
      email: "rupam@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Ankita Sharma",
      email: "ankita@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Nayan Jyoti Das",
      email: "nayan@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Pallabi Baruah",
      email: "pallabi@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Himadri Chetia",
      email: "himadri@learntrack.com",
      password,
      role: "student",
    },

    {
      name: "Mrinmoyee Hazarika",
      email: "mrinmoyee@learntrack.com",
      password,
      role: "student",
    },
  ];

  const createdUsers =
    await User.insertMany(users);

  console.log(
    `${createdUsers.length} users seeded`
  );

  return createdUsers;
};

module.exports = seedUsers;