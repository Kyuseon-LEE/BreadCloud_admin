const authorizationCheck = (req, res, next) => {

    if (req.user.AS_NO === 3) {
        next();

    } else {
        return res.render('error/access_denied');
    }
}

module.exports = authorizationCheck;