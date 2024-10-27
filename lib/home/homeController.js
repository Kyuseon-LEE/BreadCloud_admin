const CLASS_NAME = '[homeController]';

const homeController = {
    home: (req, res) => {
        console.log(CLASS_NAME.concat('home'));

        res.render('home/home');
    }
}

module.exports = homeController;