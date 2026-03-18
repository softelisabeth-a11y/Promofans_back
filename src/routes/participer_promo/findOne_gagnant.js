const { User } = require('../../db/sequelize');

// Renvoie les infos user si le user est gagnant d'une promo

module.exports = (app) => {
    app.get("/promofans/gagnant_promo/:id_user", (req, res) => {
        const id = parseInt(req.params.id_user);

        User.findOne({
            where: {
                id_user: id,
                is_gagant_promo: true,
            }
        })
        .then(promo => {
            const message = "La liste des gagnants de promo a bien été récupérée";
            res.json({ message, data: promo });
        })
        .catch(error => {
            res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des gagants.", data: error });
        });
    });
};
