const boardDao = require('./boardDao');
const statusConfig = require("../../config/statusConfig");
const CLASS_NAME = '[boardService]';
const boardService = {
    writeConfirm: async (req) => {
        console.log(CLASS_NAME.concat('writeConfirm()'));

        let post = req.body
        let state = [
            post.bd_title,
            post.bd_body,
            post.bd_prefix,
            req.filePaths[0] ? req.filePaths[0] : null,
            req.filePaths[1] ? req.filePaths[1] : null
        ];
        console.log('state ==>', state);

        try {
            return await boardDao.insertNewBoard(state);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }

    },

    getBoards: async () => {
        console.log(CLASS_NAME.concat('getBoards()'));

        try {
            return await boardDao.selectAllBoards();

        } catch (err) {
            return statusConfig.DB_ERROR;

        }

    },

    getBoardDetail: async (req) => {
        console.log(CLASS_NAME.concat('getBoardDetail()'));

        let bd_no = [req.query.bd_no];
        try {
            return await boardDao.selectBoardByBdNo(bd_no);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }
    },

    modifyConfirm: async (req) => {
        console.log(CLASS_NAME.concat('modifyConfirm()'));

        let post = req.body
        let state = [
            post.bd_title,
            post.bd_body,
            req.filePaths[0] ? req.filePaths[0] : null,
            req.filePaths[1] ? req.filePaths[1] : null,
            post.bd_no,
        ];
        console.log('state ==>', state);

        try {
            return await boardDao.updateBoard(state);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }

    }
}

module.exports = boardService;