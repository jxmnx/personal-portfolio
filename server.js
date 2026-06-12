const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const projects = [
  {
    id: 1,
    title: "Speak-Up",
    description: "Anonymous Reporting Platform that allows users to submit reports while maintaining privacy.",
    link: "https://github.com/jxmnx/SpeakUp-App"
  },
  {
    id: 2,
    title: "BMI Calculator",
    description: "Calculates Body Mass Index based on user input.",
    link: "https://jxmn.netlify.app/"
  },
  {
    id: 3,
    title: "Simple Interest Calculator",
    description: "Calculates simple interest using principal, rate, and time.",
    link: "https://simpleintercalculator.netlify.app/"
  },
  {
    id: 4,
    title: "Country Info Finder",
    description: "API-based web application that provides information about countries.",
    link: "https://countryxx.netlify.app/"
  }
];

app.get("/", (req, res) => {
  res.send("Mary Jasmin Portfolio Backend Running 🚀");
});

app.get("/projects", (req, res) => {
  res.json(projects);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});