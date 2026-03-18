const { User } = require("../../db/sequelize");
const { ValidationError, UniqueConstraintError } = require("sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.put("/promofans/etatUser/:id_user", (req, res) => {
    const id = req.params.id_user;

    const etat = {
      etat_cpt: req.body.etat_cpt,
    };

    try {
      User.update(etat, {
        where: { id_user: id },
      });

      const message = {
        activation: "Le compte à été activé",
        desactivation: "Le compte à été desactivé",
      };

      res.json({
        message: req.body.etat_cpt ? message.activation : message.desactivation,
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      if (error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      const message =
        "Une erreur est subvenu lors de l'activation ou de la désactivation du compte.";
      res.status(500).json({ message, data: error });
    }
  });
};
