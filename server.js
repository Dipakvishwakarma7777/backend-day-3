const express = require("express");

const App = express();

App.use(express.json());

const note = [];

App.post("/abc", (req, res) => {
  console.log(req.body);

  note.push(req.body);
  res.send("create successfully");
});

App.get("/", (req, res) => {
  res.send(note);
});

App.listen(3000, () => {
  console.log("server Start");
});
