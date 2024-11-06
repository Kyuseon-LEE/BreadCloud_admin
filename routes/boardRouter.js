const boardController = require('../lib/board/boardController');
const {UPLOAD_ATTACH_FILE} = require('../middlewares/uploads');
const router = require("express").Router();

router.get('/list', boardController.list);
router.get('/write', boardController.write);
router.post('/write_confirm', UPLOAD_ATTACH_FILE(), boardController.writeConfirm);

router.get('/get_boards', boardController.getBoards);
router.get('/detail', boardController.detail);
router.get('/modify', boardController.modify);

router.post('/modify_confirm', UPLOAD_ATTACH_FILE(), boardController.modifyConfirm);
module.exports = router;