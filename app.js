const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors"); 

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

mongoose  
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    console.log("URI:", process.env.MONGO_URI);
    console.log(
      "Database:",
      mongoose.connection.db.databaseName
    );
  })
  .catch((error) => {
    console.log(error);
  });

app.use("/api/auth", require("./src/routes/auth.routes"));
app.use("/api/course", require("./src/routes/course.routes"));
app.use("/api/dashboard", require("./src/routes/dashboard.routes"));
app.use("/api/mentor", require("./src/routes/course.routes"));
app.use("/api/activity", require("./src/routes/activity.routes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server running on port", PORT);
})