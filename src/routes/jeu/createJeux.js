const { JeuMois, Notification } = require("../../db/sequelize");
const { ValidationError, UniqueConstraintError } = require("sequelize");

const multer = require('multer')
const path = require('path');

// Définition des extensions autorisées
const allowedExtensions = ['.jpg', '.jpeg', '.png'];

// Définition des options de stockage pour multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './file'); // Dossier de destination des images
        // cb(null, '../okra_front-end/file'); // Dossier de destination des images
    },
    filename: function (req, file, cb) {
        // Génération d'un nom de fichier unique avec l'extension d'origine
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const extension = path.extname(file.originalname);
        cb(null, uniqueSuffix + extension);
    }
});

// Middleware multer pour la gestion de l'importation d'image
let erreurExt = false
const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const extension = path.extname(file.originalname);
        if (!allowedExtensions.includes(extension.toLowerCase())) {
            erreurExt = true
        }
        cb(null, true);
    }
});


module.exports = (app) => {
  app.post("/promofans/jeux", upload.single('image'), (req, res) => {
      

        if (erreurExt) return res.status(400).json({ message: "Extension de fichier non autorisée" })

        const url = req.file ? req.file.filename : "1696236210948-863518407.png"
        console.log("req.file", req.file)
        
         // récupération objet
        const objet = JSON.parse(req.body.insert)
      
    const infos_jeux = {
        img : url,
      titre: objet.titre,
      desc_jeu:objet.desc_jeu,
      gain: objet.gain,
      date_deb: "",
      date_fin: "",
      statut: objet.statut,
      etat_jeu: objet.etat_jeu,
      nbre_gagnant: objet.nbre_gagnant,
      id_tp_tirage: 1,
    };
    // console.log("mon body",infos_user )

    JeuMois.create(infos_jeux)
      .then((jeu) => {
        Notification.create({
          type: "jeu",
          is_active: true,
        })
        const message = `Le jeu a bien été crée.`;
        res.json({ message, data: jeu });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Le jeu n'a pas pu etre ajouté.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
