const { ValidationError, UniqueConstraintError } = require("sequelize");
const { Promotion, TypePromotion,User } = require("../../db/sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.get("/promofans/recuperation_promotion", (req, res) => {
    Promotion.findAll({
      include: [
        {
          model: TypePromotion,
        },
        {
          model: User,
        },
      ],
    })
      .then((promo) => {
        const message = "La liste des promotions a bien été récupéré.";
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
          "Une erreur est subvenu lors de la recupération des promotions.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
