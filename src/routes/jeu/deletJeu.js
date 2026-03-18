const { JeuMois} = require("../../db/sequelize");
//const auth = require('../../auth/auth')
const { ValidationError, Op } = require("sequelize");

module.exports = (app) => {
  app.delete("/promofans/suppression_jeu/:id_jeu", (req, res) => {
    JeuMois.findByPk(req.params.id_jeu)
      .then((jeu) => {
        if (jeu === null) {
          const message =
            "Ce jeu n'existe pas.Réessayez avec un autre identifiant.";
          return res.status(404).json({ message });
        }

        JeuMois.destroy({
          where: { id_jeu: req.params.id_jeu }
        });
        const message = `Le jeu a bien été supprimé.`;
        res.json({ message, data: jeu });
        
      })
      .catch((error) => {
        const message =
          "Une erreur est subvenu lors de la suppression.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  });
};
