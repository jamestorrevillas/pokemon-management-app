const db = require("../db/queries");

// List all types
async function getAllTypes(req, res) {
    const types = await db.getAllTypes();
    res.render("types/index", { 
        title: "Pokemon Types",
        types 
    });
}

// Show single type with its pokemon
async function getType(req, res) {
    const type = await db.getTypeById(req.params.id);
    if (!type) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Type not found" 
        });
    }
    const pokemon = await db.getPokemonByType(req.params.id);
    res.render("types/show", { 
        title: `${type.name} Type`,
        type,
        pokemon 
    });
}

// Show create form
async function getCreateForm(req, res) {
    res.render("types/create", { 
        title: "Add New Type",
        errors: []
    });
}

// Handle create
async function createType(req, res) {
    const { name } = req.body;
    
    const errors = [];
    if (!name || name.trim().length < 1) {
        errors.push({ msg: "Name is required" });
    }
    if (name && name.trim().length > 50) {
        errors.push({ msg: "Name must be 50 characters or less" });
    }
    
    if (errors.length > 0) {
        return res.render("types/create", {
            title: "Add New Type",
            errors,
            formData: req.body
        });
    }
    
    try {
        await db.createType(name.trim());
        res.redirect("/types");
    } catch (error) {
        if (error.code === '23505') { // Unique violation
            errors.push({ msg: "This type already exists" });
            return res.render("types/create", {
                title: "Add New Type",
                errors,
                formData: req.body
            });
        }
        throw error;
    }
}

// Show edit form
async function getEditForm(req, res) {
    const type = await db.getTypeById(req.params.id);
    if (!type) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Type not found" 
        });
    }
    res.render("types/edit", { 
        title: `Edit ${type.name}`,
        type,
        errors: []
    });
}

// Handle update
async function updateType(req, res) {
    const { name, admin_password } = req.body;
    const { id } = req.params;
    
    const errors = [];
    if (!name || name.trim().length < 1) {
        errors.push({ msg: "Name is required" });
    }
    if (admin_password !== process.env.ADMIN_PASSWORD) {
        errors.push({ msg: "Invalid admin password" });
    }
    
    if (errors.length > 0) {
        const type = await db.getTypeById(id);
        return res.render("types/edit", {
            title: `Edit ${type.name}`,
            type: { ...type, name },
            errors
        });
    }
    
    try {
        await db.updateType(id, name.trim());
        res.redirect(`/types/${id}`);
    } catch (error) {
        if (error.code === '23505') {
            const type = await db.getTypeById(id);
            errors.push({ msg: "This type already exists" });
            return res.render("types/edit", {
                title: `Edit ${type.name}`,
                type: { ...type, name },
                errors
            });
        }
        throw error;
    }
}

// Show delete confirmation
async function getDeleteForm(req, res) {
    const type = await db.getTypeById(req.params.id);
    if (!type) {
        return res.status(404).render("error", { 
            title: "Not Found",
            message: "Type not found" 
        });
    }
    const pokemonCount = await db.getPokemonCountByType(req.params.id);
    res.render("types/delete", { 
        title: `Delete ${type.name}`,
        type,
        pokemonCount,
        error: null
    });
}

// Handle delete
async function deleteType(req, res) {
    const { admin_password } = req.body;
    const type = await db.getTypeById(req.params.id);
    const pokemonCount = await db.getPokemonCountByType(req.params.id);
    
    if (admin_password !== process.env.ADMIN_PASSWORD) {
        return res.render("types/delete", {
            title: `Delete ${type.name}`,
            type,
            pokemonCount,
            error: "Invalid admin password"
        });
    }
    
    // Don't allow deleting types that have pokemon
    if (pokemonCount > 0) {
        return res.render("types/delete", {
            title: `Delete ${type.name}`,
            type,
            pokemonCount,
            error: "Cannot delete type with existing Pokemon. Remove or reassign Pokemon first."
        });
    }
    
    await db.deleteType(req.params.id);
    res.redirect("/types");
}

module.exports = {
    getAllTypes,
    getType,
    getCreateForm,
    createType,
    getEditForm,
    updateType,
    getDeleteForm,
    deleteType,
};
