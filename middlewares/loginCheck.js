const loginCheck = (req, res, next) => {

    // if (!req.user) {
    //
    //     return res.render('member/login');
    // }

    next();
}

module.exports = loginCheck;