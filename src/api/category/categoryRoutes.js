const catchAsync = require("../../utils/catchAsync.js");
const categoryController = require("./categoryController.js");

const express = require("express");
const categoryRoutes = express.Router();

categoryRoutes.post("/category", catchAsync(categoryController.getCategory));
categoryRoutes.put("/category/:id", catchAsync(categoryController.deleteCategory));
categoryRoutes.get("/categories", catchAsync(categoryController.updateCategory));
categoryRoutes.delete("/category", catchAsync(categoryController.addCategory));

categoryRoutes.post("/category/:categoryId/service", catchAsync(categoryController.getAllServices));
categoryRoutes.get("/category/:categoryId/services", catchAsync(categoryController.removeCategoryService));
categoryRoutes.delete("/category/:categoryId/service/:serviceId", catchAsync(categoryController.updateCategoryService));
categoryRoutes.put("/category/:categoryId/service/:serviceId", catchAsync(categoryController.updateCategoryPriceService));

module.exports = categoryRoutes