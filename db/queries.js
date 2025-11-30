const pool = require("./pool");

// ==================== TYPES ====================
async function getAllTypes() {
    const { rows } = await pool.query("SELECT * FROM types ORDER BY name");
    return rows;
}

async function getTypeById(id) {
    const { rows } = await pool.query("SELECT * FROM types WHERE id = $1", [id]);
    return rows[0];
}

async function createType(name) {
    const { rows } = await pool.query(
        "INSERT INTO types (name, created_at) VALUES ($1, NOW()) RETURNING *",
        [name]
    );
    return rows[0];
}

async function updateType(id, name) {
    const { rows } = await pool.query(
        "UPDATE types SET name = $1 WHERE id = $2 RETURNING *",
        [name, id]
    );
    return rows[0];
}

async function deleteType(id) {
    await pool.query("DELETE FROM types WHERE id = $1", [id]);
}

async function getPokemonCountByType(typeId) {
    const { rows } = await pool.query(
        "SELECT COUNT(*) as count FROM pokemon WHERE type_id = $1",
        [typeId]
    );
    return parseInt(rows[0].count);
}

// ==================== TRAINERS ====================
async function getAllTrainers() {
    const { rows } = await pool.query("SELECT * FROM trainers ORDER BY name");
    return rows;
}

async function getTrainerById(id) {
    const { rows } = await pool.query("SELECT * FROM trainers WHERE id = $1", [id]);
    return rows[0];
}

async function createTrainer(name, badgeCount) {
    const { rows } = await pool.query(
        "INSERT INTO trainers (name, badge_count, created_at) VALUES ($1, $2, NOW()) RETURNING *",
        [name, badgeCount]
    );
    return rows[0];
}

async function updateTrainer(id, name, badgeCount) {
    const { rows } = await pool.query(
        "UPDATE trainers SET name = $1, badge_count = $2 WHERE id = $3 RETURNING *",
        [name, badgeCount, id]
    );
    return rows[0];
}

async function deleteTrainer(id) {
    // Release all pokemon owned by this trainer before deleting
    await pool.query("UPDATE pokemon SET trainer_id = NULL WHERE trainer_id = $1", [id]);
    await pool.query("DELETE FROM trainers WHERE id = $1", [id]);
}

async function getPokemonCountByTrainer(trainerId) {
    const { rows } = await pool.query(
        "SELECT COUNT(*) as count FROM pokemon WHERE trainer_id = $1",
        [trainerId]
    );
    return parseInt(rows[0].count);
}

// ==================== POKEMON ====================
async function getAllPokemon() {
    const { rows } = await pool.query(`
        SELECT p.*, t.name as type_name, tr.name as trainer_name 
        FROM pokemon p
        LEFT JOIN types t ON p.type_id = t.id
        LEFT JOIN trainers tr ON p.trainer_id = tr.id
        ORDER BY p.pokedex_number
    `);
    return rows;
}

async function getPokemonById(id) {
    const { rows } = await pool.query(`
        SELECT p.*, t.name as type_name, tr.name as trainer_name 
        FROM pokemon p
        LEFT JOIN types t ON p.type_id = t.id
        LEFT JOIN trainers tr ON p.trainer_id = tr.id
        WHERE p.id = $1
    `, [id]);
    return rows[0];
}

async function getPokemonByType(typeId) {
    const { rows } = await pool.query(`
        SELECT p.*, t.name as type_name, tr.name as trainer_name 
        FROM pokemon p
        LEFT JOIN types t ON p.type_id = t.id
        LEFT JOIN trainers tr ON p.trainer_id = tr.id
        WHERE p.type_id = $1
        ORDER BY p.pokedex_number
    `, [typeId]);
    return rows;
}

async function getPokemonByTrainer(trainerId) {
    const { rows } = await pool.query(`
        SELECT p.*, t.name as type_name, tr.name as trainer_name 
        FROM pokemon p
        LEFT JOIN types t ON p.type_id = t.id
        LEFT JOIN trainers tr ON p.trainer_id = tr.id
        WHERE p.trainer_id = $1
        ORDER BY p.pokedex_number
    `, [trainerId]);
    return rows;
}

async function createPokemon(name, pokedexNumber, typeId, trainerId) {
    const { rows } = await pool.query(
        "INSERT INTO pokemon (name, pokedex_number, type_id, trainer_id, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *",
        [name, pokedexNumber, typeId, trainerId || null]
    );
    return rows[0];
}

async function updatePokemon(id, name, pokedexNumber, typeId, trainerId) {
    const { rows } = await pool.query(
        "UPDATE pokemon SET name = $1, pokedex_number = $2, type_id = $3, trainer_id = $4 WHERE id = $5 RETURNING *",
        [name, pokedexNumber, typeId, trainerId || null, id]
    );
    return rows[0];
}

async function deletePokemon(id) {
    await pool.query("DELETE FROM pokemon WHERE id = $1", [id]);
}

async function searchPokemon(searchTerm) {
    const { rows } = await pool.query(`
        SELECT p.*, t.name as type_name, tr.name as trainer_name 
        FROM pokemon p
        LEFT JOIN types t ON p.type_id = t.id
        LEFT JOIN trainers tr ON p.trainer_id = tr.id
        WHERE LOWER(p.name) LIKE LOWER($1)
        ORDER BY p.pokedex_number
    `, [`%${searchTerm}%`]);
    return rows;
}

// ==================== STATS ====================
async function getDashboardStats() {
    const pokemonCount = await pool.query("SELECT COUNT(*) as count FROM pokemon");
    const trainerCount = await pool.query("SELECT COUNT(*) as count FROM trainers");
    const typeCount = await pool.query("SELECT COUNT(*) as count FROM types");
    
    return {
        pokemonCount: parseInt(pokemonCount.rows[0].count),
        trainerCount: parseInt(trainerCount.rows[0].count),
        typeCount: parseInt(typeCount.rows[0].count),
    };
}

module.exports = {
    // Types
    getAllTypes,
    getTypeById,
    createType,
    updateType,
    deleteType,
    getPokemonCountByType,
    // Trainers
    getAllTrainers,
    getTrainerById,
    createTrainer,
    updateTrainer,
    deleteTrainer,
    getPokemonCountByTrainer,
    // Pokemon
    getAllPokemon,
    getPokemonById,
    getPokemonByType,
    getPokemonByTrainer,
    createPokemon,
    updatePokemon,
    deletePokemon,
    searchPokemon,
    // Stats
    getDashboardStats,
};
