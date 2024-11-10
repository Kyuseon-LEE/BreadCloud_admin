const DB = require('../db/db');

const chatDao = {
    getChatRooms : (req, res) => {
        console.log("[chatDao]getChatRooms()");

        let sql = `SELECT * FROM TBL_CHAT_ROOM`;
        DB.query(sql, (err, list) => {
            if(err) {
                console.log("Dao에서 문제가 발생했습니다.")
                res.status(500).render('Dao에서 문제가 발생했습니다.')
            } else {
                console.log("전체 채팅방을 가져오는데 성공적입니다.")
                console.log("chatRoom", list);
                res.json({list});
            }
        })
    },

saveMessage: (req, res) => {
        console.log("[chatDao] saveMessage");

        // req.body에서 일반 텍스트 데이터 추출
        let message = req.body.message;
        let chatRoomId = req.body.chatRoomId;
        let adminId = req.user;

        // req.file에서 파일 데이터 추출
        let imageFile = req.file ? req.file.filename : null; // 파일이 있으면 파일명, 없으면 null

        let sql = `INSERT INTO TBL_CHAT (A_ID, M_ID, CHAT_MESSAGE, CHAT_IMG_URL, CH_ROOM_ID) VALUES (?, ?, ?, ?, ?)`;
        let status = [adminId, chatRoomId, message, imageFile, chatRoomId];

        DB.query(sql, status, (err, result) => {
            if (err) {
                console.log("채팅방 생성에 오류가 발생했습니다.", err);
                return res.status(500).send({err : '채팅방 생성에 오류가 발생했습니다.'});
            } else {
                res.status(200).json({ message, imageFile });
            }
        });
    }
};

module.exports = chatDao;