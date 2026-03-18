const { TypePromotion, Promotion } = require("../../db/sequelize");
//const auth = require('../../auth/auth')
const { ValidationError, Op } = require("sequelize");

module.exports = (app) => {
  app.delete("/promofans/suppression_type_promotion/:id_tp_cpt", (req, res) => {
    TypePromotion.findByPk(req.params.id_tp_cpt)
      .then((tp_cpt) => {
        if (tp_cpt === null) {
          const message =
            "Ce type de promotion n'existe pas.Réessayez avec un autre identifiant.";
          return res.status(404).json({ message });
        }

        Promotion.findAll({
          where: {
            id_tp_promo: {
              [Op.eq] : req.params.id_tp_cpt
            }
          }
        }).then((promo) => {

          if ( promo.length ==  0 ) {
            TypePromotion.destroy({
              where: { id_tp_promo: req.params.id_tp_cpt }
            });
            const message = `Le type de promotion a bien été supprimé.`;
            res.status(200).json({ message, data: tp_cpt });
          }
          
          if ( promo.length !=  0 ){
            const message = `Vous ne pouvez pas supprimé ce type compte.`;
            res.status(400).json({ message, data: tp_cpt });
          }
        });
        
      })
      .catch((error) => {
        const message =
          "Une erreur est subvenu lors de la suppression.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  });
};
