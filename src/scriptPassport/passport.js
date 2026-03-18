 const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const {User} = require('../db/sequelize');

passport.use(new LocalStrategy(
  {
    email: 'email',
    mp_user: 'mp_user'
  },
  async (email, mp_user, done) => {
    try {
      const user = await User.findOne({ where:{email} });
console.log("first",user)
      if (!user) {
        return done(null, false, { message: "Email incorrecte." });
      }

      const isPasswordValid = await bcrypt.compare(mp_user, user.mp_user);

      if (!isPasswordValid) {
        return done(null, false, { message: 'Mot de passe incorrecte.' });
      }

      return done(null, user);
    } catch (error) {
      return done(error);
    }
  }
));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);

    if (!user) {
      return done(null, false);
    }

    return done(null, user);
  } catch (error) {
    return done(error);
  }
});

module.exports = passport;