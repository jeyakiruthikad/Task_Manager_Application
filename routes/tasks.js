const express = require("express");

const Task =
require("../models/Task");

const auth =
require("../middleware/auth");

const router =
express.Router();

router.get(
"/",
auth,
async(req,res)=>
{
    const tasks =
    await Task.find({
        userId:req.user.id
    });

    res.json(tasks);
});

router.post(
"/",
auth,
async(req,res)=>
{
    const {
        title,
        description,
        priority,
        status,
        dueDate
    } = req.body;

    const task =
    await Task.create({
        title,
        description,
        priority,
        status,
        dueDate,
        userId:req.user.id
    });

    res.json(task);
});

router.put(
"/:id",
auth,
async(req,res)=>
{
    const task =
    await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(task);
});

router.delete(
"/:id",
auth,
async(req,res)=>
{
    await Task.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message:
        "Task Deleted"
    });
});

module.exports = router;