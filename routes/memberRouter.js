const router = require("express").Router();
const memberController = require("../lib/member/memberController");
const passportLogin = require("../middlewares/passportLogin");

router.get('/signup', memberController.signup);
router.post('/signup_confirm', memberController.signupConfirm);
router.get('/login', memberController.login);
router.post('/login_confirm', passportLogin);

router.post('/update_part', memberController.updatePart);
router.post('/update_position', memberController.updatePosition);
router.post('/update_status', memberController.updateStatus);
router.get('/management', memberController.management);
router.get('/get_admin_count', memberController.getAdminCount);
router.get('/management/:page', memberController.managementPage);
router.get('/metadata', memberController.getMetadata);
module.exports = router;