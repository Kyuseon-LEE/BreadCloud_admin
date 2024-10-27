const CLASS_NAME = '[memberDao]';
const DB = require('../db/db');

const memberDao = {
    selectAdminPart: () => {
        console.log(CLASS_NAME.concat('selectAdminPart'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN_PART`;

            DB.query(
                sql,
                (err, results) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(results);
                }
            );
        });
    },

    selectAdminPosition: () => {
        console.log(CLASS_NAME.concat('selectAdminPosition'));
        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN_POSITION`;

            DB.query(
                sql,
                (err, results) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(results);
                }
            );
        });
    },

    adminDuplicateCheck: (state) => {
        console.log(CLASS_NAME.concat('adminDuplicateCheck()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT COUNT(*) AS count FROM TBL_ADMIN WHERE A_ID = ?`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result[0].count > 0);
                }
            );
        });
    },

    insertNewAdmin: (state) => {
        console.log(CLASS_NAME.concat('insertNewAdmin()'));

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_ADMIN(A_ID, A_PW, A_PHONE, A_MAIL, A_PART, A_POSITION) 
                            VALUES (?, ?, ?, ?, ?, ?)`;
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
    }
}

module.exports = memberDao;