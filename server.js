// FILE: server.js

const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Route
app.post("/submit", (req, res) => {

  const { name, email, message } = req.body;

  console.log("Form Data Received:");
  console.log(name, email, message);

  res.json({
    message: "Form Submitted Successfully!"
  });

});

// Server Start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});