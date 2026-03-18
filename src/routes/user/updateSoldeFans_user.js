const { User, HistoriqueTransfert } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');

module.exports = (app) => {
  app.put('/promofans/updateSoldeFans_user/:id_user', async (req, res) => {
    const id = req.params.id_user;
console.log("id_mon id", id)
    const gagnants = [
      {
        titre: 'Notification de transfert',
        email: req.body.email,
        message: `Vous avez reçu un transfert de ${req.body.fans} FANS`,
      },
    ];

    const data = {
      solde: req.body.solde,
      solde_euro: req.body.solde_euro,
    };

    try {
      // Création dans la table HistoriqueTransfert avant la mise à jour de l'utilisateur
      const histo = {
        montant: req.body.fans,
        etat: 0,
        dat: new Date().toISOString(),
        receveur: id,
        id_user: id,
      };

      await HistoriqueTransfert.create(histo);

      // Mise à jour de l'utilisateur
      await User.update(data, {
        where: { id_user: id },
      });

      const up = await User.findByPk(id);

      // Envoi du mail pour chaque gagnant
      const sendMail = gagnants.map(async (gagnant) => {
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
        try {
          await transporter.sendMail(mailOptions);
          console.log('E-mail envoyé avec succès.');
        } catch (error) {
          console.log('Erreur lors de l\'envoi de l\'e-mail : ' + error);
        }
      });

      // Utiliser Promise.all pour attendre que tous les envois de mails soient terminés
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
