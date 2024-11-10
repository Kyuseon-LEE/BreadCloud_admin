const CLASS_NAME = '[boardDao]';
const DB = require('../db/db');
const boardDao = {
    insertNewBoard: (state) => {
        console.log(CLASS_NAME.concat('insertNewBoard()'));

        return new Promise((resolve, reject) => {
            let sql = `
            INSERT INTO 
                TBL_BOARD(
                          BD_TITLE, 
                          BD_BODY,
                          BD_PREFIX,
                          BD_ATTACH_FILE1_URL, 
                          BD_ATTACH_FILE2_URL)
                          VALUES (?, ?, ?, ?, ?)`;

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

    selectAllBoards: () => {
        console.log(CLASS_NAME.concat('selectAllBoards()'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BOARD`;

            DB.query(
                sql,
                (err, boards) => {
                    if (err)
                        return reject(err);

                    else
                        return resolve(boards);
                }
            );
        });
    },

    selectBoardByBdNo: (bd_no) => {
        console.log(CLASS_NAME.concat('selectBoardByBdNo'));

        return new Promise((resolve, reject) => {
            let sql = `SELECT * FROM TBL_BOARD WHERE BD_NO = ?`;

            DB.query(
                sql,
                bd_no,
                (err, board) => {
                    if (err)
                        return reject(err);
                    else
                        return resolve(board[0]);
                }
            );
        });
    },

    updateBoard:(state) => {
        console.log(CLASS_NAME.concat('updateBoard()'));

        return new Promise((resolve, reject) => {
            let sql = `UPDATE TBL_BOARD SET BD_TITLE = ?, BD_BODY = ?, BD_ATTACH_FILE1_URL = ?, BD_ATTACH_FILE2_URL = ?, BD_MOD_DATE = NOW() WHERE BD_NO = ?`;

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

module.exports = boardDao;