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
                  (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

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
    }
}

module.exports = productDao;