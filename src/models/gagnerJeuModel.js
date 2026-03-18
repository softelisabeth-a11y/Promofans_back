module.exports = (sequelize, DataTypes) => {
  return sequelize.define("GagnerJeu", {
    id_gagner_jeu: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    averti: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      validate: {
        notNull: true
      }
    },
  });
};


