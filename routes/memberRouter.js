const router = require("express").Router();
const memberController = require("../lib/member/memberController");
const loginCheck = require("../middlewares/loginCheck")
const authorizationCheck = require("../middlewares/authorizationCheck");
const passportLogin = require("../middlewares/passportLogin");

router.get('/signup', memberController.signup);
router.post('/signup_confirm', memberController.signupConfirm);
router.get('/login', memberController.login);
router.post('/login_confirm', passportLogin);
router.get('/logout', memberController.logout);
router.get('/password_check', memberController.passwordCheckPage);
router.post('/password_check_confirm', memberController.passwordCheckConfirm);
router.get('/password_change', memberController.passwordChangePage);
router.post('/password_change_confirm', memberController.passwordChangeConfirm);
router.post('/modify_confirm', memberController.modifyConfirm)
router.post('/update_part', memberController.updatePart);
router.post('/update_position', memberController.updatePosition);
router.post('/update_status', memberController.updateStatus);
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
router.get('/grade_status', memberController.gradeStatus);
router.get('/get_grade_status', memberController.getGradeStatus);
router.post('/user_delete_confirm', memberController.userDeleteConfirm);
router.get('/user_statistics', memberController.userStatistics);
router.get('/getSignUpTrend', memberController.getSignUpTrend);
router.get('/getGenderAndAgeTrend', memberController.getGenderAndAgeTrend);
router.post('/user_grade_change', memberController.memberGradeChange);
router.post('/admin_delete', memberController.adminDeleteConfirm)
// SUPER ADMIN 전용
router.get('/admin_management', authorizationCheck, memberController.adminManagement);
router.get('/admin_part', authorizationCheck, memberController.adminPart);
router.get('/admin_part_add', authorizationCheck, memberController.adminPartAdd);
router.post('/part_add_confirm', authorizationCheck, memberController.adminPartAddConfirm);
router.get('/admin_part_modify', authorizationCheck, memberController.adminPartModify);
router.post('/part_modify_confirm', authorizationCheck,memberController.adminPartModifyConfirm);
router.post('/part_delete_confirm', authorizationCheck,memberController.adminPartDeleteConfirm);
router.get('/admin_position', authorizationCheck, memberController.adminPosition);
router.get('/admin_position_add', authorizationCheck, memberController.adminPositionAdd);
router.post('/position_add_confirm', authorizationCheck, memberController.adminPositionAddConfirm);
router.get('/admin_position_modify', authorizationCheck, memberController.adminPositionModify);
router.post('/position_modify_confirm', authorizationCheck, memberController.adminPositionModifyConfirm);
router.post('/position_delete_confirm', authorizationCheck, memberController.adminPositionDeleteConfirm);


router.post('/getUserList', memberController.getUserList);
module.exports = router;