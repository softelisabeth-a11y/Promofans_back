const { Error } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  return sequelize.define("ParticiperPromo", {
    id_part_promo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    statut: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true,
      },
    },
  });
};
