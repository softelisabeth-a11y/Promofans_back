const { Error } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Admin", {
    id_admin: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    img: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ image.",
        }
        
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ email.",
        },
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ mot de passe.",
        },
      },
    },
    tel: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ telephone.",
        },
      },
    },
    etat_cpt: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      notNull: {
        msg: "Veuillez renseigner le champ état du compte.",
      },
    },
    id_user: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ id_user.",
        },
      },
    },
    type_admin: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ type_admin.",
        },
      },
    }

  });
};
