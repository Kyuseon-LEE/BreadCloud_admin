const router = require("express").Router();
const memberController = require("../lib/member/memberController");
const passportLogin = require("../middlewares/passportLogin");

router.get('/signup', memberController.signup);
router.post('/signup_confirm', memberController.signupConfirm);
router.get('/login', memberController.login);
router.post('/login_confirm', passportLogin);
router.get('/logout', memberController.logout);

router.post('/update_part', memberController.updatePart);
router.post('/update_position', memberController.updatePosition);
router.post('/update_status', memberController.updateStatus);
router.get('/admin_management', memberController.adminManagement);
router.get('/user_management', memberController.userManagement);
router.get('/get_admin_count', memberController.getAdminCount);
router.get('/management/:page', memberController.managementPage);
router.get('/metadata', memberController.getMetadata);
router.get('/grade_list', memberController.gradeList);
router.get('/grade_add', memberController.gradeAddPage);
router.post('/grade_add_confirm', memberController.gradeAddConfirm);
router.get('/grade_modify', memberController.gradeModifyPage);
router.post('/grade_modify_confirm', memberController.gradeModifyConfirm);
router.post('/grade_delete', memberController.gradeDeleteConfirm);

router.post('/getUserList', memberController.getUserList);
module.exports = router;