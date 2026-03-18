const { Promotion, User } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/liste_promtions/:id_user", (req, res) => {
        const id = req.params.id_user
        Promotion.findAll({
        include:[
            {
                where: { id_user: id },
                model : User
            }
        ],
             order: [
        ['id_promo', 'DESC'] // 'DESC' pour un tri décroissant
      ]
        })
            .then(promo => {
                const message = "La liste des promotion du compte a bien été récupérée";
                res.json({ message, data: promo });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des Promotion du compte.", data: error });
            });
    });
};