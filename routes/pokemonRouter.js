const express = require("express");
const router = express.Router();
const pokemonController = require("../controllers/pokemonController");

router.get("/", pokemonController.getAllPokemon);
router.get("/new", pokemonController.getCreateForm);
router.post("/", pokemonController.createPokemon);
router.get("/:id", pokemonController.getPokemon);
router.get("/:id/edit", pokemonController.getEditForm);
router.post("/:id", pokemonController.updatePokemon);
router.get("/:id/delete", pokemonController.getDeleteForm);
router.post("/:id/delete", pokemonController.deletePokemon);

module.exports = router;
