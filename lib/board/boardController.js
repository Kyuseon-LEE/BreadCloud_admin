const boardService = require('./boardService');
const CLASS_NAME = '[boardController]';
const boardController = {

    // 공지사항 리스트
    list: (req, res) => {
        console.log(CLASS_NAME.concat('list()'));

        res.render('board/list');
    },

    // 공지사항 등록
    write: (req, res) => {
        console.log(CLASS_NAME.concat('write()'));

        res.render('board/write');
    },


    // 공지사항 등록 처리
    writeConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('writeConfirm()'));

         let result = await boardService.writeConfirm(req);

        if (result > 0)
            res.render('board/write_success');

        else
            res.render('board/write_fail');

    },

    getBoards: (req, res) => {
        console.log(CLASS_NAME.concat('getBoard()'));

        boardService.getBoards()
            .then(result => {
                res.json({boards: result});

            })
            .catch(err => {
                console.log(err);
                res.json({message: 'DB_ERROR'});

            });

    },

    detail: (req, res) => {
        console.log(CLASS_NAME.concat('detail()'));

        boardService.getBoardDetail(req)
            .then(result => {
                res.render('board/detail', {board: result});

            })
            .catch(err => {
                console.log(err);
                res.render('error/error');

            });
    },

    modify: (req, res) => {
        console.log(CLASS_NAME.concat('modify()'));

        boardService.getBoardDetail(req)
            .then(result => {
                res.render('board/modify', {board: result})

            })
            .catch(err => {
                console.log(err);
                res.render('error/error');

            });
    },

    modifyConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('modifyConfirm()'));

        let result = await boardService.modifyConfirm(req);

        if (result > 0)
            res.render('board/modify_success');

        else
            res.render('board/modify_fail');

    }
}

module.exports = boardController;