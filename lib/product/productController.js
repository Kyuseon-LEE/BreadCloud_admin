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

        let result = await productService.addConfirm(req);
        if (result > 0)
            res.render('product/add_success');
        else
            res.render('product/add_fail');

    },

    // 업로드 미들웨어 작동후 file url json으로 반환
    upload: (req, res) => {
        console.log(CLASS_NAME.concat('upload()'));

        const file = req.filePath;

        res.json({
            url: file
        });
    },

    // 제품 리스트 페이지
    list: async (req, res) => {
        console.log(CLASS_NAME.concat('list()'));

        res.render('product/product_list');
    },

    // 제품 정렬 데이터 요청 API
    sortedList: async (req, res) => {
        console.log(CLASS_NAME.concat('sortedList()'));

        let data = await productService.getSortedList(req);

        if (data === statusConfig.DB_ERROR)
            res.json('DB_ERROR');

        else
            res.json(data);
    },

    // 검색 데이터 요청 API
    productSearch: async (req, res) => {
        console.log(CLASS_NAME.concat('productSearch()'));

        let results = await productService.productSearch(req);
        res.json(results);
        console.log(results);
    },


    // 미사용
    productListCount: async (req, res) => {
        console.log(CLASS_NAME.concat('productListCount()'));

        let result = await productService.getProductListCount();
        if (result === statusConfig.DB_ERROR)
            res.json({message: 'error'});

        else
            res.json(result);

    },

    // 제품 수정 페이지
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
    },

    getProduct: async (req, res) => {
        console.log(CLASS_NAME.concat('getProduct()'));

        let product = await productService.getProduct(req);
        console.log('product ==>', product);
        if (product === statusConfig.DB_ERROR)
            res.json({message: 'DB_ERROR'});

        else
            res.json(product);
    }




}

module.exports = productController;