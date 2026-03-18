const { Promotion } = require('../../db/sequelize');

module.exports = (app) => {
  app.get("/promofans/verify_lancement/:id_promo", (req, res) => {
      
    const id_promo = req.params.id_promo;

   Promotion.findByPk(id_promo)
      .then(promo => {
        const message = 'La promotion a bien été trouvé.'
        return res.json({ message, data: promo })
      })
      .catch(error => {
        res.status(500).json({ message: "Une erreur s'est produite lors de la vérification.", data: error });
      });
  });
};

