const { passport } = require('../config/passportConfigure');

const passportLogin = (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        console.log('user', user);
        if (err) {
            console.log(err);
            return next(err);
        }
        if (!user) {
            return res.render('member/login_fail');
        } else {
            req.login(user, (err) => {
                if (err) {
                    console.log(err);
                    return next(err);
                }

                return res.render('member/login_success', { loginedAdminId : req.user.A_ID });
            })
        }
    })(req, res, next);
};

module.exports = passportLogin;