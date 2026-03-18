const { ValidationError, UniqueConstraintError } = require("sequelize");
const { JeuMois, GagnerJeu, User, TypeTirage } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get("/promofans/listeGagnantJeux", (req, res) => {
    JeuMois.findAll({
     include: [
        {
            model: GagnerJeu,
             include: [User],
        }
        
    ]
    })
      .then((jeux) => {
        const message = "La liste des jeux a bien été récupéré.";
        res.status(200).json({ message, data: jeux });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Une erreur est subvenu lors de la recupération des jeux.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
