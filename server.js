// server.js
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

//create post
app.post("/posts", (req, res) => {
    const { content } = req.body;
  
    db.run(
      "INSERT INTO posts (content) VALUES (?)",
      [content],
      function (err) {
        if (err) return res.status(500).json(err);
        res.json({ id: this.lastID, content });
      }
    );
  });

//get all posts
app.get("/posts", (req, res) => {
    db.all(
      "SELECT * FROM posts ORDER BY created_at DESC",
      [],
      (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
      }
    );
  });

//upvote post
app.post("/posts/:id/upvote", (req, res) => {
    const { id } = req.params;
  
    db.run(
      "UPDATE posts SET upvotes = upvotes + 1 WHERE id = ?",
      [id],
      function (err) {
        if (err) return res.status(500).json(err);
        res.json({ success: true });
      }
    );
  });

//delete post
app.delete("/posts/:id", (req, res) => {
    const { id } = req.params;
  
    db.run("DELETE FROM posts WHERE id = ?", [id], function (err) {
      if (err) return res.status(500).json(err);
      res.json({ deleted: true });
    });
  });

  //listen
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });