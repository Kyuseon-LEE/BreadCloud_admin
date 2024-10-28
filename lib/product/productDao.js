const CLASS_NAME = '[productDao]';
const statusConfig = require('../../config/statusConfig');
const DB = require('../db/db');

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
    }
}

module.exports = productDao;