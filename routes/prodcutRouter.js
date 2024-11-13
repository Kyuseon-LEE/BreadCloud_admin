const router = require("express").Router();
const productController = require("../lib/product/productController");
const {UPLOAD_BREAD_IMG_MIDDLEWARE, UPLOAD_BREAD_DETAIL_IMG} = require('../middlewares/uploads');

router.get('/add', productController.add);
router.post('/add_confirm', UPLOAD_BREAD_IMG_MIDDLEWARE(), productController.addConfirm);
router.post('/upload', UPLOAD_BREAD_DETAIL_IMG(), productController.upload);
router.get('/list', productController.list);
router.get('/get_products', productController.getProducts);
router.get('/getAllProducts', productController.getAllProducts);
router.get('/product_search', productController.productSearch);
router.get('/bread_list_count', productController.productListCount);
router.get('/update', productController.productUpdate);
router.post('/delete', productController.productDelete);
router.post('/update_confirm', UPLOAD_BREAD_IMG_MIDDLEWARE(), productController.productUpdateConfirm);
router.get('/get_product', productController.getProduct);
router.get('/getProdStatus', productController.getProdStatus);
router.get('/getProdListByStatus', productController.getProdListByStatus);
router.post('/getProdByProdName', productController.getProdByProdName);

// qna 답변하기
router.get('/qna_list', productController.qnaList);
router.post('/qna_answer', productController.saveAnswer);

// 주문 조회
router.get('/order_list', productController.orderList);
router.post('/updateOrderStatus', productController.updateOrderStatus);

// 엑셀 다운로드 라우트 추가
router.get('/downloadExcel', productController.downloadExcel);


module.exports = router;