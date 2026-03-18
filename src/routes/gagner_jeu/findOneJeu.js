const { GagnerJeu, User, JeuMois } = require('../../db/sequelize');

module.exports = (app) => {
    app.get("/promofans/gagnants_jeu/:id_jeu", (req, res) => {
        const id = req.params.id_jeu;

        GagnerJeu.findAll({
             where: { id_jeu: id }
        })
        .then(promo => {
            const message = "La liste des participants du compte a bien été récupérée";
            res.json({ message, data: promo });
        })
        .catch(error => {
            res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des participants du compte.", data: error });
        });
    });
};
