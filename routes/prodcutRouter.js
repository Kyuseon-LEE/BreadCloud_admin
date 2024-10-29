const router = require("express").Router();
const productController = require("../lib/product/productController");
const {UPLOAD_BREAD_IMG_MIDDLEWARE} = require('../middlewares/uploads');
const req = require("express/lib/request");

router.get('/add', productController.add);
router.post('/add_confirm', UPLOAD_BREAD_IMG_MIDDLEWARE(), productController.addConfirm);

module.exports = router;