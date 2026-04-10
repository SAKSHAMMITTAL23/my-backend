const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];

// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// get messages
app.get("/messages", (req, res) => {
  res.json(messages);
});

// post message
app.post("/contact", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "All fields required" });
  }

  const msg = { id: Date.now(), name, email };
  messages.push(msg);

  res.json({ message: "Message saved successfully ✅" });
});

app.listen(3000, () => console.log("Server started"));