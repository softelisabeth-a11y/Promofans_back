const { AccederMenu } = require("../../db/sequelize");
const { ValidationError } = require("sequelize");
const { Op } = require("sequelize");

module.exports = (app) => {
  app.put("/promofans/create_acces/:id", async (req, res) => {
    try {
      const idAdmin = req.params.id;
      const acces = req.body.acces;

      // Recherche d'accès existants pour l'administrateur
      const existingAcces = await AccederMenu.findAll({
        where: { id_admin: idAdmin },
      });

      // Suppression des accès existants
      await AccederMenu.destroy({
        where: { id_admin: idAdmin },
      });

      // Création des nouveaux accès
      const newAcces = acces.map((key) => {
        return {
          id_admin: idAdmin,
          id_menu: key.id_menu,
        };
      });

      // Insertion des nouveaux accès
      await AccederMenu.bulkCreate(newAcces);

      const message = "Les accès ont bien été modifiés.";
      res.json({ message });
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ message: error.message, data: error });
      }

      const message =
        "Les accès n'ont pas pu être modifiés. Réessayez dans quelques instants.";
      res.status(500).json({ message, data: error });
    }
  });
};
