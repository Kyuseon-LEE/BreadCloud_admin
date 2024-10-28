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
    },

    selectAdminStatus: () => {
        console.log(CLASS_NAME.concat('selectAdminStatus()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN_STATUS`;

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
    },

    selectAdminCount: () => {
        console.log(CLASS_NAME.concat('selectAdminCount()'));
        return new Promise((resolve, reject) => {
            let sql = 'SELECT COUNT(*) AS totalCount FROM TBL_ADMIN';

            DB.query(
                sql,
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result[0].totalCount);
                }
            );
        });
    },

    selectAdminDataByOffset: (offset, rowsPerPage) => {
        console.log(CLASS_NAME.concat('selectAdminDataByOffset()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN LIMIT ?, ?`;

            DB.query(
                sql,
                [offset, rowsPerPage],
                (err, result) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(result);
            }
            );
        });
    },

    updateAdminPart: (state) => {
        console.log(CLASS_NAME.concat('updateAdminPart()'));
        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN SET A_PART = ? WHERE A_ID = ?`;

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

    updateAdminPosition: (state) => {
        console.log(CLASS_NAME.concat('updateAdminPosition()'));
        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN SET A_POSITION = ? WHERE A_ID = ?`;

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

    updateAdminStatus: (state) => {
        console.log(CLASS_NAME.concat('updateAdminStatus()'));
        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN SET AS_NO = ? WHERE A_ID = ?`;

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
}

module.exports = memberDao;