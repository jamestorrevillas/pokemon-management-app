require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
});

const SQL = `
-- Drop tables if they exist (in correct order due to foreign keys)
DROP TABLE IF EXISTS pokemon CASCADE;
DROP TABLE IF EXISTS trainers CASCADE;
DROP TABLE IF EXISTS types CASCADE;

-- Create types table
CREATE TABLE types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create trainers table
CREATE TABLE trainers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    badge_count INTEGER DEFAULT 0 CHECK (badge_count >= 0 AND badge_count <= 8),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create pokemon table
CREATE TABLE pokemon (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    pokedex_number INTEGER NOT NULL,
    type_id INTEGER NOT NULL REFERENCES types(id) ON DELETE RESTRICT,
    trainer_id INTEGER REFERENCES trainers(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Insert types
INSERT INTO types (name) VALUES 
    ('Fire'),
    ('Water'),
    ('Grass'),
    ('Electric'),
    ('Psychic'),
    ('Flying'),
    ('Normal'),
    ('Fighting'),
    ('Poison'),
    ('Ground'),
    ('Rock'),
    ('Bug'),
    ('Ghost'),
    ('Ice'),
    ('Dragon'),
    ('Dark'),
    ('Steel'),
    ('Fairy');

-- Insert trainers
INSERT INTO trainers (name, badge_count) VALUES 
    ('Ash Ketchum', 8),
    ('Misty', 0),
    ('Brock', 0),
    ('Gary Oak', 8),
    ('Red', 8),
    ('Blue', 8),
    ('Dawn', 5),
    ('Serena', 3);

-- Insert pokemon
INSERT INTO pokemon (name, pokedex_number, type_id, trainer_id) VALUES 
    ('Pikachu', 25, 4, 1),           -- Electric, Ash
    ('Charizard', 6, 1, 1),          -- Fire, Ash
    ('Bulbasaur', 1, 3, 1),          -- Grass, Ash
    ('Squirtle', 7, 2, 1),           -- Water, Ash
    ('Starmie', 121, 2, 2),          -- Water, Misty
    ('Psyduck', 54, 2, 2),           -- Water, Misty
    ('Goldeen', 118, 2, 2),          -- Water, Misty
    ('Onix', 95, 11, 3),             -- Rock, Brock
    ('Geodude', 74, 11, 3),          -- Rock, Brock
    ('Blastoise', 9, 2, 4),          -- Water, Gary
    ('Arcanine', 59, 1, 4),          -- Fire, Gary
    ('Alakazam', 65, 5, 4),          -- Psychic, Gary
    ('Venusaur', 3, 3, 5),           -- Grass, Red
    ('Snorlax', 143, 7, 5),          -- Normal, Red
    ('Lapras', 131, 2, 5),           -- Water, Red
    ('Pidgeot', 18, 6, 6),           -- Flying, Blue
    ('Exeggutor', 103, 3, 6),        -- Grass, Blue
    ('Piplup', 393, 2, 7),           -- Water, Dawn
    ('Buneary', 427, 7, 7),          -- Normal, Dawn
    ('Braixen', 654, 1, 8),          -- Fire, Serena
    ('Pancham', 674, 8, 8),          -- Fighting, Serena
    ('Mewtwo', 150, 5, NULL),        -- Psychic, Wild
    ('Mew', 151, 5, NULL),           -- Psychic, Wild
    ('Articuno', 144, 14, NULL),     -- Ice, Wild
    ('Zapdos', 145, 4, NULL),        -- Electric, Wild
    ('Moltres', 146, 1, NULL),       -- Fire, Wild
    ('Dragonite', 149, 15, NULL),    -- Dragon, Wild
    ('Gengar', 94, 13, NULL),        -- Ghost, Wild
    ('Machamp', 68, 8, NULL),        -- Fighting, Wild
    ('Gyarados', 130, 2, NULL);      -- Water, Wild
`;

async function main() {
    console.log("Seeding database...");
    try {
        await pool.query(SQL);
        console.log("Database seeded successfully!");
    } catch (error) {
        console.error("Error seeding database:", error);
    } finally {
        await pool.end();
    }
}

main();
