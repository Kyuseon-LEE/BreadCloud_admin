const CLASS_NAME = '[productController]';
const statusConfig = require('../../config/statusConfig');
const productService = require('./productSerivce');

const productController = {

    // 상품등록 페이지
    add: async (req, res) => {
        console.log(CLASS_NAME.concat('add()'));

        let selectData = await productService.selectData();

        if (selectData === statusConfig.DB_ERROR) {
            res.render('error/error');
        }
        res.render('product/add', {selectData: selectData});
    },

    // 상품등록 처리
    addConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('addConfirm()'));
        console.log('req.body =>>', req.body);
        let result = await productService.addConfirm(req);
        if (result > 0)
            res.render('product/add_success');
        else
            res.render('product/add_fail');

    },

    upload: (req, res) => {
        console.log(CLASS_NAME.concat('upload'));

        const file = req.filePath;

        res.json({
            url: file
        });
    },

    list: async (req, res) => {
        console.log(CLASS_NAME.concat('list()'));

            res.render('product/product_list');
    },

    sortedList: async (req, res) => {
        console.log(CLASS_NAME.concat('sortedList()'));

        let data = await productService.getSortedList(req);

        if (data === statusConfig.DB_ERROR)
            res.json('DB_ERROR');

        else
            res.json(data);
    },

    productSearch: async (req, res) => {
        console.log(CLASS_NAME.concat('productSearch()'));

        let results = await productService.productSearch(req);
        res.json(results);
        console.log(results);
    },

    productListCount: async (req, res) => {
        console.log(CLASS_NAME.concat('productListCount()'));

        let result = await productService.getProductListCount();
        if (result === statusConfig.DB_ERROR)
            res.json({message: 'error'});

        else
            res.json(result);

    },

    productUpdate: async (req, res) => {
        console.log(CLASS_NAME.concat('productUpdate()'));

        let selectData = await productService.selectData();

        if (selectData === statusConfig.DB_ERROR) {
            res.render('error/error');
        }
        const currentItem = await productService.getCurrentProdData(req);
        if (currentItem === statusConfig.DB_ERROR)
            res.render('error/error');

        else
            res.render('product/modify', {currentItem: currentItem, selectData: selectData});
    }




}

module.exports = productController;