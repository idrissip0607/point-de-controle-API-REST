const express = require('express');
const mongoose = require('mongoose');
// Chargement des variables d'environnement depuis le fichier .env
require('dotenv').config({ path: './config/.env' });

// Importation du modèle User
const User = require('./models/User');

const app = express();

// Middleware pour parser le corps des requêtes en JSON
app.use(express.json());

// Connexion à la base de données MongoDB
// Assurez-vous que MongoDB est lancé localement ou utilisez une URI Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((err) => console.error('Erreur de connexion à MongoDB :', err));

// --- ROUTES API ---

// 1. GET : RETOURNER TOUS LES UTILISATEURS
// Cette route récupère tous les documents de la collection 'users'
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST : AJOUTER UN NOUVEL UTILISATEUR À LA BASE DE DONNÉES
// Cette route crée un nouvel utilisateur avec les données envoyées dans le corps de la requête (req.body)
app.post('/users', async (req, res) => {
  const newUser = new User(req.body);
  try {
    const savedUser = await newUser.save();
    res.status(201).json(savedUser); // 201 signifie "Created"
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. PUT : MODIFIER UN UTILISATEUR PAR ID
// Cette route met à jour un utilisateur existant identifié par son ID
app.put('/users/:id', async (req, res) => {
  try {
    // { new: true } permet de retourner le document modifié plutôt que l'original
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedUser) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. DELETE : SUPPRIMER UN UTILISATEUR PAR SON IDENTIFIANT
// Cette route supprime un utilisateur identifié par son ID
app.delete('/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});
