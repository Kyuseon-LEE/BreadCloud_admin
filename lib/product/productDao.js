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
        });
    },

    insertNewBread: (state) => {
        console.log(CLASS_NAME.concat('insertNewBread'))

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_BREAD(
                      B_NAME,
                      B_PRICE,
                      B_CATEGORY,
                      AL_NO,
                      B_WEIGHT,
                      B_USED_LIMIT,
                      B_MADE_DATE,
                      SM_NO,
                      B_ORIGIN,
                      B_LIMIT_SALES_COUNT,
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
                        return resolve(result.affectedRows);
                }
            );
        });


    },

    selectAllBread: () => {
        console.log(CLASS_NAME.concat('selectAllBread()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BREAD`;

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

    }
}

module.exports = productDao;