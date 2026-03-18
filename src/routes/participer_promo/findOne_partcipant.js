const { ParticiperPromo, User, Promotion } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/liste_participants/:id_promo", (req, res) => {
        const id = req.params.id_promo
        ParticiperPromo.findAll({
        include:[
            {
                where: { id_promo: id },
                model : Promotion
            },
            {
        
                model : User
            }
        ],
       
        })
            .then(promo => {
                const message = "La liste des participants du compte a bien été récupérée";
                res.json({ message, data: promo });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des Promotion du compte.", data: error });
            });
    });
};