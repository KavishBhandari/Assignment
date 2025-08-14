const catchAsync = require("../../utils/catchAsync");
const userController = require("./userController");

const UserRoutes = require("express").Router();

UserRoutes.post("/signIn", catchAsync(userController.signIn));

module.exports = UserRoutes;