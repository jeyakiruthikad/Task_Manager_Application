const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

router.post(
"/register",
async(req,res)=>
{
    try
    {
        const {
            name,
            email,
            password
        } = req.body;

        let user =
            await User.findOne({
                email
            });

        if(user)
        {
            return res.status(400)
            .json({
                message:
                "User already exists"
            });
        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        user =
            new User({
                name,
                email,
                password:
                hashedPassword
            });

        await user.save();

        res.json({
            message:
            "Registered Successfully"
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            message:
            err.message
        });
    }
});

router.post(
"/login",
async(req,res)=>
{
    try
    {
        const {
            email,
            password
        } = req.body;

        const user =
            await User.findOne({
                email
            });

        if(!user)
        {
            return res.status(400)
            .json({
                message:
                "User Not Found"
            });
        }

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if(!isMatch)
        {
            return res.status(400)
            .json({
                message:
                "Wrong Password"
            });
        }

        const token =
            jwt.sign(
            {
                user:
                {
                    id:user._id
                }
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            });

        res.json({
            token
        });
    }
    catch(err)
    {
        res.status(500)
        .json({
            message:
            err.message
        });
    }
});

module.exports = router;