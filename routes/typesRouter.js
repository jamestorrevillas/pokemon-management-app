const express = require("express");
const router = express.Router();
const typesController = require("../controllers/typesController");

router.get("/", typesController.getAllTypes);
router.get("/new", typesController.getCreateForm);
router.post("/", typesController.createType);
router.get("/:id", typesController.getType);
router.get("/:id/edit", typesController.getEditForm);
router.post("/:id", typesController.updateType);
router.get("/:id/delete", typesController.getDeleteForm);
router.post("/:id/delete", typesController.deleteType);

module.exports = router;
