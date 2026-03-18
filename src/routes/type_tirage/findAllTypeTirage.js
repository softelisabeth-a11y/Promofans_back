const { ValidationError, UniqueConstraintError } = require("sequelize");
const { TypeTirage } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get("/promofans/recuperation_type_tirage", (req, res) => {
    TypeTirage.findAll({
      order: [["lib_tp_tirage", "ASC"]]
    })
      .then((type) => {
        const message = "La liste des types de tirage a bien été récupéré.";
        res.status(200).json({ message, data: type });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Une erreur est subvenu lors de la recupération des types de tirage.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
