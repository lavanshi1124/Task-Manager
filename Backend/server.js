const express = require("express");
const cors = require('cors');
const dotenv = require("dotenv");

const connectDB = require("./config/db")

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/tasks", require("./routes/TaskRoutes"));

app.get("/", (req, res) => {
    res.send("Task Manager API is running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});