const { ParticiperPromo, User, Promotion } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');

// To change
const SMTP_CONFIG = {
  host: 'node8-ca.n0c.com',
  port: 465,
  secure: true,
  auth: {
    user: 'promofans@evoluticgroupe.com',
    pass: 'A@zerty#2024',
  },
};

module.exports = (app) => {
  app.post('/promofans/participer_promo', async (req, res) => {
    try {
      const data = {
        statut: false,
        id_user: req.body.id_user,
        id_promo: req.body.id_promo,
      };

      /*const dataTwo = { solde: req.body.solde };

      // Mise à jour du solde utilisateur
      await User.update(dataTwo, {
        where: { id_user: req.body.id_user },
      });*/


      // Vérifier si l'utilisateur existe
      const user = await User.findByPk(data.id_user);
      if (!user) {
        const message = "Cet utilisateur n'existe pas. Réessayez avec un autre identifiant.";
        return res.status(404).json({ message });
      }
      
      // Mise à jour du solde utilisateur
      const dataSolde = { solde: user.solde - 1 };
      
      await User.update(dataSolde, {
        where: { id_user: data.id_user },
      });

      // Soustraction de la quantité du stock
      const qte = req.body.qte

      const promotion = await Promotion.findByPk(data.id_promo);

      if (!promotion) {
        return res.status(404).json({ error: 'La promotion n\'existe pas.' });
      }
      
      // Vérification de la quantité
      if (qte > promotion.limit) {
        return res.status(400).json({ error: 'La quantité demandée est supérieure au stock disponible.' });
      }

      const oldStock = promotion.limit;
      const newStock = oldStock - qte;
      
      // Mise à jour du stock de la promotion concernée
      await Promotion.update({ limit: newStock }, {
        where: { id_promo: req.body.id_promo },
      });
      
      res.status(200).json({ message: 'Mise à jour réussie', newStock });
    

      // Création de l'enregistrement de participation
      const part = await ParticiperPromo.create(data);

      // Envoi du mail si l'adresse e-mail est présente dans la requête
      if (req.body.email) {
        const transporter = nodemailer.createTransport(SMTP_CONFIG);
        const mailOptions = {
          from: 'promofans@evoluticgroupe.com',
          to: req.body.email,
          subject: 'Participation à une promotion.',
          text: `Merci d'avoir participé à la promotion : ${req.body.titre}\nVotre compte a été débité de 1€\n\n Voici les informations de la promotion :\n Prix : ${req.body.prix}\n Prix promotionnel : ${req.body.pp}\n Adresse de récupération de lot : ${req.body.adresse}`,
        };

        await transporter.sendMail(mailOptions);
      }

      return res.status(200).json({ part, message: 'Participation réussie' });
    } catch (error) {
      if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      } else {
        return res.status(500).json({ message: error.message, data: error });
      }
    }
  });
};
