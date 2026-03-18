const { TypePromotion } = require("../../db/sequelize");
const { ValidationError, UniqueConstraintError } = require("sequelize");

//const auth = require('../../auth/auth')


module.exports = (app) => {
  app.post("/promofans/type_promo", (req, res) => {
    const monTypePromotion = {
      lib_tp_promo: req.body.lib_tp_promo,
    };

    TypePromotion.findOrCreate({
      where: { lib_tp_promo: monTypePromotion.lib_tp_promo },
      defaults: {
        monTypePromotion
      },
    })
      .then(async (type) => {
        if (type[0]._options.isNewRecord === false) {
          const message = `Le type de promotion ${type[0].dataValues.lib_tp_promo} existe déja`;
          return res.status(400).json({ message, data: type[0].dataValues });
        }
        const message = `Le type de promotion ${type[0].dataValues.lib_tp_promo} est ajouté avec succès`;
        return res.status(200).json({ message, data: type[0].dataValues });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "Ce type de promotion n'a pas pu etre ajouté.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
