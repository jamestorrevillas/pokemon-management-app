require("dotenv").config();
const express = require("express");
const path = require("path");

// Import routers
const indexRouter = require("./routes/indexRouter");
const pokemonRouter = require("./routes/pokemonRouter");
const typesRouter = require("./routes/typesRouter");
const trainersRouter = require("./routes/trainersRouter");

const app = express();

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", indexRouter);
app.use("/pokemon", pokemonRouter);
app.use("/types", typesRouter);
app.use("/trainers", trainersRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).render("error", {
        title: "Page Not Found",
        message: "The page you're looking for doesn't exist."
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render("error", {
        title: "Server Error",
        message: "Something went wrong on our end."
    });
});

const PORT = process.env.APP_PORT || 3000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Express app listening on port ${PORT}`);
});