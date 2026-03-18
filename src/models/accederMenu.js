module.exports = (sequelize, DataTypes) => {
    return sequelize.define("AccederMenu", {
      id_acceder: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      }
    });
  };
  
  
  