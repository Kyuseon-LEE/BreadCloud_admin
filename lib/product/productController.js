const CLASS_NAME = '[productController]';
const statusConfig = require('../../config/statusConfig');

const productController = {
    add: (req, res) => {
        console.log(CLASS_NAME.concat('add()'));

        res.render('product/add');
    }
}

module.exports = productController;