const { Promotion } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const multer = require('multer');
const path = require('path');

// Définition des extensions autorisées
const allowedExtensions = ['.jpg', '.jpeg', '.png'];

// Définition des options de stockage pour multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './file'); // Dossier de destination des images
  },
  filename: function (req, file, cb) {
    // Génération d'un nom de fichier unique avec l'extension d'origine
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const extension = path.extname(file.originalname);
    cb(null, uniqueSuffix + extension);
  },
});

// Middleware multer pour la gestion de l'importation d'image
const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const extension = path.extname(file.originalname);
    if (!allowedExtensions.includes(extension.toLowerCase())) {
      return cb(new Error('Extension de fichier non autorisée'));
    }
    cb(null, true);
  },
});

module.exports = (app) => {
  app.put('/promofans/update_promo/:id_promo', upload.single('image'), (req, res) => {

    const id = req.params.id_promo;
    let objet;

    if (req.file) {
      objet = { ...JSON.parse(req.body.insert), img: req.file.filename };
    } else {
      objet = JSON.parse(req.body.insert);
    }

    
    // console.log("mon objet", objet)

    Promotion.findByPk(id)
      .then((promo) => {
        if (!promo) {
          const message = 'Cette promotion de tirage n\'existe pas. Réessayez avec un autre identifiant.';
          return res.status(404).json({ message });
        }

        return Promotion.update(objet, {
          where: { id_promo: id },
          returning: true, // Cette option permet de retourner les lignes mises à jour
        });
      })
      .then(([rowsUpdated, [updatedPromo]]) => {
        if (rowsUpdated > 0) {
          const message = 'Cette promotion de tirage a bien été modifiée.';
          return res.status(200).json({ message, data: updatedPromo });
        } else {
          const message = 'Aucune promotion n\'a été modifiée.';
          return res.status(200).json({ message });
        }
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        return res.status(500).json({ message: 'Une erreur s\'est produite lors de la mise à jour de la promotion.', data: error });
      });
  });
};
