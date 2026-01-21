const express = require("express");
const route = express.Router();
const controller = require("../controller/controller")

route.get("/manu", controller.manuData);
route.get("/sports/:id", controller.sports);
route.get("/details/:id", controller.details);

module.exports = route