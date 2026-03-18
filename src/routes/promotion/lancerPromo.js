const { Promotion } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');


module.exports = (app) => {
  app.put('/promofans/lancer_promo/:id_promo', (req, res) => {

    const id = req.params.id_promo;
    let objet;

   
      objet = {
          date_deb : req.body.date_deb,
            date_fin : req.body.date_fin,
              etat_promo : req.body.etat_promo,
          };



    Promotion.findByPk(id)
      .then((promo) => {
        if (!promo) {
          const message = 'Cette promotion de tirage n\'existe pas. Réessayez avec un autre identifiant.'+id;
          return res.status(404).json({ message });
        }

        return Promotion.update(objet, {
          where: { id_promo: id },
          returning: true, // Cette option permet de retourner les lignes mises à jour
        });
      })
      .then((pr) => {
     
          const message = 'Cette promotion de tirage a bien été modifiée.';
                   return res.status(200).json({ message });
        
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        return res.status(500).json({ message: 'Une erreur s\'est produite lors de la mise à jour de la promotion.'+ error, data: objet });
      });
  });
};
