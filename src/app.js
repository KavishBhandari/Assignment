require("dotenv").config();
const routes = require("./api/indexRoutes.js");
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", routes);

app.use(function (req, res, next) {
  res.status(404).json({
    success: false,
    message: 'Route not found !!',
  });
});

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`server is listening on the port is ${PORT}`);
});//https://kavish-5086.postman.co/workspace/Kavish-Workspace~78310464-0eba-4f82-856a-01be831b75a3/collection/29266710-1fc55805-443c-46ed-8063-8be056cfc439?action=share&source=copy-link&creator=29266710