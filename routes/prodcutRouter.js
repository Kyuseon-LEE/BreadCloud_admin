const router = require("express").Router();
const productController = require("../lib/product/productController");

router.get('/add', productController.add);


module.exports = router;