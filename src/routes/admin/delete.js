const { Admin, AccederMenu, Promotion, User } = require("../../db/sequelize");
const { Op } = require("sequelize");

module.exports = (app) => {
  app.delete("/promofans/delete_admin/:id_admin/:id_user", async (req, res) => {
    try {
      const id_user = req.params.id_user;
      const id_admin = req.params.id_admin;

      const admin = await Admin.findByPk(id_admin);

      if (!admin) {
        const message = "L'admin n'existe pas. Réessayez avec un autre identifiant.";
        return res.status(404).json({ message });
      }

      const promos = await Promotion.findAll({
        where: {
          id_user: id_user, // Utilisez simplement la valeur id_user sans Op.eq
        },
      });

      const accederMenu = await AccederMenu.findAll({
        where: {
          id_admin: id_admin, // Utilisez simplement la valeur id_admin sans Op.eq
        },
      });
      
      const user = await User.findByPk(id_user); // Utilisez findByPk pour rechercher un utilisateur par ID

      if (promos.length > 0) {
        await Promotion.destroy({
          where: { id_user },
        });
      }

      if (accederMenu.length > 0) {
        await AccederMenu.destroy({
          where: { id_admin },
        });
      }
      
      if (user) {
        await User.destroy({
          where: { id_user },
        });
      }

      await Admin.destroy({
        where: { id_admin },
      });

      const message = `L'administrateur a bien été supprimé.`;
      return res.json({ message });
    } catch (error) {
      const message =
        "Une erreur est survenue lors de la suppression. Réessayez dans quelques instants.";
      return res.status(500).json({ message, data: error });
    }
  });
};
