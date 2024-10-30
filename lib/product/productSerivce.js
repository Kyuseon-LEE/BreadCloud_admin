const CLASS_NAME = '[productService]';
const statusConfig = require('../../config/statusConfig');
const productDao = require('./productDao');
const {query} = require("express");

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
    },

    getSortedList: async (req) => {
        console.log(CLASS_NAME.concat('getSortedList()'));

        const { category, no, price, sales, rank, orders, inventory, edit, register } = req.query;

        let sql = `SELECT * FROM TBL_BREAD WHERE 1=1`;

        if (category === 'bread') {
            sql += ` AND B_CATEGORY = 1`;
        }
        else if (category === 'cake') {
            sql += ` AND B_CATEGORY = 2`;
        }
        else if (category === 'sandwich') {
            sql += ` AND B_CATEGORY = 3`;
        }

        let orderBy = [];
        if (no === 'asc') {
            orderBy.push('B_NO ASC');
        }
         else if (no === 'desc') {
            orderBy.push('B_NO DESC');
        }

         if (price === 'high') {
             orderBy.push('B_PRICE DESC');
         }
         else if (price === 'low') {
             orderBy.push('B_PRICE ASC');
         }

         if (rank === 'high') {
             orderBy.push('B_RANK DESC');
         }
         else if (rank === 'low') {
             orderBy.push('B_PRICE ASC');
         }

         if (inventory === 'high') {
             orderBy.push('B_INVENTORY DESC');
         }
         else if (inventory === 'low') {
             orderBy.push('B_INVENTORY ASC');
         }

         if (edit === 'recent') {
             orderBy.push('B_MOD_DATE DESC');
         }
         else if (edit === 'oldest') {
             orderBy.push('B_MOD_DATE ASC');
         }

         if (register === 'recent') {
             orderBy.push('B_REG_DATE DESC');
         }
         else if (register === 'oldest') {
             orderBy.push('B_REG_DATE ASC');
         }

         if (orderBy.length > 0) {
             sql += ` ORDER BY ${orderBy.join(', ')}`;
             console.log('sql ==>', sql);
         }
         try {
             return await productDao.selectBreads(sql);

         } catch (err) {
             console.log(err);
             return statusConfig.DB_ERROR;
         }


    }
}

module.exports = productService;