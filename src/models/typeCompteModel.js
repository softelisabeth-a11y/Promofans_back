module.exports = (sequelize, DataTypes) => {
    return sequelize.define('TypeCompte', {
      id_typC: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      lib: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Ce type de compte existe déjà'
        },
        validate: {
          notNull: {
            msg: 'Ce type de compte existe est requis'
          },
          notEmpty: {
            msg: 'Ce type de compte existe est requis'
          }
        }
      },
     
    })
  }