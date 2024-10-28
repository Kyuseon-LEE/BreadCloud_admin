const CLASS_NAME = '[productService]';
const statusConfig = require('../../config/statusConfig');
const productDao = require('./productDao');

const productService = {
    selectData: async () => {
        console.log(CLASS_NAME.concat('selectData()'));

        try {
            return await productDao.selectData();

        } catch (err) {
            return statusConfig.DB_ERROR;
        }

    }
}

module.exports = productService;