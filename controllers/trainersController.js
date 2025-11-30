const db = require("../db/queries");

// List all trainers
async function getAllTrainers(req, res) {
    const trainers = await db.getAllTrainers();
    res.render("trainers/index", { 
        title: "Pokemon Trainers",
        trainers 
    });
}

// Show single trainer with their pokemon
async function getTrainer(req, res) {
    const trainer = await db.getTrainerById(req.params.id);
    if (!trainer) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Trainer not found" 
        });
    }
    const pokemon = await db.getPokemonByTrainer(req.params.id);
    res.render("trainers/show", { 
        title: trainer.name,
        trainer,
        pokemon 
    });
}

// Show create form
async function getCreateForm(req, res) {
    res.render("trainers/create", { 
        title: "Add New Trainer",
        errors: []
    });
}

// Handle create
async function createTrainer(req, res) {
    const { name, badge_count } = req.body;
    
    const errors = [];
    if (!name || name.trim().length < 1) {
        errors.push({ msg: "Name is required" });
    }
    if (badge_count === undefined || badge_count === '' || isNaN(badge_count) || badge_count < 0 || badge_count > 8) {
        errors.push({ msg: "Badge count must be between 0 and 8" });
    }
    
    if (errors.length > 0) {
        return res.render("trainers/create", {
            title: "Add New Trainer",
            errors,
            formData: req.body
        });
    }
    
    await db.createTrainer(name.trim(), parseInt(badge_count));
    res.redirect("/trainers");
}

// Show edit form
async function getEditForm(req, res) {
    const trainer = await db.getTrainerById(req.params.id);
    if (!trainer) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Trainer not found" 
        });
    }
    res.render("trainers/edit", { 
        title: `Edit ${trainer.name}`,
        trainer,
        errors: []
    });
}

// Handle update
async function updateTrainer(req, res) {
    const { name, badge_count, admin_password } = req.body;
    const { id } = req.params;
    
    const errors = [];
    if (!name || name.trim().length < 1) {
        errors.push({ msg: "Name is required" });
    }
    if (badge_count === undefined || badge_count === '' || isNaN(badge_count) || badge_count < 0 || badge_count > 8) {
        errors.push({ msg: "Badge count must be between 0 and 8" });
    }
    if (admin_password !== process.env.ADMIN_PASSWORD) {
        errors.push({ msg: "Invalid admin password" });
    }
    
    if (errors.length > 0) {
        const trainer = await db.getTrainerById(id);
        return res.render("trainers/edit", {
            title: `Edit ${trainer.name}`,
            trainer: { ...trainer, name, badge_count },
            errors
        });
    }
    
    await db.updateTrainer(id, name.trim(), parseInt(badge_count));
    res.redirect(`/trainers/${id}`);
}

// Show delete confirmation
async function getDeleteForm(req, res) {
    const trainer = await db.getTrainerById(req.params.id);
    if (!trainer) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Trainer not found" 
        });
    }
    const pokemonCount = await db.getPokemonCountByTrainer(req.params.id);
    res.render("trainers/delete", { 
        title: `Delete ${trainer.name}`,
        trainer,
        pokemonCount,
        error: null
    });
}

// Handle delete
async function deleteTrainer(req, res) {
    const { admin_password } = req.body;
    const trainer = await db.getTrainerById(req.params.id);
    const pokemonCount = await db.getPokemonCountByTrainer(req.params.id);
    
    if (admin_password !== process.env.ADMIN_PASSWORD) {
        return res.render("trainers/delete", {
            title: `Delete ${trainer.name}`,
            trainer,
            pokemonCount,
            error: "Invalid admin password"
        });
    }
    
    // Deleting a trainer will release their pokemon (set trainer_id to NULL)
    await db.deleteTrainer(req.params.id);
    res.redirect("/trainers");
}

module.exports = {
    getAllTrainers,
    getTrainer,
    getCreateForm,
    createTrainer,
    getEditForm,
    updateTrainer,
    getDeleteForm,
    deleteTrainer,
};
