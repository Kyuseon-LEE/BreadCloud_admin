const router = require("express").Router();
const memberController = require("../lib/member/memberController");
const passportLogin = require("../middlewares/passportLogin");

router.get('/signup', memberController.signup);
router.post('/signup_confirm', memberController.signupConfirm);
router.post('/login_confirm', passportLogin);
module.exports = router;