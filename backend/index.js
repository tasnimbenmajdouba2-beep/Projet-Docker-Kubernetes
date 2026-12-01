
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((error) => console.log("MongoDB error:", error.message));

// Modèle Student
const Student = mongoose.model("Student", {
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    speciality: {
        type: String,
        required: true
    }
});

// Route d'accueil
app.get("/", (req, res) => {
    res.json({
        message: "Student Management API is running!"
    });
});

// Vérification du serveur
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        service: "Backend API"
    });
});

// Afficher tous les étudiants
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Ajouter un étudiant
app.post("/api/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
// Modifier un étudiant
app.put("/api/students/:id", async (req, res) => {
    try {
        const { name, email, speciality } = req.body;

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, email, speciality },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// Supprimer un étudiant
app.delete("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
