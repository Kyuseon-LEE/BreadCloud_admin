const CLASS_NAME = '[homeController]';

const homeController = {
    home: (req, res) => {
        console.log(CLASS_NAME.concat('home'));
        console.log(req.user);
        res.render('home/home', { loginedMember: req.user });
    }
}

module.exports = homeController;