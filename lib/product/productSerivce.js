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

        function findImgUrl(fieldName) {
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

    getSortedList: async (req) => {
        console.log(CLASS_NAME.concat('getSortedList()'));

        const { category, no, price, sales, rank, inventory, edit, register, page = 1, itemsPerPage = 10 } = req.query;
        let sql = `SELECT * FROM TBL_BREAD WHERE 1=1`;

        // 카테고리 필터 추가
        if (category) {
            if (category === '1')
                sql += ` AND B_CATEGORY = 1`;

            else if (category === '2')
                sql += ` AND B_CATEGORY = 2`;

            else if (category === '3')
                sql += ` AND B_CATEGORY = 3`;

        }

        let orderBy = '';

        if (no) {
            orderBy = `ORDER BY B_NO ${no === 'asc' ? 'ASC' : 'DESC'}`;
        }

        else if (price) {
            orderBy = `ORDER BY B_PRICE ${price === 'high' ? 'DESC' : 'ASC'}`;
        }
        // 판매량 정렬 요청
        else if (sales) {
            orderBy = `ORDER BY B_SALES ${sales === 'high' ? 'DESC' : 'ASC'}`;
        }
        // 별점 정렬 요청
        else if (rank) {
            orderBy = `ORDER BY B_RANK ${rank === 'high' ? 'DESC' : 'ASC'}`;
        }
        // 재고 정렬 요청
        else if (inventory) {
            orderBy = `ORDER BY B_INVENTORY ${inventory === 'high' ? 'DESC' : 'ASC'}`;
        }
        // 수정일 정렬 요청
        else if (edit) {
            orderBy = `ORDER BY B_MOD_DATE ${edit === 'recent' ? 'DESC' : 'ASC'}`;
        }
        // 등록일 정렬 요청
        else if (register) {
            orderBy = `ORDER BY B_REG_DATE ${register === 'recent' ? 'DESC' : 'ASC'}`;
        }


        // 최종 쿼리 생성
        const offset = (page - 1) * itemsPerPage;
        const finalQuery = `${sql} ${orderBy} LIMIT ${itemsPerPage} OFFSET ${offset}`;
        console.log('Final SQL:', finalQuery); // 최종 SQL

        try {
            const items = await productDao.selectBreads(finalQuery);

            const countQuery = `SELECT COUNT(*) AS total FROM TBL_BREAD WHERE 1=1 ${category ? `AND B_CATEGORY = ${category}`: ``}`;
            const countResult = await productDao.selectBreads(countQuery);
            const totalCount = countResult[0].total;
            const totalPages = Math.ceil(totalCount / itemsPerPage);

            return { items, totalPages };
        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    productSearch: async (req) => {
        console.log(CLASS_NAME.concat('productSearch'));
        const query = req.query.query;

        return await productDao.selectBreadByQuery(query);

    },

    getProductListCount: async () => {
        console.log(CLASS_NAME.concat('getProductListCount()'));

        return await productDao.selectBreadCount();
    },

    getCurrentProdData: async (req) => {
        console.log(CLASS_NAME.concat('getCurrentProdData()'));
        let b_no = parseInt(req.query.b_no, 10);
        let sql = `SELECT * FROM TBL_BREAD WHERE B_NO = ${b_no}`;
        try {
            return await productDao.selectBreadByBno(sql);

        } catch (err) {
            return statusConfig.DB_ERROR;
        }

    }
}

module.exports = productService;