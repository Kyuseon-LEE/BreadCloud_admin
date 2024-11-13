const { passport } = require("../config/passportConfigure");

const passportLocalLogin = (req, res, next) => {
  passport.authenticate(
    "local",

    (err, user, info) => {
      console.log("user :", user);

      if (err) {
        console.log(err);
        return next(err);
      }

      if (!user) {
          if(info && info.message === 'ACCESS DENIED') {
              return res.render('error/access_denied');
          }
        return res.render("member/login_fail");
      } else {
        req.login(user, (loginErr) => {
          if (loginErr) {
            return next(loginErr);
          }
            console.log('user ===>', user)
            return res.render("member/login_success");
        });
      }
    }
  )(req, res, next);
};

module.exports = passportLocalLogin;
