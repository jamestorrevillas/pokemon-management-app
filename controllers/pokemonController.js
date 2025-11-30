const db = require("../db/queries");

// Home / Dashboard
async function getIndex(req, res) {
    const stats = await db.getDashboardStats();
    const recentPokemon = await db.getAllPokemon();
    res.render("index", { 
        title: "Pokemon Management",
        stats,
        recentPokemon: recentPokemon.slice(0, 6)
    });
}

// List all pokemon
async function getAllPokemon(req, res) {
    const { search, type } = req.query;
    let pokemon;
    
    if (search) {
        pokemon = await db.searchPokemon(search);
    } else if (type) {
        pokemon = await db.getPokemonByType(type);
    } else {
        pokemon = await db.getAllPokemon();
    }
    
    const types = await db.getAllTypes();
    res.render("pokemon/index", { 
        title: "All Pokemon",
        pokemon,
        types,
        search: search || "",
        selectedType: type || ""
    });
}

// Show single pokemon
async function getPokemon(req, res) {
    const pokemon = await db.getPokemonById(req.params.id);
    if (!pokemon) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Pokemon not found" 
        });
    }
    res.render("pokemon/show", { 
        title: pokemon.name,
        pokemon 
    });
}

// Show create form
async function getCreateForm(req, res) {
    const types = await db.getAllTypes();
    const trainers = await db.getAllTrainers();
    res.render("pokemon/create", { 
        title: "Add New Pokemon",
        types,
        trainers,
        errors: []
    });
}

// Handle create
async function createPokemon(req, res) {
    const { name, pokedex_number, type_id, trainer_id } = req.body;
    
    // Basic validation
    const errors = [];
    if (!name || name.trim().length < 1) {
        errors.push({ msg: "Name is required" });
    }
    if (!pokedex_number || isNaN(pokedex_number) || pokedex_number < 1) {
        errors.push({ msg: "Valid Pokedex number is required" });
    }
    if (!type_id) {
        errors.push({ msg: "Type is required" });
    }
    
    if (errors.length > 0) {
        const types = await db.getAllTypes();
        const trainers = await db.getAllTrainers();
        return res.render("pokemon/create", {
            title: "Add New Pokemon",
            types,
            trainers,
            errors,
            formData: req.body
        });
    }
    
    await db.createPokemon(name.trim(), parseInt(pokedex_number), parseInt(type_id), trainer_id ? parseInt(trainer_id) : null);
    res.redirect("/pokemon");
}

// Show edit form
async function getEditForm(req, res) {
    const pokemon = await db.getPokemonById(req.params.id);
    if (!pokemon) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Pokemon not found" 
        });
    }
    const types = await db.getAllTypes();
    const trainers = await db.getAllTrainers();
    res.render("pokemon/edit", { 
        title: `Edit ${pokemon.name}`,
        pokemon,
        types,
        trainers,
        errors: []
    });
}

// Handle update
async function updatePokemon(req, res) {
    const { name, pokedex_number, type_id, trainer_id } = req.body;
    const { id } = req.params;
    
    // Basic validation
    const errors = [];
    if (!name || name.trim().length < 1) {
        errors.push({ msg: "Name is required" });
    }
    if (!pokedex_number || isNaN(pokedex_number) || pokedex_number < 1) {
        errors.push({ msg: "Valid Pokedex number is required" });
    }
    if (!type_id) {
        errors.push({ msg: "Type is required" });
    }
    
    if (errors.length > 0) {
        const pokemon = await db.getPokemonById(id);
        const types = await db.getAllTypes();
        const trainers = await db.getAllTrainers();
        return res.render("pokemon/edit", {
            title: `Edit ${pokemon.name}`,
            pokemon: { ...pokemon, ...req.body },
            types,
            trainers,
            errors
        });
    }
    
    await db.updatePokemon(id, name.trim(), parseInt(pokedex_number), parseInt(type_id), trainer_id ? parseInt(trainer_id) : null);
    res.redirect(`/pokemon/${id}`);
}

// Show delete confirmation
async function getDeleteForm(req, res) {
    const pokemon = await db.getPokemonById(req.params.id);
    if (!pokemon) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Pokemon not found" 
        });
    }
    res.render("pokemon/delete", { 
        title: `Delete ${pokemon.name}`,
        pokemon,
        error: null
    });
}

// Handle delete
async function deletePokemon(req, res) {
    const { admin_password } = req.body;
    const pokemon = await db.getPokemonById(req.params.id);
    
    if (admin_password !== process.env.ADMIN_PASSWORD) {
        return res.render("pokemon/delete", {
            title: `Delete ${pokemon.name}`,
            pokemon,
            error: "Invalid admin password"
        });
    }
    
    await db.deletePokemon(req.params.id);
    res.redirect("/pokemon");
}

module.exports = {
    getIndex,
    getAllPokemon,
    getPokemon,
    getCreateForm,
    createPokemon,
    getEditForm,
    updatePokemon,
    getDeleteForm,
    deletePokemon,
};
