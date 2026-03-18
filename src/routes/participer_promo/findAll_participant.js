const { ParticiperPromo, User, Promotion } = require('../../db/sequelize');

module.exports = (app) => {
  app.get("/promofans/liste_participants", (req, res) => {
    ParticiperPromo.findAll({
      include: [
        {
          model: User,
          // Spécifiez ici d'autres options d'inclusion pour User si nécessaire
        },
        {
          model: Promotion,
          // Spécifiez ici d'autres options d'inclusion pour Promotion si nécessaire
        },
      ],
    })
      .then(participants => {
        const message = "La liste des participants du compte a bien été récupérée";
        res.json({ message, data: participants });
      })
      .catch(error => {
        res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des participants.", data: error });
      });
  });
};
