const CLASS_NAME = '[productController]';
const statusConfig = require('../../config/statusConfig');
const productService = require('./productSerivce');

const productController = {
    add: async (req, res) => {
        console.log(CLASS_NAME.concat('add()'));

        let selectData = await productService.selectData();

        if (selectData === statusConfig.DB_ERROR) {
            res.render('error/error');
        }
        res.render('product/add', {selectData: selectData});
    },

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

        let result = await productService.getProductList();
        if (result === statusConfig.DB_ERROR)
            res.render('error/error');

        else
            res.render('product/product_list', { breads: result });
    }




}

module.exports = productController;