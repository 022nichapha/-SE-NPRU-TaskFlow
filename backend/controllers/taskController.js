const Task = require("../models/Task");
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
};
exports.createTask = async (req, res) => {
  const newTask = await Task.create({ ...req.body, user: req.user.id });
  res.status(201).json(newTask);
};
exports.deleteTask = async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ message: "Deleted" });
};
