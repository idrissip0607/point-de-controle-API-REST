const mongoose = require('mongoose');

// Définition du schéma de l'utilisateur
// Nous définissons ici la structure de notre document utilisateur
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // Le nom est obligatoire
  },
  email: {
    type: String,
    required: true, // L'email est obligatoire
    unique: true    // L'email doit être unique dans la base de données
  },
  age: {
    type: Number,
    default: 18 // Valeur par défaut si non spécifiée
  }
});

// Export du modèle User pour l'utiliser dans d'autres fichiers (comme server.js)
module.exports = mongoose.model('User', UserSchema);
