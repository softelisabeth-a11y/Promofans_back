const { JeuMois } = require("../../db/sequelize");
const { ValidationError, UniqueConstraintError } = require("sequelize");
//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.put("/promofans/bloquer_jeu/:id_jeu", (req, res) => {
    const id = req.params.id_jeu;

    const jeu_bloquer = {
      statut: req.body.statut,
    };

    try {
      JeuMois.update(jeu_bloquer, {
        where: { id_jeu: id },
      });

      const message = {
        debloquer: "Le jeu à été débloqué",
        bloquer: "Le jeu à été bloqué",
      };

      res.json({
        message: req.body.statut ? message.debloquer : message.bloquer,
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      if (error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      const message =
        "Une erreur est subvenu lors du proccessus de blocage ou du deblocage deu jeu.";
      res.status(500).json({ message, data: error });
    }
  });
};
