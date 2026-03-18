const { GagnerJeu, User, JeuMois } = require('../../db/sequelize');

module.exports = (app) => {
    app.get("/promofans/gagnants_jeux", (req, res) => {

        GagnerJeu.findAll()
        .then(promo => {
            const message = "La liste des jeux a bien été récupérée";
            res.json({ message, data: promo });
        })
        .catch(error => {
            res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des jeux.", data: error });
        });
    });
};
