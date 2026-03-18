const { Sequelize, DataTypes } = require('sequelize');
const userModel = require('../models/userModel');
const paysModel = require('../models/paysModel');
const jeuMoisModel = require('../models/jeuMoisModel');
const promotionModel = require('../models/promotionModel');
const typeCompteModel = require('../models/typeCompteModel');
const typePromotionModel = require('../models/typePromotionModel');
const typeTirageModel = require('../models/typeTirageModel');
const adminModel =require("../models/adminModel");
const ParticiperPromoModel = require("../models/participerPromo");
const gagnerJeuModel = require("../models/gagnerJeuModel");
const menuModel = require("../models/menuModel");
const accederMenu = require("../models/accederMenu");
const historiqueTranfert = require("../models/historiqueTransfert");
const notificationModel = require("../models/notificationModel");


//Connection à la base de donnée stockfri
// const sequelize = new Sequelize('xmpmvhch_promofans', 'xmpmvhch_user_promo', 'Azerty2@2@4', {
const sequelize = new Sequelize('promofans', 'root', '', {
  host: 'localhost',
  dialect: 'mariadb',
  dialectOptions: {
    timezone: 'Etc/GMT-2',
  },
  logging: false
})
  

const User = userModel(sequelize, DataTypes);
const Pays = paysModel(sequelize, DataTypes);
const JeuMois = jeuMoisModel(sequelize, DataTypes);
const TypeCompte = typeCompteModel(sequelize, DataTypes);
const TypePromotion = typePromotionModel(sequelize, DataTypes);
const TypeTirage = typeTirageModel(sequelize, DataTypes);
const Promotion = promotionModel(sequelize, DataTypes);
const Admin = adminModel(sequelize, DataTypes);
const ParticiperPromo = ParticiperPromoModel(sequelize, DataTypes);
const GagnerJeu = gagnerJeuModel(sequelize, DataTypes);
const Menu = menuModel(sequelize, DataTypes);
const AccederMenu = accederMenu(sequelize, DataTypes);
const HistoriqueTransfert = historiqueTranfert(sequelize, DataTypes);
const Notification = notificationModel(sequelize, DataTypes);

/**RELATIONS */
// pays-user
Pays.hasMany(User, { foreignKey: 'id_py' });
User.belongsTo(Pays, { foreignKey: 'id_py' });

// promotion-user
User.hasMany(Promotion, { foreignKey: 'id_user' });
Promotion.belongsTo(User, { foreignKey: 'id_user' });

// typeCompte-user
TypeCompte.hasMany(User, { foreignKey: 'id_typC' });
User.belongsTo(TypeCompte, { foreignKey: 'id_typC' });

//typePromotion -promotion
TypePromotion.hasMany(Promotion, { foreignKey: 'id_tp_promo' });
Promotion.belongsTo(TypePromotion, { foreignKey: 'id_tp_promo' });

//typeTirage-jeu_mois
TypeTirage.hasMany(JeuMois, { foreignKey: 'id_tp_tirage' });
JeuMois.belongsTo(TypeTirage, { foreignKey: 'id_tp_tirage' });

//typeTirage-promotion
TypeTirage.hasMany(Promotion, { foreignKey: 'id_tp_tirage' });
Promotion.belongsTo(TypeTirage, { foreignKey: 'id_tp_tirage' });

//User-participerPromo-promotion
User.belongsToMany(Promotion, { through: ParticiperPromo, foreignKey: 'id_user', otherKey: 'id_promo' });
Promotion.belongsToMany(User, { through: ParticiperPromo, foreignKey: 'id_promo', otherKey: 'id_user' });

User.hasMany(ParticiperPromo, { foreignKey: "id_user" });
ParticiperPromo.belongsTo(User, { foreignKey: "id_user" });

Promotion.hasMany(ParticiperPromo, { foreignKey: "id_promo" });
ParticiperPromo.belongsTo(Promotion, { foreignKey: "id_promo" });

