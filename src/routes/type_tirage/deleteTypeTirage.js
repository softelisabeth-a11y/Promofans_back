const { TypeTirage, Promotion,JeuMois } = require("../../db/sequelize");
//const auth = require('../../auth/auth')
const { ValidationError, Op } = require("sequelize");


module.exports = (app) => {
app.delete("/promofans/suppression_type_tirage/:id_tp_cpt", async (req, res) => {
    try {
      const tp_cpt = await TypeTirage.findByPk(req.params.id_tp_cpt);
  
      if (!tp_cpt) {
        const message =
          "Ce type de tirage n'existe pas. Réessayez avec un autre identifiant.";
        return res.status(404).json({ message });
      }
  
      const promos = await Promotion.findAll({
        where: {
          id_tp_tirage: {
            [Op.eq]: req.params.id_tp_cpt,
          },
        },
      });
  
      const jeux = await JeuMois.findAll({
        where: {
          id_tp_tirage: {
            [Op.eq]: req.params.id_tp_cpt,
          },
        },
      });
  
      if (promos.length === 0 || jeux.length === 0) {
        await TypeTirage.destroy({
          where: { id_tp_tirage: req.params.id_tp_cpt },
        });
  
        const message = `Le type de tirage a bien été supprimé.`;
        return res.status(200).json({ message, data: tp_cpt });
      }
  
      const message = `Vous ne pouvez pas supprimer ce type de tirage car il est lié à des promotions ou des jeux.`;
      return res.status(400).json({ message, data: tp_cpt });
    } catch (error) {
      const message =
        "Une erreur est survenue lors de la suppression. Réessayez dans quelques instants.";
      return res.status(500).json({ message, data: error });
    }
  });
}