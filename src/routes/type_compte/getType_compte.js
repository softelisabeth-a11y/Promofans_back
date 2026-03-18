const { TypeCompte } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des catégories
    app.get("/promofans/typeCompte", (req, res) => {
        TypeCompte.findAll()
            .then(type_c => {
                const message = "La liste des type_c a bien été récupérée";
                res.json({ message, data: type_c });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des type_c.", data: error });
            });
    });
};