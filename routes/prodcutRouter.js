const router = require("express").Router();
const productController = require("../lib/product/productController");
const {UPLOAD_BREAD_IMG_MIDDLEWARE, UPLOAD_BREAD_DETAIL_IMG} = require('../middlewares/uploads');
const req = require("express/lib/request");

router.get('/add', productController.add);
router.post('/add_confirm', UPLOAD_BREAD_IMG_MIDDLEWARE(), productController.addConfirm);
router.post('/upload', UPLOAD_BREAD_DETAIL_IMG(), productController.upload);
router.get('/list', productController.list);
router.get('/sorted_list', productController.sortedList);
router.get('/product_search', productController.productSearch);
router.get('/bread_list_count', productController.productListCount);
router.get('/update', productController.productUpdate);
module.exports = router;