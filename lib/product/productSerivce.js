const CLASS_NAME = '[productService]';
const statusConfig = require('../../config/statusConfig');
const productDao = require('./productDao');

const productService = {
    selectData: async () => {
        console.log(CLASS_NAME.concat('selectData()'));

        try {
            return await productDao.selectData();

        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }

    },

    addConfirm: async (req) => {
        console.log(CLASS_NAME.concat('addConfirm()'));
        let post = req.body;
        let imgUrl = req.filePaths;

        function findImgUrl (fieldName) {
            const image = imgUrl.find(item => item.field === fieldName);
            return image ? image.url : null;
        }

        let state = [
            post.b_name,
            post.b_price,
            post.b_category,
            post.al_no,
            post.b_weight,
            post.b_used_limit,
            post.b_made_date,
            post.sm_no,
            post.b_origin,
            post.b_limit_sales_count,
            post.b_inventory,
            findImgUrl('b_img_name1'),
            findImgUrl('b_img_name2'),
            findImgUrl('b_img_name3'),
            findImgUrl('b_img_name4'),
            findImgUrl('b_img_name5'),
            findImgUrl('b_img_name6'),
            findImgUrl('b_img_name7'),
            findImgUrl('b_img_name8'),
            post.b_detail_info
        ];
        console.log('state ==>', state);
        try {
            return await productDao.insertNewBread(state);
        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    getProductList: async () => {
        console.log(CLASS_NAME.concat('getProductList()'));

        try {
            return await productDao.selectAllBread();
        } catch (err) {
            console.log(err)
            return statusConfig.DB_ERROR;
        }
    }
}

module.exports = productService;