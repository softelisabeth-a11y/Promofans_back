const { GagnerJeu } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');

module.exports = (app) => {
  app.post('/promofans/update_averti', async (req, res) => {
    try {
      const tab = JSON.parse(req.body.data);

    

      // Utilisation de Promise.all pour attendre toutes les mises à jour
      const updatePromises = tab.map((item) => {
        obj = {
            averti : true
        }
        return GagnerJeu.update(obj, {
          where: { id_gagner_jeu: item.id_ggt },
        });
      });

      await Promise.all(updatePromises);

      const message = 'Modification réussie.';
      res.status(200).json({ message, data: {} }); // Que devez-vous renvoyer ici?

    } catch (error) {
      if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      const message = 'Erreur lors de la modification.';
      res.status(500).json({ message, data: error });
    }
  });
};
