const { ValidationError, UniqueConstraintError } = require("sequelize");
const { HistoriqueTransfert,User } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get("/promofans/recuperation_historique_transfert", (req, res) => {
    HistoriqueTransfert.findAll({
      include: [
        {
          model: User,
        },
      ],
    })
      .then((promo) => {
        const message = "La liste des historiques transferts a bien été récupéré.";
        res.json({ message, data: promo });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Une erreur est subvenu lors de la recupération des HistoriqueTransferts.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
