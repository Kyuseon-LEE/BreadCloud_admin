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

    selectMemberGrade: () => {
        console.log(CLASS_NAME.concat('selectMemberGrade()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_MEMBER_GRADE`;

            DB.query(
                sql,
                (err, grades) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(grades);
                }
            );
        });
    },

    insertNewMemberGrade: (state) => {
        console.log(CLASS_NAME.concat('insertNewMemberGrade()'));

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_MEMBER_GRADE(MG_NAME, MG_MIN_PAYMENT, MG_MAX_PAYMENT) VALUES(?, ?, ?)`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        resolve(result.affectedRows);
                }
            );

        });
    },

    selectMemberGradeByMgNo: (mg_no) => {
        console.log(CLASS_NAME.concat('selectMemberGradeByMgNo()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_MEMBER_GRADE WHERE MG_NO = ?`;

            DB.query(
                sql,
                mg_no,
                (err, grade) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(grade[0]);
                }
            );
        });
    },

    updateMemberGrade: (state) => {
        console.log(CLASS_NAME.concat('updateMemberGrade()'));

        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_MEMBER_GRADE SET MG_NAME = ?, MG_MIN_PAYMENT = ?, MG_MAX_PAYMENT = ? WHERE MG_NO = ?`;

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

    deleteMemberGradeByMgNo: (state) => {
        console.log(CLASS_NAME.concat('deleteMemberGradeByMgNo()'));

        return new Promise((resolve, reject) => {
            let sql = `DELETE FROM TBL_MEMBER_GRADE WHERE MG_NO = ?`;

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
    selectAllUserCount: () => {
        console.log(CLASS_NAME.concat('selectAllUserCount()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT COUNT(*) as totalCount FROM TBL_MEMBER`;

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

    selectAllUser: (pageSize, offset) => {
        console.log(CLASS_NAME.concat('selectAllUser()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_MEMBER LIMIT ${pageSize} OFFSET ${offset}`;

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

    selectMemberGradeCount: () => {
        console.log(CLASS_NAME.concat('selectMemberGradeCount()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT MG_NO, COUNT(*) AS count FROM TBL_MEMBER WHERE MG_NO IN (1, 2, 3, 4, 5) GROUP BY MG_NO;`;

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

    selectAdminPartInfo: () => {
        console.log(CLASS_NAME.concat('selectAdminPartInfo()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT A_PART, COUNT(*) AS PART_COUNT FROM TBL_ADMIN WHERE A_PART BETWEEN 1 AND 10 GROUP BY A_PART ORDER BY A_PART`;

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

    insertNewAdminPart: (state) => {
        console.log(CLASS_NAME.concat('insertNewAdminPart()'));

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES(?)`;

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

    selectAdminPartByPartNo: (state) => {
        console.log(CLASS_NAME.concat('selectAdminPartByPartNo()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN_PART WHERE PART_NO = ?`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result[0]);
                }
            );
        });
    },

    updateAdminPartTable: (state) => {
        console.log(CLASS_NAME.concat('updateAdminPartTable()'));

        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN_PART SET PART_NAME = ?, PART_MOD_DATE = NOW() WHERE PART_NO = ?`;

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

    deleteAdminPart: (state) => {
        console.log(CLASS_NAME.concat('deleteAdminPart()'));

        return new Promise((resolve, reject) => {
            let sql = `DELETE FROM TBL_ADMIN_PART WHERE PART_NO = ?`;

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

    insertNewAdminPosition: (state) => {
        console.log(CLASS_NAME.concat('insertNewAdminPosition()'));

        return new Promise((resolve, reject) => {
            let sql = `INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES(?)`;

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

    selectAdminPositionByPositionNo: (state) => {
        console.log(CLASS_NAME.concat('selectAdminPositionByPositionNo()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN_POSITION WHERE POSITION_NO = ?`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result[0]);
                }
            );
        });
    },
    updateAdminPositionTable: (state) => {
        console.log(CLASS_NAME.concat('updateAdminPositionTable()'));

        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN_POSITION SET POSITION_NAME = ?, POSITION_MOD_DATE = NOW() WHERE POSITION_NO = ?`;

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
    deleteAdminPosition: (state) => {
        console.log(CLASS_NAME.concat('deleteAdminPosition()'));
        return new Promise((resolve, reject) => {
        let sql = `DELETE FROM TBL_ADMIN_POSITION WHERE POSITION_NO = ?`;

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

    selectAdminPartByAno: (state) => {
        console.log(CLASS_NAME.concat('selectAdminPartByAno()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_ADMIN WHERE A_NO = ?`;

            DB.query(
                sql,
                state,
                (err, result) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(result[0]);
                }
            );
        });
    },
    updateAdmin: (state) => {
        console.log(CLASS_NAME.concat('updateAdmin()'));
        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN SET A_PHONE = ?, A_MAIL = ?, A_PART = ?, A_POSITION = ? WHERE A_NO = ?`;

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
    deleteUserByMno: (state) => {
        console.log(CLASS_NAME.concat('deleteUserByMno()'));

        return new Promise((resolve, reject) => {
            let sql = `DELETE FROM TBL_MEMBER WHERE M_NO = ?`;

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
    selectMemberRegDate: () => {
        console.log(CLASS_NAME.concat('selectMemberRegDate()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT
                           COUNT(*) AS total_users,
                           SUM(CASE WHEN M_REG_DATE >= DATE_SUB(CURDATE(), INTERVAL 7 DAY) THEN 1 ELSE 0 END) AS last_7_days_users,
                           SUM(CASE WHEN M_REG_DATE >= DATE_SUB(CURDATE(), INTERVAL 30 DAY) THEN 1 ELSE 0 END) AS last_30_days_users
                       FROM
                           TBL_MEMBER;`;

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

    selectMemberAgeAndGender: () => {
        console.log(CLASS_NAME.concat('selectMemberAgeAndGender()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT M_AGE, COALESCE(M_GENDER, '미지정') AS M_GENDER, COUNT(*) AS user_count FROM TBL_MEMBER GROUP BY M_AGE, M_GENDER ORDER BY M_AGE, M_GENDER`;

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

    updateAdminPassword: (state) => {
        console.log(CLASS_NAME.concat('updateAdminPassword()'));

        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_ADMIN SET A_PW = ? WHERE A_NO = ?`;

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

    updateMemberGradeByMno: (state) => {
        console.log(CLASS_NAME.concat('updateMemberGradeByMno()'));

        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_MEMBER SET MG_NO = ?, M_MOD_DATE = NOW() WHERE M_NO = ?`;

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

    deleteAdminByAno: (state) => {
        console.log(CLASS_NAME.concat('deleteAdminByAno()'));

        return new Promise((resolve, reject) => {
            let sql = `DELETE FROM TBL_ADMIN WHERE A_NO = ?`;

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