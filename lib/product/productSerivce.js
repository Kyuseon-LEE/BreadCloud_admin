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
            post.b_point,
            post.b_category,
            post.al_no,
            post.b_weight,
            post.b_used_limit,
            post.b_made_date,
            post.sm_no,
            post.b_origin,
            post.b_limit_sales_count,
            post.bs_no,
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
        let gradeState = [
            //브론즈
            { grade: '2', price: post.b_bronze_price || null },

            //실버
            { grade: '3', price: post.b_silver_price || null },

            //골드
            { grade: '4', price: post.b_gold_price || null },

            //플래티넘
            { grade: '5', price: post.b_platinum_price || null }
        ].filter(item => item.price !== null);

        console.log('state ==>', state);
        console.log('gradeState ==>', gradeState);
        try {
            if (gradeState.length > 0) {
                // 등급별 가격 옵션 선택시
                let result = await productDao.insertNewBread(state)
                let b_no = result.insertId;
                let priceInsertPromises = gradeState.map(async (grade) => {
                    const gradeData = [b_no, grade.grade, grade.price];

                    return await productDao.insertBreadGradePrice(gradeData);
                });

                await Promise.all(priceInsertPromises);

                return statusConfig.ADD_SUCCESS;
            } else {
                // 등급별 가격 옵션 미선택시
                let result = await productDao.insertNewBread(state);
                if (result.affectedRows > 0)
                    return statusConfig.ADD_SUCCESS
                else
                    return statusConfig.ADD_FAIL;
            }

        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    getProducts: async (req) => {
        console.log(CLASS_NAME.concat('getProducts()'));

        const { category , no, price, sales, rank, inventory, edit, register, currentPage = 1, itemsPerPage = 10 } = req.query;
        let sql = `SELECT * FROM TBL_BREAD WHERE 1=1`;

        if (category && category !== 'null' && category !== 'undefined') {
            sql += ` AND B_CATEGORY = ${category}`;
        }
        console.log('sales ==>', sales);

        let orderBy = '';
        if (no)
            orderBy = `ORDER BY B_NO ${no === 'asc' ? 'ASC' : 'DESC'}`;

         else if (price)
            orderBy = `ORDER BY B_PRICE ${price === 'high' ? 'DESC' : 'ASC'}`;

         else if (sales)
            orderBy = `ORDER BY B_TOTAL_SALES_QUANTITY ${sales === 'high' ? 'DESC' : 'ASC'}`;

         else if (rank)
            orderBy = `ORDER BY B_RANK ${rank === 'high' ? 'DESC' : 'ASC'}`;

         else if (inventory)
            orderBy = `ORDER BY B_INVENTORY ${inventory === 'high' ? 'DESC' : 'ASC'}`;

         else if (edit)
            orderBy = `ORDER BY B_MOD_DATE ${edit === 'recent' ? 'DESC' : 'ASC'}`;

         else if (register)
            orderBy = `ORDER BY B_REG_DATE ${register === 'recent' ? 'DESC' : 'ASC'}`;


        // 페이지네이션 처리
        const offset = (currentPage - 1) * itemsPerPage;
        const finalQuery = `${sql} ${orderBy} LIMIT ${itemsPerPage} OFFSET ${offset}`;
        console.log('Final SQL:', finalQuery);

        try {
            const items = await productDao.selectBreads(finalQuery);

            const countQuery = `SELECT COUNT(*) AS total FROM TBL_BREAD WHERE 1=1 ${category ? `AND B_CATEGORY = ${category}` : ''}`;
            const countResult = await productDao.selectBreads(countQuery);
            const totalCount = countResult[0].total;

            return { items, totalCount };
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

    prodUpdateConfirm: async (req) => {
        console.log(CLASS_NAME.concat('prodUpdateConfirm()'));
        let post = req.body;
        let imgUrl = req.filePaths;

        console.log("imgUrl:", imgUrl);

        function findImgUrl(fieldName) {
            const image = imgUrl.find(item => item.field === fieldName);
            return image ? image.url : null;
        }

        let state = [
            post.b_name,
            post.b_price,
            post.b_point,
            post.b_category,
            post.al_no,
            post.b_weight,
            post.b_used_limit,
            post.b_made_date,
            post.sm_no,
            post.b_origin,
            post.b_limit_sales_count,
            post.bs_no,
            post.b_inventory,
            findImgUrl('b_img_name1'),
            findImgUrl('b_img_name2'),
            findImgUrl('b_img_name3'),
            findImgUrl('b_img_name4'),
            findImgUrl('b_img_name5'),
            findImgUrl('b_img_name6'),
            findImgUrl('b_img_name7'),
            findImgUrl('b_img_name8'),
            post.b_detail_info,
            post.b_no
        ];
        let gradeState = [];
        if (post.grade_price_enabled) {
            gradeState = [
                //브론즈
                { grade: '2', price: post.b_bronze_price || null },

                //실버
                { grade: '3', price: post.b_silver_price || null },

                //골드
                { grade: '4', price: post.b_gold_price || null },

                //플래티넘
                { grade: '5', price: post.b_platinum_price || null }

            ].filter(item => item.price !== null);
        }

        try {
            let result = await productDao.updateBread(state);

            if (result.affectedRows > 0) {
                let b_no = post.b_no;
                // 등급별 가격 정보가 있을 경우 업데이트 또는 삽입
                if (gradeState.length > 0) {


                    let priceUpdatePromises = gradeState.map(async (grade) => {
                        const gradeData = [grade.grade, b_no, grade.price];
                        console.log('gradeData==>', gradeData);
                        return await productDao.updateOrInsertBreadGradePrice(gradeData);
                    });

                    await Promise.all(priceUpdatePromises);
                } else {
                    await productDao.deleteBreadGradePrice(b_no);

                }
                return statusConfig.PROD_MODIFY_SUCCESS;

            } else {
                return statusConfig.PROD_MODIFY_FAIL;
            }

        } catch (err) {
            console.log(err);
            return err;
        }

    },

    getCurrentProdData: async (req) => {
        console.log(CLASS_NAME.concat('getCurrentProdData()'));
        let b_no = parseInt(req.query.b_no, 10);
        let data = {};
        try {
            let bread = await productDao.selectBreadByBno(b_no) ;
            data.bread = bread;

            if (bread.B_GRADE_PRICE_STATUS > 0) {

                data.breadGradePrice = await productDao.selectBreadPrice(b_no);

                return data;

            } else {
                return data;

            }


        } catch (err) {
            return statusConfig.DB_ERROR;
        }

    },

    getProduct: async (req) => {
        console.log(CLASS_NAME.concat('getProduct()'));

        let b_no = req.query.b_no;
        console.log('B_NO ==>', req.query.b_no);
        console.log('B_NO ==>', b_no);
        try {
            return await productDao.selectBread(b_no);

        } catch (err) {
            return statusConfig.DB_ERROR;
        }
    },

    productDeleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('productDeleteConfirm()'));

        let b_no = req.body.b_no;
        console.log('b_no ==>', b_no);
        try {
            return await productDao.deleteBreadByBno(b_no);
        } catch (err) {
            console.log(err);
            return err;
        }
    },
    qnaList: async () => {
        console.log(CLASS_NAME.concat('qnaList()'));
    
        try {
            return await productDao.qnaList();
        } catch (err) {
            console.log(err);
            return statusConfig.DB_ERROR;
        }
    },

    saveAnswer: async (qnaId, answerContent) => {
        console.log("Service - QNA ID:", qnaId, "Answer Content:", answerContent);

        try {
            return await productDao.updateAnswer(qnaId, answerContent);
        } catch (err) {
            console.log("Service error:", err);
            throw new Error('답변 저장 중 오류가 발생했습니다.');
        }
    },

    getOrderList: (callback) => {
        productDao.fetchOrderList((error, orders) => {
            if (error) {
                console.error('Error in getOrderList:', error);
                callback(error, null); // 에러 발생 시 콜백으로 에러를 전달
            } else {
                callback(null, orders); // 성공 시 주문 데이터를 콜백으로 전달
            }
        });
    },

    updateOrderStatus: async (orderItemNos, newStatus) => {
        console.log("서비스에서 받은 주문 항목 번호들:", orderItemNos, "새로운 상태:", newStatus);  // 디버깅 로그
        try {
            const result = await productDao.updateOrderStatus(orderItemNos, newStatus);
            console.log("데이터베이스 업데이트 결과:", result);  // 디버깅 로그
            return result;
        } catch (err) {
            console.error('서비스 오류:', err);
            throw err;
        }
    },      

    getOrderListForExcel: (status, orderItemNos) => {
        console.log(CLASS_NAME.concat('getOrderListForExcel()'));
    
        return productDao.fetchOrderListForExcel(status, orderItemNos)  // productDao에서 데이터 가져오기
            .then(result => result)
            .catch(err => {
                console.error('Error in getOrderListForExcel:', err);
                throw err;
            });
    },
    
    getProdStatusCount: async () => {
        console.log(CLASS_NAME.concat('getProdStatusCount()'));
        try {
            let result = await productDao.getProdStatusCount()
            console.log(result);
            let prodStatus = {}
            result.forEach(row => {
                if (row.BS_NO === 1) {
                    prodStatus.normalCount = row.count;
                } else if (row.BS_NO === 2) {
                    prodStatus.soldOutCount = row.count;
                } else if (row.BS_NO === 3) {
                    prodStatus.hiddenCount = row.count;
                }
            });

            return prodStatus;
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    getProdListByStatus: async (req) => {
        console.log(CLASS_NAME.concat('getProdListByStatus()'));

        const {category, no, price, sales, rank, inventory, edit, register,
            currentPage = 1, itemsPerPage = 10 , bs_no} = req.query;
        const offset = (currentPage - 1) * itemsPerPage;
        const state = [bs_no];

        let sql = `SELECT * FROM TBL_BREAD WHERE bs_no = ?`;

        if (category && category !== 'null' && category !== 'undefined') {
            sql += ` AND B_CATEGORY = ?`;
            state.push(category);
        }

        let orderBy = '';

        if (no)
            orderBy = `ORDER BY B_NO ${no === 'asc' ? 'ASC' : 'DESC'}`;

        else if (price)
            orderBy = `ORDER BY B_PRICE ${price === 'high' ? 'DESC' : 'ASC'}`;

        else if (sales)
            orderBy = `ORDER BY B_TOTAL_SALES_QUANTITY ${sales === 'high' ? 'DESC' : 'ASC'}`;

        else if (rank)
            orderBy = `ORDER BY B_RANK ${rank === 'high' ? 'DESC' : 'ASC'}`;

        else if (inventory)
            orderBy = `ORDER BY B_INVENTORY ${inventory === 'high' ? 'DESC' : 'ASC'}`;

        else if (edit)
            orderBy = `ORDER BY B_MOD_DATE ${edit === 'recent' ? 'DESC' : 'ASC'}`;

        else if (register)
            orderBy = `ORDER BY B_REG_DATE ${register === 'recent' ? 'DESC' : 'ASC'}`;

        const finalQuery = `${sql} ${orderBy} LIMIT ${itemsPerPage} OFFSET ${offset}`;
        state.push(parseInt(itemsPerPage), parseInt(offset));
        console.log(finalQuery);

        try {
            let list = {};
            list.list = await productDao.selectBreadByBsNo(finalQuery, state);
            list.count = await productDao.selectBreadCountByBsNo(bs_no);
            console.log('list ==>', list.count);
            return list

        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;

        }
    },

    getProdByProdName: async (req) => {
        console.log(CLASS_NAME.concat('getProdByProdName()'));

        let b_name = `%${req.body.b_name}%`;

        try {
            return await productDao.selectBreadByBName(b_name);
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    getAllProducts: async () => {
        console.log(CLASS_NAME.concat('getAllProducts()'));

        try {
            let result = await productDao.selectAllBread();

            result = result.map(product => {
                return {
                    ...product,
                    B_REG_DATE: new Date(product.B_REG_DATE).toLocaleString(),
                    B_MOD_DATE: new Date(product.B_MOD_DATE).toLocaleString(),
                    BS_NO: product.BS_NO === 1 ? "정상"
                        : product.BS_NO === 2 ? "품절"
                            : product.BS_NO === 3 ? "숨김"
                                : product.BS_NO === 4 ? "입고대기"
                                    : "알 수 없음", // 예외 처리

                    AL_NO: product.AL_NO === 1 ? "밀"
                        : product.AL_NO === 2 ? "밀, 우유, 대두"
                            : product.AL_NO === 3 ? "밀, 우유, 대두, 계란"
                                : "알 수 없음", // 예외 처리

                    B_CATEGORY: product.B_CATEGORY === '1' ? "빵"
                        : product.B_CATEGORY === '2' ? "케이크"
                            : product.B_CATEGORY === '3' ? "샌드위치"
                                : "알 수 없음", // 예외 처리
                    B_WEIGHT: `${product.B_WEIGHT}g`
                };
            });
            return result;
        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    }
    
    
}

module.exports = productService;