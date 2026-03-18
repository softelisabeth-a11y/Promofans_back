const { User } = require("../../db/sequelize");
const jwt = require("jsonwebtoken");
const privateKey = require("../../auth/private_key");

module.exports = (app) => {
  app.post("/promofans/login", (req, res) => {
    
    User.findOne({ where: { email: req.body.email } })
      .then((user) => {
        if (!user) {
          const message = `L'utilisateur demandé n'existe pas.`;
          return res.status(404).json({ message });
        }
      
            if (req.body.pwd != user.pwd) {
              const message = `Le mot de passe est incorrect.`;
              return res.status(401).json({ message });
            }

            //jwt
            const token = jwt.sign({ userId: user.id_user }, privateKey, {
              expiresIn: "24h",
            });

            const message = `L'utilisateur a été connecté avec succès`;
            return res.json({ message, data: user, token });
       
      })
      .catch((error) => {
        const message = `L'utilisateur n'a pas pu etre connecté.Réssayez dans quelque instants`;
        return res.json({ message, data: error });
      });
  });
};
