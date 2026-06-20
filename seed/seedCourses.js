const Course = require("../src/models/Course");

const seedCourses = async () => {
  await Course.deleteMany();

  const courses = [
      {
      title: "Mathematics Basics",
      description: "Learn numbers, addition, subtraction, multiplication, and division."
      },
      {
      title: "English Grammar",
      description: "Improve grammar, vocabulary, and sentence formation."
      },
      {
      title: "Science Fundamentals",
      description: "Explore the basics of physics, chemistry, and biology."
      },
      {
      title: "Computer Basics",
      description: "Introduction to computers, software, and the internet."
      },
      {
      title: "Environmental Studies",
      description: "Learn about nature, ecosystems, and sustainability."
      },
      {
      title: "General Knowledge",
      description: "Build awareness of the world around you."
      },
      {
      title: "History for Beginners",
      description: "Discover important historical events and civilizations."
      },
      {
      title: "Geography Essentials",
      description: "Learn about countries, maps, climates, and landforms."
      },
      {
      title: "Creative Writing",
      description: "Develop storytelling and writing skills."
      },
      {
      title: "Public Speaking",
      description: "Build confidence in communication and presentations."
      },
      ];


  const createdCourses = await Course.insertMany(
    courses
  );

  console.log(
    `${createdCourses.length} courses seeded`
  );

  return createdCourses;
};

module.exports = seedCourses;