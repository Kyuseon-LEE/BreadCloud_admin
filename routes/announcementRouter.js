const router = require("express").Router();
const announcementController = require("../lib/announcement/announcementController");
const {UPLOAD_ATTACH_FILE} = require("../middlewares/uploads");

router.get('/write', announcementController.write);
router.post('/write_confirm', UPLOAD_ATTACH_FILE(), announcementController.writeConfirm);
router.get('/modify', announcementController.modify);
router.post('/modify_confirm', UPLOAD_ATTACH_FILE(), announcementController.modifyConfirm);
router.get("/list", announcementController.list);
router.get("/getList", announcementController.getList);
router.get("/detail", announcementController.detail);
router.get("/search", announcementController.search);
router.post('/delete', announcementController.delete);
module.exports = router;