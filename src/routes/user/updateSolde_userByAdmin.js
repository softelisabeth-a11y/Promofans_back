const { User } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');

module.exports = (app) => {
  app.post('/promofans/updateSolde_user_by_admin', async (req, res) => {
    try {
      const users = JSON.parse(req.body.data);

      const updateUserPromises = users.map(async (item) => {
        const data = {
          solde: item.solde,
        };
        await User.update(data, {
          where: { id_user: item.id_user },
        });
      });

      await Promise.all(updateUserPromises);

      // Envoi du mail pour chaque gagnant
      const sendMailPromises = users.map(async (gagnant) => {
      
        const transporter = nodemailer.createTransport({
          host: 'node8-ca.n0c.com',
          secure: true,
          service: 'SMTP',
          port: 465,
          IMAP: 993,
          auth: {
            user: 'promofans@evoluticgroupe.com',
            pass: 'A@zerty#2024',
          },
        });

        const mailOptions = {
          from: 'promofans@evoluticgroupe.com',
          to: gagnant.email,
          subject: "Cadeau de participation à la promotion " + gagnant.titre + "\n",
          text: "L'Administrateur vous offre " + gagnant.nbr + " FANS pour avoir participé à cette promotion",
        };

        // Retourner une promesse pour chaque envoi de mail
        return transporter.sendMail(mailOptions)
          .then(() => {
            // console.log('E-mail envoyé avec succès.');
          })
          .catch((error) => {
            console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
            throw error; // Rejeter la promesse pour que Promise.all détecte l'erreur
          });
      });

      // Utiliser Promise.all pour attendre que tous les envois de mails soient terminés
      await Promise.all(sendMailPromises);

      const message = 'Modification réussie.';
      res.status(200).json({ message });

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
