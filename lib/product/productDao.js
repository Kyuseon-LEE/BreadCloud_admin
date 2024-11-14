const CLASS_NAME = '[productDao]';
const statusConfig = require('../../config/statusConfig');
const DB = require('../db/db');
const {reject} = require("bcrypt/promises");

const productDao = {
    selectData: () => {
        console.log(CLASS_NAME.concat('selectData()'));
        return new Promise((resolve, reject) => {
            let categorySelectSql = `SELECT * FROM TBL_BREAD_CATEGORY`;
            let selectData = {};
            DB.query(
                categorySelectSql,
                (err, category) => {
                    if (err)
                        return reject(err);
                    else  {
                        selectData.category = category;

                        let allergySelectSql = `SELECT * FROM TBL_ALLERGY`;
                        DB.query(
                            allergySelectSql,
                            (err, allergy) => {
                                if (err)
                                    return reject(err);
                                else {
                                    selectData.allergy = allergy;
                                    let methodSelectSql = `SELECT * FROM TBL_STORE_METHOD`;
                                    DB.query(
                                        methodSelectSql,
                                        (err, method) => {
                                            if (err)
                                                return reject(err);
                                            else {
                                                selectData.method = method;
                                                let statusSelectSql = `SELECT * FROM TBL_BREAD_STATUS`;
                                                DB.query(
                                                    statusSelectSql,
                                                    (err, status) => {
                                                        if (err)
                                                            return reject(err);
                                                        else {
                                                            selectData.status = status;
                                                            return resolve(selectData);
                                                        }
                                                    }
                                                );
                                            }
                                        }
                                    );
                                }
                            }
                        );
                    }

                }
            );
        });
    },

    insertNewBread: (state) => {
        console.log(CLASS_NAME.concat('insertNewBread'))

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_BREAD(
                      B_NAME,
                      B_PRICE,
                      B_POINT,
                      B_CATEGORY,
                      AL_NO,
                      B_WEIGHT,
                      B_USED_LIMIT,
                      B_MADE_DATE,
                      SM_NO,
                      B_ORIGIN,
                      B_LIMIT_SALES_COUNT,
                      BS_NO,
                      B_INVENTORY,
                      B_IMG_NAME1,
                      B_IMG_NAME2,
                      B_IMG_NAME3,
                      B_IMG_NAME4,
                      B_IMG_NAME5,
                      B_IMG_NAME6,
                      B_IMG_NAME7,
                      B_IMG_NAME8,
                      B_DETAIL_INFO
            ) VALUES 
                  (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result);
                }
            );
        });


    },

    selectBreads: (sql) => {
        console.log(CLASS_NAME.concat('selectBreads()'));
        return new Promise((resolve, reject) => {
            DB.query(
                sql,
                (err, breads) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(breads);
                }
            );
        });

    },

    selectBreadByQuery: (query) => {
        console.log(CLASS_NAME.concat('selectBreadByQuery'));
        return new Promise((resolve, reject) => {
            DB.query(
                `SELECT * FROM TBL_BREAD WHERE B_NAME LIKE ?`,
                [`%${query}%`],
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result);
                }
            );
        });
    },

    selectBreadCount: () => {
        console.log(CLASS_NAME.concat('selectBreadCount()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM `;
        });
    },

    selectBreadByBno: (b_no) => {
        console.log(CLASS_NAME.concat('selectBreadByBno()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BREAD WHERE B_NO = ?`;
            DB.query(
                sql,
                [b_no],
                (err, bread) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(bread[0]);
                });
        });
    },

    selectBread: (b_no) => {
        console.log(CLASS_NAME.concat('selectBread()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BREAD WHERE B_NO = ?`;

            DB.query(
                sql,
                [b_no],
                (err, bread) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(bread[0]);
                }
            );
        });
    },

    updateBread: (state) => {
        console.log(CLASS_NAME.concat('updateBread()'));

        return new Promise((resolve, reject) => {
            let sql = `
                    UPDATE 
                        TBL_BREAD 
                    SET 
                        B_NAME = ?, 
                        B_PRICE = ?, 
                        B_POINT = ?,
                        B_CATEGORY = ?, 
                        AL_NO = ?, 
                        B_WEIGHT = ?, 
                        B_USED_LIMIT = ?, 
                        B_MADE_DATE = ?, 
                        SM_NO = ?, 
                        B_ORIGIN = ?, 
                        B_LIMIT_SALES_COUNT = ?, 
                        BS_NO = ?,
                        B_INVENTORY = ?,
                        B_IMG_NAME1 = ?,
                        B_IMG_NAME2 = ?,
                        B_IMG_NAME3 = ?,
                        B_IMG_NAME4 = ?,
                        B_IMG_NAME5 = ?,
                        B_IMG_NAME6 = ?,
                        B_IMG_NAME7 = ?,
                        B_IMG_NAME8 = ?,
                        B_DETAIL_INFO = ?,
                        B_MOD_DATE = NOW()
                        WHERE B_NO = ? `;
            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result);
                }
            );
        });
    },

    insertBreadGradePrice: (state) => {
        console.log(CLASS_NAME.concat('insertBreadGradePrice()'));

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_BREAD_GRADE_PRICE(B_NO, MG_NO, B_GRADE_PRICE) VALUES (?, ?, ?)`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result.affectedRows);
                }
            );
        });
    },

    deleteBreadByBno: (b_no) => {
        console.log(CLASS_NAME.concat('deleteBreadByBno()'));

        return new Promise((resolve, reject) => {
            let sql = `DELETE FROM TBL_BREAD WHERE B_NO = ?`;

            DB.query(
                sql,
                [b_no],
                (err, result) => {
                    if (err)
                        return reject(err)

                    else
                        return resolve(result.affectedRows);
                }
            );

        });
    },

    selectBreadPrice: (b_no) => {
        console.log(CLASS_NAME.concat('selectBreadPrice()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BREAD_GRADE_PRICE WHERE B_NO = ?`;

            DB.query(
                sql,
                [b_no],
                (err, results) => {
                    if (err)
                        return reject(err)

                    else
                        return resolve(results);
                }
            );
        });
    },

    updateOrInsertBreadGradePrice: (state) => {
        console.log(CLASS_NAME.concat('updateOrInsertBreadGradePrice()'));

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_BREAD_GRADE_PRICE (MG_NO, B_NO, B_GRADE_PRICE)
                            VALUES (?, ?, ?)
                            ON DUPLICATE KEY UPDATE B_GRADE_PRICE = VALUES(B_GRADE_PRICE)`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result.affectedRows);
                }
            );
        });
    },

    deleteBreadGradePrice: (b_no) => {
        console.log(CLASS_NAME.concat('deleteBreadGradePrice()'));

        return new Promise((resolve, reject) => {
            let sql = `DELETE FROM TBL_BREAD_GRADE_PRICE WHERE B_NO = ?`;

            DB.query(
                sql,
                [b_no],
                (err, result) =>{
                    if (err)
                        return reject(err);

                    else
                        return resolve(result.affectedRows);
                }
            );
        });
    },
    qnaList: () => {
        console.log(CLASS_NAME.concat('qnaList()'));
    
        return new Promise((resolve, reject) => {
            let sql = `
                SELECT Q.Q_NO, Q.Q_CONTENT, Q.Q_DATE, Q.Q_STATUS, 
                       M.M_NICKNAME AS WRITER, B.B_NAME AS PRODUCT_NAME, B.B_IMG_NAME1 AS PRODUCT_INFO
                FROM TBL_QNA Q
                JOIN TBL_MEMBER M ON Q.M_NO = M.M_NO
                JOIN TBL_BREAD B ON Q.B_NO = B.B_NO
                ORDER BY Q.Q_DATE DESC
            `;
            DB.query(sql, (err, result) => {
                if (err) return reject(err);
                else return resolve(result);
            });
        });
    },

    updateAnswer: (qnaId, answerContent) => {
        console.log('Updating answer for QNA ID:', qnaId);

        return new Promise((resolve, reject) => {
            const sql = `
                UPDATE TBL_QNA 
                SET A_CONTENT = ?, Q_STATUS = 1, A_DATE = NOW()
                WHERE Q_NO = ?
            `;
            DB.query(sql, [answerContent, qnaId], (err, result) => {
                if (err) return reject(err);
                else return resolve(result);
            });
        });
    },

    fetchOrderList: (callback) => {
        const query = `
            SELECT o.ORDER_NO, o.ORDER_DATE, o.ORDER_ID, o.RECIPIENT, o.PHONE, o.ADDRESS, o.ZIPCODE, 
                   o.DELIVERY_MESSAGE, o.ORDER_AMOUNT, m.M_ID, oi.ORDER_ITEM_NO, oi.QUANTITY, oi.PRICE, oi.ORDER_STATUS,
                   b.B_NAME, b.B_IMG_NAME1
            FROM TBL_ORDER o
            JOIN TBL_MEMBER m ON o.M_NO = m.M_NO
            JOIN TBL_ORDER_ITEMS oi ON o.ORDER_NO = oi.ORDER_NO
            JOIN TBL_BREAD b ON oi.B_NO = b.B_NO
            ORDER BY o.ORDER_DATE DESC
        `;
    
        DB.query(query, (error, rows) => {
            if (error) {
                console.error('Database query error in fetchOrderList:', error);
                callback(error, null);
            } else {
                callback(null, rows);
            }
        });
    },
    

    updateOrderStatus: (orderItemNos, newStatus) => {
        return new Promise((resolve, reject) => {
            const sql = `UPDATE TBL_ORDER_ITEMS 
                         SET ORDER_STATUS = ? 
                         WHERE ORDER_ITEM_NO IN (?)`;  // `IN` 절을 사용하여 여러 개의 주문 항목 번호 처리
            
            console.log('실행할 SQL:', sql, '값:', newStatus, orderItemNos); // 디버깅 로그
    
            DB.query(sql, [newStatus, orderItemNos], (err, result) => {
                if (err) {
                    console.error('데이터베이스 오류:', err);
                    return reject(err);
                }
                console.log('SQL 결과:', result); // SQL 결과 확인
                resolve({
                    success: result.affectedRows > 0,
                    changed: result.changedRows > 0
                });
            });
        });
    },

    fetchOrderListForExcel: (status, orderItemNos) => {
        console.log(CLASS_NAME.concat('fetchOrderListForExcel()'));
    
        return new Promise((resolve, reject) => {
            let sql = `
                SELECT 
                    o.ORDER_ID, 
                    o.ORDER_DATE, 
                    oi.ORDER_STATUS, 
                    o.RECIPIENT,
                    o.ADDRESS,
                    o.ZIPCODE,
                    oi.PRICE, 
                    oi.QUANTITY, 
                    b.B_NAME,
                    o.PHONE,
                    m.M_ID
                FROM TBL_ORDER o
                JOIN TBL_ORDER_ITEMS oi ON o.ORDER_NO = oi.ORDER_NO
                JOIN TBL_BREAD b ON oi.B_NO = b.B_NO
                JOIN TBL_MEMBER m ON o.M_NO = m.M_NO
                WHERE 1=1
            `;
    
            if (status && status !== '전체') {
                sql += ` AND oi.ORDER_STATUS = ${status}`;
            }
    
            if (orderItemNos.length > 0) {
                sql += ` AND oi.ORDER_ITEM_NO IN (${orderItemNos.join(',')})`;
            }
    
            sql += ' ORDER BY o.ORDER_DATE DESC';
    
            DB.query(sql, (err, result) => {
                if (err) {
                    console.error(CLASS_NAME.concat('fetchOrderListForExcel() error: ', err));
                    return reject(err);
                }
                resolve(result);
            });
        });
    },
    
    
    getProdStatusCount: () => {
        console.log(CLASS_NAME.concat('getProdStatusCount()'));
        return new Promise((resolve, reject) => {
            let sql = `
                SELECT BS_NO, COUNT(*) AS count
                FROM TBL_BREAD
                WHERE BS_NO IN (1, 2, 3)
                GROUP BY BS_NO
            `;

            DB.query(
                sql,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result);
                });

        });
    },

    selectBreadByBsNo: (state) => {
        console.log(CLASS_NAME.concat('selectBreadByBsNo()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BREAD WHERE BS_NO = ? LIMIT ? OFFSET ?`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result);
                }
            );
        });
    },

    selectBreadCountByBsNo: (bs_no) => {
        console.log(CLASS_NAME.concat('selectBreadCountByBsNo()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT COUNT(*) as totalCount FROM TBL_BREAD WHERE BS_NO = ?`

            DB.query(
                sql,
                [bs_no],
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result[0].totalCount);
                }
            )
        })
    },

    selectBreadByBName: (b_name) => {
        console.log(CLASS_NAME.concat('selectBreadByBName'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BREAD WHERE B_NAME LIKE ?`;

            DB.query(
                sql,
                [b_name],
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result);
                }
            );
        });
    },

    selectAllBread: () => {
        console.log(CLASS_NAME.concat('selectAllBread()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT B_NO, B_NAME, B_PRICE, B_WEIGHT, B_ORIGIN, AL_NO, B_LIMIT_SALES_COUNT, B_CATEGORY, B_REG_DATE, B_MOD_DATE, B_POINT, BS_NO, B_TOTAL_SALES_QUANTITY, B_INVENTORY FROM TBL_BREAD`;

            DB.query(
                sql,
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result);
                }
            );
        });
    }


}

module.exports = productDao;