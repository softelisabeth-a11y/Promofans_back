const { User } = require('../../db/sequelize');

module.exports = (app) => {
  app.post('/promofans/updatePwds', async (req, res) => {
    try {
      const { email, pwd } = req.body;

      const existingUser = await User.findOne({ where: { email } });

      if (!existingUser) {
        const message = 'Cet utilisateur n\'existe pas. Réessayez avec un autre identifiant.';
        return res.status(404).json({ message });
      }

      const updatedUser = await User.update({ pwd }, { where: { id_user: existingUser.id_user } });

      if (updatedUser[0] === 1) {
        const message = 'Le mot de passe de l\'utilisateur a bien été modifié.';
        return res.status(200).json({ message, data: updatedUser });
      } else {
        const message = 'Impossible de mettre à jour le mot de passe de l\'utilisateur.';
        return res.status(500).json({ message });
      }
    } catch (error) {
      if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ message: error.message, data: req.body });
      }

      const message = 'Une erreur interne est survenue.';
      return res.status(500).json({ message, data: req.body });
    }
  });
};
