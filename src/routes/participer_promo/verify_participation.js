const { ParticiperPromo } = require('../../db/sequelize');

module.exports = (app) => {
  app.get("/promofans/verify_participant/:id_user/:id_promo", (req, res) => {
    const id_user = req.params.id_user;
    const id_promo = req.params.id_promo;

    ParticiperPromo.findOne({
      where: {
        id_user: id_user,
        id_promo: id_promo,
      },
    })
      .then(participant => {
        // const existe = participant !== null; // Vérifie si une ligne a été trouvée
       
        if(participant !=""){
            res.json({ participant});
        }else{
            res.json({ message : false });
        }
      })
      .catch(error => {
        res.status(500).json({ message: "Une erreur s'est produite lors de la vérification du participant.", data: error });
      });
  });
};
