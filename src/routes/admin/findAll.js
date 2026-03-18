const { Admin } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/admins", (req, res) => {
        Admin.findAll()
            .then(admin => {
                const message = "La liste des admin a bien été récupérée";
                res.json({ message, data: admin });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des admin.", data: error });
            });
    });
};