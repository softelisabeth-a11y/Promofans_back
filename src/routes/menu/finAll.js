const { Menu } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/modules", (req, res) => {
        Menu.findAll()
            .then(module => {
                const message = "La liste des modules a bien été récupérée";
                res.json({ message, data: module });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des pays.", data: error });
            });
    });
};