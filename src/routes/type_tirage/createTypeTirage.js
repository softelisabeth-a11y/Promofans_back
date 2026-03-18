const { TypeTirage } = require("../../db/sequelize");
const { ValidationError, UniqueConstraintError } = require("sequelize");

//const auth = require('../../auth/auth')

module.exports = (app) => {
  app.post("/promofans/type_tirage", (req, res) => {
    const monTypeTirage = {
      lib_tp_tirage: req.body.lib_tp_tirage
    };

    TypeTirage.findOrCreate({
      where: { lib_tp_tirage: monTypeTirage.lib_tp_tirage },
      defaults: {
        monTypeTirage
      },
    })
      .then(async (type) => {
        if (type[0]._options.isNewRecord === false) {
          const message = `Le type de tirage ${type[0].dataValues.lib_tp_tirage} existe déja`;
          return res.status(400).json({ message, data: type[0].dataValues });
        }
        const message = `Le type de tirage ${type[0].dataValues.lib_tp_tirage} est ajouté avec succès`;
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
          "Ce type de tirage n'a pas pu etre ajouté.Réessayez dans quelques instant";

        res.status(500).json({ message, data: error });
      });
  });
};
