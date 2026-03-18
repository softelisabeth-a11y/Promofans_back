const { ParticiperPromo, User } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const nodemailer = require('nodemailer');

function choisirGagnants(personnes, nombreDeGagnants) {
  const copiePersonnes = [...personnes];
  const gagnants = [];

  for (let i = 0; i < nombreDeGagnants && copiePersonnes.length > 0; i++) {
    const indexGagnant = Math.floor(Math.random() * copiePersonnes.length);
    const gagnant = copiePersonnes.splice(indexGagnant, 1)[0];
    gagnants.push(gagnant);
  }

  return gagnants;
}

module.exports = (app) => {
  app.post('/promofans/gagnants_promo', async (req, res) => {
    try {
      const nombreDeGagnants = req.body.nombre;
      const personnes = req.body.users;

      // Appeler votre fonction pour choisir les gagnants
      const gagnants = choisirGagnants(personnes, nombreDeGagnants);

      // Mise à jour de la base de données pour marquer les gagnants
      await ParticiperPromo.update({ statut: true }, {
        where: {
          id_user: gagnants.map(gagnant => gagnant.id_user),
          id_promo: gagnants.map(gagnant => gagnant.id_promo),
        },
      });

      // Mise à jour du solde pour les gagnants
      await User.bulkCreate(
        gagnants.map(gagnant => ({
          id_user: gagnant.id_user,
          solde: Sequelize.literal(`solde + ${gagnant.gain}`),
          is_gagant_promo: true,
        }))
      );

      // Envoi des e-mails aux gagnants
      const sendMailPromises = gagnants.map((gagnant) => {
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
          subject: 'Gagnant de la promotion ' + gagnant.titre,
          text: `Félicitations ! Votre compte a été rechargé de ${gagnant.gain} FANS pour avoir gagné à la promotion ${gagnant.titre}. Profitez-en !`,
        };

        return transporter.sendMail(mailOptions);
      });

      // Attendre l'envoi de tous les e-mails
      await Promise.all(sendMailPromises);

      const message = 'Tirage réussi';
      return res.status(200).json({ message });
    } catch (error) {
      if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
        return res.status(400).json({ message: error.message, data: error });
      } else {
        return res.status(500).json({ message: error.message, data: error });
      }
    }
  });
};
