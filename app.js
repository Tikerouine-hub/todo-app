const express = require("express");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes ");
const taskRoutes = require("./routes/taskRoutes ");
const security = require("./security"); 
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

security(app);

app.use(userRoutes);
app.use(taskRoutes);

mongoose.connect("mongodb+srv://AmineDiv:cRF5uHYofH29kFtq@cluster0.htprhb7.mongodb.net/todo-app?retryWrites=true&w=majority")
.then(() => {
  console.log("Database connected");
  app.listen(3000, () => console.log("Server running on port 3000"));
})
.catch(err => console.log(err));