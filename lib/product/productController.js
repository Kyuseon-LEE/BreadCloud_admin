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

        let result = await productService.addConfirm(req);
        if (result > 0)
            res.render('product/add_success');
        else
            res.render('product/add_fail');

    },



}

module.exports = productController;