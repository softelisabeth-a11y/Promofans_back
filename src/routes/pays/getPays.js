const { Pays } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/pays", (req, res) => {
        Pays.findAll()
            .then(pays => {
                const message = "La liste des pays a bien été récupérée";
                res.json({ message, data: pays });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des pays.", data: error });
            });
    });
};