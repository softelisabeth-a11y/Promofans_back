module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Pays', {
      id_py: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      lib: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Ce pays existe déjà'
        },
        validate: {
          notNull: {
            msg: 'Le pays est requis'
          },
          notEmpty: {
            msg: 'Le pays est requis'
          }
        }
      },
     
    })
  }