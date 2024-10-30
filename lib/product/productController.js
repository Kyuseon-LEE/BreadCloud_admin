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

            res.render('product/product_list');
    },

    defaultList: async (req, res) => {
        console.log(CLASS_NAME.concat('defaultList()'));

        let data = await productService.getProductList();
        if (data === statusConfig.DB_ERROR)
            res.json({ data: 'DB_ERROR' });

        else
            res.json(data);
    },

    sortedList: async (req, res) => {
        console.log(CLASS_NAME.concat('sortedList()'));

        let data = await productService.getSortedList(req);

        if (data === statusConfig.DB_ERROR)
            res.json('DB_ERROR');

        else
            res.json(data);
    }




}

module.exports = productController;