const { User } = require("../../../db/sequelize");
// const moment = require('moment');
// const nodemailer = require('nodemailer');

module.exports = (app) => {
    app.get("/promofans/checkmail/:em", (req, res) => {

//         User.findOne({ where: { email: req.params.em } })
//             .then((user) => {
//                 const email_user =req.params.em;
//  const code_opt = req.params.opt;
//                 if (!user) {
//                     const message = `Cet email n'est associé à aucun utilisateur.`;
//                     return res.status(404).json({ message });
//                 }

                //-----Envoi du mail-----//
                // Créez un transporteur SMTP
//                 const transporter = nodemailer.createTransport({
//   host: "node8-ca.n0c.com",
//   port: 465,
//   secure: true,
//   auth: {
//     // TODO: replace `user` and `pass` values from <https://forwardemail.net>
//     user: "promofans@evoluticgroupe.com",
//     pass: "A@zerty#2023D",
//   },
// });
                        // const transporter = nodemailer.createTransport({
                        //     service: 'SMTP',
                        //     auth: {
                        //         user: '', // Remplacez par votre adresse Gmail
                        //         pass: '' // Remplacez par votre mot de passe Gmail
                        //     }
                        // });

                        // Options de l'e-mail
                        // const mailOptions = {
                        //     from: 'promofans@evoluticgroupe.com',
                        //     to: 'trader.restaryk@gmail.com',
                        //     subject: 'Récupéraion de votre mot de passe.',
                        //     text: 'Votre code de récupération est le : '+ opt
                        // };

                        const message = `Code renvoyé avec succès.`;
                        return res.json({ message, data:req.params });
            })
            .catch((error) => {
                const message = `Erreur lors du renvoi du code. Réssayez dans quelque instants`;
                return res.status(500).json({ message, data: 'req.params' });
            });
    // });
};
