const Lesson = require("../src/models/Lesson");
const Course = require("../src/models/Course");

const seedLessons = async () => {
  await Lesson.deleteMany();

  const courses = await Course.find();

  const lessons = [

// Mathematics Basics
{ title: "Numbers and Number Systems", content: "Learn about natural numbers, whole numbers, and integers.", course: courses[0]._id },
{ title: "Addition and Subtraction", content: "Master basic arithmetic operations.", course: courses[0]._id },
{ title: "Multiplication Tables", content: "Learn multiplication facts and patterns.", course: courses[0]._id },
{ title: "Division Methods", content: "Understand short and long division.", course: courses[0]._id },
{ title: "Fractions", content: "Introduction to fractions and equivalent fractions.", course: courses[0]._id },
{ title: "Decimals", content: "Learn decimal numbers and operations.", course: courses[0]._id },
{ title: "Percentages", content: "Understand percentages in daily life.", course: courses[0]._id },
{ title: "Basic Algebra", content: "Introduction to variables and equations.", course: courses[0]._id },
{ title: "Geometry Basics", content: "Learn about shapes and angles.", course: courses[0]._id },
{ title: "Mathematics Assessment", content: "Review and test mathematical concepts.", course: courses[0]._id },

// English Grammar
{ title: "Parts of Speech", content: "Introduction to nouns, verbs, adjectives, and adverbs.", course: courses[1]._id },
{ title: "Nouns and Pronouns", content: "Learn how naming words and pronouns work.", course: courses[1]._id },
{ title: "Verbs", content: "Understand action words and helping verbs.", course: courses[1]._id },
{ title: "Tenses", content: "Learn present, past, and future tenses.", course: courses[1]._id },
{ title: "Adjectives and Adverbs", content: "Describe nouns and actions effectively.", course: courses[1]._id },
{ title: "Sentence Formation", content: "Build meaningful and grammatically correct sentences.", course: courses[1]._id },
{ title: "Punctuation", content: "Learn commas, periods, question marks, and more.", course: courses[1]._id },
{ title: "Vocabulary Building", content: "Expand your word knowledge.", course: courses[1]._id },
{ title: "Reading Comprehension", content: "Improve reading and understanding skills.", course: courses[1]._id },
{ title: "Grammar Assessment", content: "Test your grammar and language skills.", course: courses[1]._id },

// Science Fundamentals
{ title: "What is Science?", content: "Introduction to scientific thinking.", course: courses[2]._id },
{ title: "Living and Non-Living Things", content: "Understand characteristics of living things.", course: courses[2]._id },
{ title: "States of Matter", content: "Learn about solids, liquids, and gases.", course: courses[2]._id },
{ title: "Force and Motion", content: "Understand how objects move.", course: courses[2]._id },
{ title: "Energy Around Us", content: "Different forms of energy and their uses.", course: courses[2]._id },
{ title: "Plants and Their Functions", content: "Learn about plant structure and growth.", course: courses[2]._id },
{ title: "Human Body Basics", content: "Introduction to body systems.", course: courses[2]._id },
{ title: "Weather and Climate", content: "Understand weather patterns and seasons.", course: courses[2]._id },
{ title: "Earth and Space", content: "Learn about planets and the solar system.", course: courses[2]._id },
{ title: "Science Assessment", content: "Review science concepts.", course: courses[2]._id },

// Computer Basics
{ title: "Introduction to Computers", content: "Learn what computers are and how they work.", course: courses[3]._id },
{ title: "Parts of a Computer", content: "Identify hardware components.", course: courses[3]._id },
{ title: "Using a Keyboard and Mouse", content: "Learn basic computer operations.", course: courses[3]._id },
{ title: "Operating Systems", content: "Understand Windows and other operating systems.", course: courses[3]._id },
{ title: "Files and Folders", content: "Manage digital files effectively.", course: courses[3]._id },
{ title: "Introduction to the Internet", content: "Learn how the internet works.", course: courses[3]._id },
{ title: "Web Browsers", content: "Navigate websites safely.", course: courses[3]._id },
{ title: "Online Safety", content: "Protect yourself online.", course: courses[3]._id },
{ title: "Introduction to Coding", content: "Understand basic programming concepts.", course: courses[3]._id },
{ title: "Computer Basics Assessment", content: "Evaluate computer knowledge.", course: courses[3]._id },

// Environmental Studies
{ title: "Our Environment", content: "Introduction to the environment.", course: courses[4]._id },
{ title: "Natural Resources", content: "Understand resources provided by nature.", course: courses[4]._id },
{ title: "Ecosystems", content: "Learn how living things interact.", course: courses[4]._id },
{ title: "Air and Water", content: "Importance of clean air and water.", course: courses[4]._id },
{ title: "Plants and Animals", content: "Study biodiversity.", course: courses[4]._id },
{ title: "Pollution", content: "Types and effects of pollution.", course: courses[4]._id },
{ title: "Conservation", content: "Protecting natural resources.", course: courses[4]._id },
{ title: "Climate Change", content: "Understanding environmental challenges.", course: courses[4]._id },
{ title: "Sustainable Living", content: "Eco-friendly practices.", course: courses[4]._id },
{ title: "Environmental Assessment", content: "Review environmental concepts.", course: courses[4]._id },

// General Knowledge
{ title: "Countries of the World", content: "Learn about nations and capitals.", course: courses[5]._id },
{ title: "National Symbols", content: "Understand important symbols.", course: courses[5]._id },
{ title: "Famous Personalities", content: "Learn about influential people.", course: courses[5]._id },
{ title: "World Wonders", content: "Explore famous landmarks.", course: courses[5]._id },
{ title: "Important Inventions", content: "Discover inventions that changed the world.", course: courses[5]._id },
{ title: "Sports Around the World", content: "Popular sports and events.", course: courses[5]._id },
{ title: "Current Affairs Basics", content: "Introduction to world events.", course: courses[5]._id },
{ title: "Space Discoveries", content: "Major achievements in space exploration.", course: courses[5]._id },
{ title: "Famous Festivals", content: "Learn about global celebrations.", course: courses[5]._id },
{ title: "General Knowledge Quiz", content: "Test your knowledge.", course: courses[5]._id },

// General Knowledge
{ title: "Countries and Capitals", content: "Learn the capitals of major countries around the world.", course: courses[5]._id },
{ title: "National Symbols", content: "Understand the importance of flags, emblems, and national anthems.", course: courses[5]._id },
{ title: "Famous Personalities", content: "Learn about influential leaders, scientists, and artists.", course: courses[5]._id },
{ title: "World Wonders", content: "Explore the Seven Wonders of the World.", course: courses[5]._id },
{ title: "Important Inventions", content: "Discover inventions that changed human life.", course: courses[5]._id },
{ title: "Sports and Games", content: "Learn about popular sports and international tournaments.", course: courses[5]._id },
{ title: "Space Exploration", content: "Understand major achievements in space science.", course: courses[5]._id },
{ title: "World Organizations", content: "Introduction to the UN, WHO, and other organizations.", course: courses[5]._id },
{ title: "Current Affairs Basics", content: "Build awareness of important world events.", course: courses[5]._id },
{ title: "General Knowledge Quiz", content: "Assess your understanding of general knowledge topics.", course: courses[5]._id },

// History for Beginners
{ title: "Introduction to History", content: "Learn why history is important and how it is studied.", course: courses[6]._id },
{ title: "Ancient Civilizations", content: "Explore the Indus Valley, Egyptian, and Mesopotamian civilizations.", course: courses[6]._id },
{ title: "Early Human Life", content: "Understand how humans lived in prehistoric times.", course: courses[6]._id },
{ title: "The Maurya Empire", content: "Learn about one of India's greatest empires.", course: courses[6]._id },
{ title: "The Gupta Empire", content: "Discover the Golden Age of ancient India.", course: courses[6]._id },
{ title: "Medieval India", content: "Understand the major kingdoms and rulers of medieval India.", course: courses[6]._id },
{ title: "The Mughal Empire", content: "Study the rise and contributions of the Mughals.", course: courses[6]._id },
{ title: "Indian Freedom Movement", content: "Learn about India's struggle for independence.", course: courses[6]._id },
{ title: "Important Historical Leaders", content: "Explore the lives of Gandhi, Nehru, and other leaders.", course: courses[6]._id },
{ title: "History Assessment", content: "Review and evaluate historical concepts.", course: courses[6]._id },

// Geography Essentials
{ title: "Introduction to Geography", content: "Understand the study of Earth and its features.", course: courses[7]._id },
{ title: "Maps and Globes", content: "Learn how maps and globes represent the Earth.", course: courses[7]._id },
{ title: "Continents and Oceans", content: "Explore the seven continents and five oceans.", course: courses[7]._id },
{ title: "Landforms", content: "Learn about mountains, plains, plateaus, and valleys.", course: courses[7]._id },
{ title: "Weather and Climate", content: "Understand weather patterns and climate zones.", course: courses[7]._id },
{ title: "Natural Resources", content: "Study Earth's valuable resources and their uses.", course: courses[7]._id },
{ title: "Rivers and Water Bodies", content: "Learn about major rivers, lakes, and seas.", course: courses[7]._id },
{ title: "Population and Settlements", content: "Understand how people live and settle around the world.", course: courses[7]._id },
{ title: "Environmental Challenges", content: "Explore issues like pollution and climate change.", course: courses[7]._id },
{ title: "Geography Assessment", content: "Test your knowledge of geographical concepts.", course: courses[7]._id },

// Creative Writing
{ title: "Introduction to Creative Writing", content: "Learn the basics of expressing ideas through writing.", course: courses[8]._id },
{ title: "Building Vocabulary", content: "Expand your word bank to improve writing.", course: courses[8]._id },
{ title: "Descriptive Writing", content: "Learn to create vivid descriptions using sensory details.", course: courses[8]._id },
{ title: "Character Creation", content: "Develop interesting and believable characters.", course: courses[8]._id },
{ title: "Story Structure", content: "Understand beginnings, conflicts, and endings.", course: courses[8]._id },
{ title: "Dialogue Writing", content: "Write natural and engaging conversations.", course: courses[8]._id },
{ title: "Poetry Basics", content: "Introduction to poems, rhyme, and rhythm.", course: courses[8]._id },
{ title: "Short Story Writing", content: "Learn to write complete short stories.", course: courses[8]._id },
{ title: "Editing and Revising", content: "Improve writing through revision techniques.", course: courses[8]._id },
{ title: "Creative Writing Project", content: "Apply learned skills to create an original story.", course: courses[8]._id },

// Public Speaking
{ title: "Introduction to Public Speaking", content: "Understand the importance of communication skills.", course: courses[9]._id },
{ title: "Overcoming Stage Fear", content: "Build confidence while speaking in front of others.", course: courses[9]._id },
{ title: "Voice and Pronunciation", content: "Improve clarity and speaking techniques.", course: courses[9]._id },
{ title: "Body Language", content: "Learn how gestures and posture affect communication.", course: courses[9]._id },
{ title: "Speech Organization", content: "Structure speeches effectively.", course: courses[9]._id },
{ title: "Storytelling Techniques", content: "Use stories to engage an audience.", course: courses[9]._id },
{ title: "Persuasive Speaking", content: "Learn how to influence and convince listeners.", course: courses[9]._id },
{ title: "Presentation Skills", content: "Create and deliver engaging presentations.", course: courses[9]._id },
{ title: "Handling Questions", content: "Respond confidently to audience questions.", course: courses[9]._id },
{ title: "Final Speech Presentation", content: "Deliver a complete speech using learned skills.", course: courses[9]._id },

];

  const createdLessons =
    await Lesson.insertMany(lessons);

  for (const lesson of createdLessons) {
    await Course.findByIdAndUpdate(
      lesson.course,
      {
        $push: {
          lessons: lesson._id,
        },
      }
    );
  }

  console.log(
    `${createdLessons.length} lessons seeded`
  );

  return createdLessons;
};

module.exports = seedLessons;