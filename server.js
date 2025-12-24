const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// CONNEXION DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.log(err));

// ROUTES API
app.use("/items", require("./routes/items"));

app.get("/", (req, res) => res.send("API Bring! Clone"));

// FRONTEND (React build)
app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build", "index.html"));
});

// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Serveur démarré sur " + PORT));
