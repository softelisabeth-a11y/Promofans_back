const { JeuMois } = require("../../db/sequelize");
const { ValidationError, UniqueConstraintError } = require("sequelize");
//const auth = require('../../auth/auth')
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
  app.put("/promofans/modification_jeu/:id_jeu", upload.single('image'), (req, res) => {
      
    const id = req.params.id_jeu;
    
    
        if (erreurExt) return res.status(400).json({ message: "Extension de fichier non autorisée" })

        // const url = req.file ? req.file.filename : ""
        // console.log("req.file", req.file)
        
        //  // récupération objet
        // const objet = JSON.parse(req.body.insert)
        
    if (req.file) {
      objet = { ...JSON.parse(req.body.insert), img: req.file.filename };
    } else {
      objet = JSON.parse(req.body.insert);
    }

   
    // const infoModification = {
    //   titre: req.body.titre,
    //   desc_jeu: req.body.desc_jeu,
    //   gain: req.body.gain,
    //   nbre_gagnant: req.body.nbre_gagnant,
    // };

    try {
        JeuMois.update(objet, {
        where: { id_jeu: id }
      })

      const message = "Le jeu a été modifier";

      res.json({ message });
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      if (error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      const message =
        "Une erreur est subvenu lors de la modification du jeu.";
      res.status(500).json({ message, data: error });
    }
  });
};