//User-gagnerJeu-JeuMois
User.belongsToMany(JeuMois, { through: GagnerJeu, foreignKey: 'id_user', otherKey: 'id_jeu' });
JeuMois.belongsToMany(User, { through: GagnerJeu, foreignKey: 'id_jeu', otherKey: 'id_user' });

User.hasMany(GagnerJeu, { foreignKey: "id_user" });
GagnerJeu.belongsTo(User, { foreignKey: "id_user" });

JeuMois.hasMany(GagnerJeu, { foreignKey: "id_jeu" });
GagnerJeu.belongsTo(GagnerJeu, { foreignKey: "id_jeu" });

//admin-accederMenu-Menu
Admin.belongsToMany(Menu, { through: AccederMenu, foreignKey: 'id_admin', otherKey: 'id_menu' });
Menu.belongsToMany(Admin, { through: AccederMenu, foreignKey: 'id_menu', otherKey: 'id_admin' });

Admin.hasMany(AccederMenu, { foreignKey: "id_admin" });
AccederMenu.belongsTo(Admin, { foreignKey: "id_admin" });

Menu.hasMany(AccederMenu, { foreignKey: "id_menu" });
AccederMenu.belongsTo(Menu, { foreignKey: "id_menu" });

//Transfert
User.hasMany(HistoriqueTransfert, { foreignKey: 'id_user' });
HistoriqueTransfert.belongsTo(User, { foreignKey: 'id_user' });


//Creaction des tables
const initDb = () => {
  return sequelize.sync({force: true}).then(_ => {
 
//  alter:true
// force: true
  
//Pays
const pays1 = { lib: "Martinique" }

Pays.create(pays1)

//type de promo
const promo1 = { lib_tp_promo: "Hebdomadaire " }
const promo2 = { lib_tp_promo: "Journalière " }

TypePromotion.create(promo1)
TypePromotion.create(promo2)

//Type tirage
const tirage1 = { lib_tp_tirage: "Sur la plateforme" }
const tirage2 = { lib_tp_tirage: "Évènementiel " }

TypeTirage.create(tirage1)
TypeTirage.create(tirage2)

//type_compte
const typeCompte1 = { lib: "Professionnel" }
const typeCompte2 = { lib: "Particulier" }

TypeCompte.create(typeCompte1)
TypeCompte.create(typeCompte2)

// Admin
  Admin.create({ 
     img: "1696107733517-112485757.png",
     email: "admin@gmail.com",
     password: "admin", 
     tel : "66425062",
     etat_cpt : true,
     id_user : 1,
     type_admin : "super"
  });

  // const use = {
  //    pseudo: "AdminPromo",
  //    img: "1696107733517-112485757.png",
  //    email: "admin@gmail.com",
  //    pwd: "admin", 
  //    tel : "66425062",
  //    solde: 0,
  //    solde_euro: 0,
  //    etat_cpt:true,
  //    id_typC: 2,
  //    id_py: 1
  // }
  // User.create(use)

  const menu1 = {
     lib : "Compte",
     lien :"compte"
  }
  const menu2 = {
     lib : "Promotion",
     lien :"promotion"
  }
  
  const menu3 = {
     lib : "Jeu mensuel",
     lien :"jeuMois"
  }

  const menu4 = {
     lib : "Accès",
     lien :"acces"
  }
Menu.create(menu1)
Menu.create(menu2)
Menu.create(menu3)
Menu.create(menu4)

    // bcrypt.hash('user',10)
    // .then( hash => User.create({ email: 'user@gmail.com', mp_user: hash }) )
    // .then(user => console.log(user.toJSON()))

    console.log('La base de donnée a bien été initialisée !')
  })
}
  
module.exports = { 
  initDb,
  User,
  Pays,
  JeuMois,
  TypeCompte,
  TypePromotion,
  TypeTirage,
  Promotion,
  Admin,
  ParticiperPromo,
  GagnerJeu, 
  Menu, 
  AccederMenu,
  HistoriqueTransfert,
  Notification
}
