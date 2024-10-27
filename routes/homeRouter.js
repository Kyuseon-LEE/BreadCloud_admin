const router = require("express").Router();
const homeController = require('../lib/home/homeController');
const loginCheck = require('../middlewares/loginCheck');

router.get('/', loginCheck, homeController.home);


module.exports = router;