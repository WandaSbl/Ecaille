const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Route de test
app.get("/api/hello", (req, res) => {
    res.json({ message: "Bienvenue sur l'API Écaille" });
});

// Lancement du serveur
app.listen(3000, () => {
    console.log("API Écaille en ligne sur http://localhost:3000");
});