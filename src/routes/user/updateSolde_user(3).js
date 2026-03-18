const { User } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');

module.exports = (app) => {
  app.put('/promofans/updateSolde_user/:id_user', (req, res) => {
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

    User.update(data, {
      where: { id_user: id },
    })
      .then(_ => {
        return User.findByPk(id).then(up => {
          // Envoi du mail pour chaque gagnant
          const sendMail = gagnants.map((gagnant) => {
            // Créer un transporteur SMTP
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
              subject: gagnant.titre,
              text: gagnant.message,
            };

            // Retourne une promesse pour chaque envoi de mail
            return transporter.sendMail(mailOptions)
              .then(() => {
                console.log('E-mail envoyé avec succès.');
              })
              .catch((error) => {
                console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
              });
          });

          // Utiliser Promise.all pour attendre que tous les envois de mails soient terminés
          Promise.all(sendMail)
            .then(() => {
              const message = 'Modification réussie.';
              res.status(200).json({ message, data: up });
            })
            .catch((error) => {
              console.error('Erreur lors de l\'envoi des e-mails : ' + error);
            });
        });
      })
      .catch(error => {
        if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        } else {
          const message = 'Erreur lors de la modification.';
          res.status(500).json({ message, data: error });
        }
      });
  });
};
