const { User} = require('../../db/sequelize');

// Renvoie les infos user si le user a gagné un jeu

module.exports = (app) => {
    app.get("/promofans/gagnant_jeux/:id_user", (req, res) => {
        const id = parseInt(req.params.id_user);

        User.findOne({
            where: {
                id_user: id,
                is_gagant_jeu: true,
            }
        })
        .then(promo => {
            const message = "le user a bien été récupéré";
            res.json({ message, data: promo });
        })
        .catch(error => {
            res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des jeux.", data: error });
        });
    });
};
