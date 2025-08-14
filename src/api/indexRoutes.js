const categoryRoutes = require("./category/categoryRoutes");
const authRoutes = require("./user/userRoutes.js");

const authMiddleware = require("../middleware/authMiddleware.js");

const express = require("express");
const indexRoutes = express.Router();

indexRoutes.use("/auth", authRoutes);

indexRoutes.use("/",  categoryRoutes);

module.exports = indexRoutes;