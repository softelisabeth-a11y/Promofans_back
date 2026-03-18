const { ValidationError, UniqueConstraintError } = require("sequelize");
const { User,TypeCompte } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get("/promofans/compte_professionnel", (req, res) => {
    User.findAll( 
      { where: { id_typC: 2 },include: TypeCompte, order: [["pseudo", "ASC"]] }
    )
      .then((personne) => {
        const message = "Les utilisateurs ayant de compte professionnel ont été récupéré";
        res.json({ message, data: personne });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Une erreur est subvenu lors de la recupération des comptes.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
