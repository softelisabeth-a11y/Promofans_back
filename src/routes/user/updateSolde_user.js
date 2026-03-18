const { User, HistoriqueTransfert } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');

// Informations de connexion SMTP
const smtpConfig = {
  host: 'node8-ca.n0c.com',
  secure: true,
  service: 'SMTP',
  port: 465,
  IMAP: 993,
  auth: {
    user: 'promofans@evoluticgroupe.com',
    pass: 'A@zerty#2024',
  },
};

module.exports = (app) => {
  app.put('/promofans/updateSolde_user/:id_user', async (req, res) => {
    try {
      const id = req.params.id_user;

      const gagnants = [
        {
          titre: 'Notification de transfert',
          email: req.body.email2,
          message: `Vous avez reçu un transfert de ${req.body.fans} FANS de ${req.body.pseudo1}`,
        },
        {
          titre: 'Notification de transfert',
          email: req.body.email1,
          message: `Transfert effectué pour ${req.body.fans} FANS à ${req.body.pseudo2}`,
        },
      ];

      const data = {
        solde: req.body.solde,
      };

      const upRecev = await User.update(data, {
        where: { id_user: id },
      });

      if (upRecev) {
        const histoRecev = {
          montant: req.body.fans,
          etat: 1,
          dat: new Date().toISOString(),
          receveur: req.body.id_recev,
          id_user: id_recev,
        };
  
        await HistoriqueTransfert.create(histoRecev);
      }

      const up = await User.findByPk(id);

      const histo = {
        montant: req.body.fans,
        etat: 0,
        dat: new Date().toISOString(),
        receveur: req.body.id_recev,
        id_user: id,
      };

      await HistoriqueTransfert.create(histo);

      // Envoi du mail pour chaque gagnant
      const sendMail = gagnants.map(async (gagnant) => {
        const transporter = nodemailer.createTransport(smtpConfig);

        const mailOptions = {
          from: 'promofans@evoluticgroupe.com',
          to: gagnant.email,
          subject: gagnant.titre,
          text: gagnant.message,
        };

        try {
          await transporter.sendMail(mailOptions);
          console.log('E-mail envoyé avec succès.');
        } catch (error) {
          console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
        }
      });

      await Promise.all(sendMail);

      const message = 'Modification réussie.';
      res.status(200).json({ message, data: up });
    } catch (error) {
      if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      } else {
        const message = 'Erreur lors de la modification.';
        res.status(500).json({ message, data: error });
      }
    }
  });
};
