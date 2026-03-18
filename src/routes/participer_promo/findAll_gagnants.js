const { User } = require('../../db/sequelize');

module.exports = (app) => {
    app.get("/promofans/gagnants_promo", (req, res) => {

        User.findAll({
            where: {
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
