const categoryRoutes = require("./category/categoryRoutes");
const authRoutes = require("./user/userRoutes.js");

const authMiddleware = require("../middleware/authMiddleware.js");

const express = require("express");
const indexRoutes = express.Router();

indexRoutes.use("/", authMiddleware, categoryRoutes);

indexRoutes.use("/auth", authRoutes);

module.exports = indexRoutes;