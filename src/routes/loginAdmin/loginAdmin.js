const { Admin } = require("../../db/sequelize");

const jwt = require("jsonwebtoken");
const privateKey = require("../../auth/private_key");

module.exports = (app) => {
  app.post("/promofans/loginAdmin", (req, res) => {
  
    Admin.findOne({ where: { email: req.body.email } })
      .then((user) => {
    
        if (!user) {
          const message = `L'utilisateur demandé n'existe pas.`;
          return res.status(404).json({ message });
        }

        if (req.body.password !== user.password) {
          const message = `Le mot de passe est incorrect.`;
          return res.status(401).json({ message });
        }

        //jwt
        const token = jwt.sign({ userId: user.id_admin }, privateKey, {
          expiresIn: "24h",
        });

        const message = `Connexion effectuée avec succès`;
        return res.json({ message,data:user,token });
      })
      .catch((error) => {
        const message = `L'utilisateur n'a pas pu etre connecté.Réssayez dans quelque instants`;
        return res.status(500).json({ message, data: error });
      });
  });
};
