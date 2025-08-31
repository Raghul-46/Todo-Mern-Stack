//import express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
//load express
const app = express();

app.use(express.json());
app.use(cors());

// //create a array
// let todos = [];
mongoose
  .connect("mongodb://localhost:27017/todo-app")
  .then(() => {
    console.log("Mongo DB connected " + port);
  })
  .catch((e) => {
    console.log("Error:" + err);
  });

// app.get("/", (req, res) => {
//   res.send("Server is running");
// });

const todoSchema = new mongoose.Schema({
  title: { required: true, type: String },
  descript: String,
});

const todoModel = mongoose.model("Todo", todoSchema);

//post api
app.post("/todo", async (req, res) => {
  const { title, descript } = req.body;
  try {
    const newTodo = new todoModel({ title, descript });
    await newTodo.save();
    console.log("new Todo Added", newTodo);
    res.status(201).json(newTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

app.get("/todo", async (req, res) => {
  try {
    const todos = await todoModel.find();
    res.json(todos);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
});

app.put("/todo/:id", async (req, res) => {
  try {
    const { title, descript } = req.body;
    const id = req.params.id;
    const updatedTodo = await todoModel.findByIdAndUpdate(
      id,
      {
        title,
        descript,
      },
      {
        new: true,
      }
    );
    if (!updatedTodo) {
      return res.status(404).json({
        message: "Todo Not Found",
      });
    } else {
      return res.json(updatedTodo);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
});

app.delete("/todo/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleteTode = await todoModel.findByIdAndDelete(id);
    if (!deleteTode) {
      return res.status(404).json({
        message: "Todo Not Found",
      });
    } else {
      res.status(204).end();
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
});

const port = 8000;

app.listen(port, () => {
  console.log("Server Listening");
});
