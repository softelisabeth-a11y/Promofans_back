const { User, Promotion, ParticiperPromo } = require("../../db/sequelize");
const { Op } = require("sequelize");
// const auth = require('../auth/auth')

module.exports = (app) => {
  app.delete("/promofans/deletUser/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const user = await User.findByPk(req.params.id);

      if (!user) {
        const message =
          "L'utilisateur n'existe pas. Réessayez avec un autre identifiant.";
        return res.status(404).json({ message });
      }

      const promos = await Promotion.findAll({
        where: {
          id_user: {
            [Op.eq]: id,
          },
        },
      });

      const participer_promo = await ParticiperPromo.findAll({
        where: {
          id_user: {
            [Op.eq]: id,
          },
        },
      });

      if (promos.length === 0 || participer_promo === 0) {
        await User.destroy({
          where: { id_user: req.params.id },
        });

        const message = `L'utilisateur a bien été supprimé.`;
        return res.json({ message, data: user });
      }

      if (promos.length !== 0 || participer_promo !== 0) {
        await Promotion.destroy({
          where: { id_user: id },
        });
        await ParticiperPromo.destroy({
          where: { id_user: id },
        });

        await User.destroy({
          where: { id_user: id },
        });

        const message = `L'utilisateur  a bien été supprimé.`;
        return res.json({ message, data: user });
      }
    } catch (error) {
      const message =
        "Une erreur est survenue lors de la suppression. Réessayez dans quelques instants.";
      return res.status(500).json({ message, data: error });
    }
  });
};
