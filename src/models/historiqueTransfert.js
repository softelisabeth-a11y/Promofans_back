const { Error } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  return sequelize.define("HistoriqueTransfert", {
    id_hrq: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    montant: {
      type:DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ.",
        }
      },
    },
    etat: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ.",
        }
      },
    },
    dat: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ.",
        }
      },
    },
    receveur: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Veuillez renseigner le champ.",
        }
      },
    },
    
  });
};