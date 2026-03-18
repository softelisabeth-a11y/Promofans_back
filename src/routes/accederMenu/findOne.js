const { AccederMenu, Menu, Admin } = require('../../db/sequelize');

module.exports = (app) => {
    // Route pour récupérer la liste des accès en fonction de l'ID de l'administrateur
    app.get("/promofans/one_acces/:id_admin", (req, res) => {
        const idAdmin = req.params.id_admin;
        AccederMenu.findAll({
            where: { id_admin: idAdmin }, // Filtre par l'ID de l'administrateur
            include: [
                {
                    model: Admin,
                },
                {
                    model: Menu,
                },
            ],
        })
            .then(acces => {
                if (acces.length === 0) {
                    const message = true;
                    return res.status(404).json({ message });
                }
                const message = "La liste des accès de l'administrateur a bien été récupérée.";
                res.json({ message, data: acces });
            })
            .catch(error => {
                res.status(500).json({ message: "Une erreur s'est produite lors de la récupération des accès.", data: error });
            });
    });
};
