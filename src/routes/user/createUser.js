const { User, Notification } = require('../../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');

module.exports = (app) => {
  app.post('/promofans/user', async (req, res) => {

    console.log(req.body)
    try {
      const { pseudo, email, pwd, tel, adresse, id_typC, id_py } = req.body;

      const pseudoExists = await User.findOne({ where: { pseudo } });
      if (pseudoExists) {
        return res.status(400).json({ message: 'Ce pseudo est déjà pris.' });
      }

      const emailExists = await User.findOne({ where: { email } });
      if (emailExists) {
        return res.status(400).json({ message: 'L\'adresse email est déjà utilisée.' });
      }

      const infos_user = {
        code: 0,
        pseudo,
        img: "1696107733517-112485757.png",
        email,
        pwd,
        tel,
        adresse,
        solde: 0,
        solde_euro: 0,
        is_gagant_promo: false,
        is_gagant_jeu: false,
        new: true,
        etat_cpt: true,
        id_typC,
        id_py
      };

      const infos_notif = {
        type: "compte",
        is_active: true
      };

      const pro_notif = {
        type: "professionnel",
        is_active: true,
      }

      const user = await User.create(infos_user);

      if (user) {
        // function generateRandomCode() {
        //   const min = 1000;
        //   const max = 9999;
        //   return Math.floor(Math.random() * (max - min + 1)) + min;
        // }

        // const randomCode = generateRandomCode();
        // const data = {
        //   code: `${randomCode}-FANS-${user.id_user}`
        // };
       
        const data = {
          code: new Date().getTime(),
        };

        await User.update(data, { where: { id_user: user.id_user } });
        
        const updatedUser = await User.findByPk(user.id_user);
        
        if (!updatedUser) {
          console.log("updatedUser", updatedUser)
          const message = 'Cet utilisateur n\'existe pas. Veuillez réessayer avec un autre identifiant.';
          return res.json({ message : message});
        }

        // Création d'une notification à la création d'un compte
        const createNotif = await Notification.create(infos_notif);

        if (!createNotif) {
          // Retourne un messae si la notif n'est pas créée
          const message = "Notif non créée"
          return res.json({message: message})
        }

        if (id_typC == 2) {
          // Création de notif avec le type "pro"
          await Notification.create(pro_notif)
        }

        const successMessage = `L'utilisateur ${pseudo} a bien été créé.`;
        return res.json({ message: successMessage, data: user });
      }
    } catch (error) {
      console.log("iciii")
      if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
        
        return res.status(400).json({ message: error.message, data: error });
      }

      const message = 'L\'utilisateur n\'a pas pu être ajouté. Réessayez dans quelques instants.';
      return res.status(500).json({ message, data: error });
    }
  });
};
