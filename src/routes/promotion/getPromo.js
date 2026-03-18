const { Promotion, User} = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/liste_promtions", (req, res) => {
        Promotion.findAll({
            include:[
                {
                    model : User
                }
                
            ],
             order: [
        ['id_promo', 'DESC'] // 'DESC' pour un tri décroissant
      ]
        })
            .then(promo => {
          
                const message = "La liste des promotion a bien été récupérée";
                res.json({ message, data: promo });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des Promotion.", data: error });
            });
    });
};