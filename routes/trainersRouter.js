const express = require("express");
const router = express.Router();
const trainersController = require("../controllers/trainersController");

router.get("/", trainersController.getAllTrainers);
router.get("/new", trainersController.getCreateForm);
router.post("/", trainersController.createTrainer);
router.get("/:id", trainersController.getTrainer);
router.get("/:id/edit", trainersController.getEditForm);
router.post("/:id", trainersController.updateTrainer);
router.get("/:id/delete", trainersController.getDeleteForm);
router.post("/:id/delete", trainersController.deleteTrainer);

module.exports = router;
