const DB = require('../db/db');


const chatDao = {
    getChatRooms : (req, res) => {
        console.log("[chatDao]getChatRooms()");

        let sql = `SELECT * FROM TBL_CHAT_ROOM ORDER BY CH_REG_DATE DESC`;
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
        let not_read = 0;
        let message = req.body.message;
        let chatRoomId = req.body.chatRoomId;
        let a_id = req.user.A_ID;

        // req.file에서 파일 데이터 추출
        let imageUrl = req.filePath ? req.filePath : null; // 파일이 있으면 파일명, 없으면 null
        console.log("imageUrl", imageUrl);

        let sql = `INSERT INTO TBL_CHAT (A_ID, M_ID, CHAT_MESSAGE, CHAT_IMG_URL,CHAT_IS_READ, CH_ROOM_ID) VALUES (?, ?, ?, ?, ?, ?)`;
        let status = [a_id, chatRoomId, message, imageUrl, not_read, chatRoomId];

        DB.query(sql, status, (err, result) => {
            if (err) {
                console.log("채팅방 생성에 오류가 발생했습니다.", err);
                return res.status(500).send({err : '채팅방 생성에 오류가 발생했습니다.'});
            } else {
                console.log("이미지서버-->", result);
                res.status(200).json({ message, imageUrl, a_id : a_id });
            }
        });
    },

    getPastMessage: (req, res) => {
        let m_id = req.body.chatRoomId;
        console.log("chatRoomId---->", m_id);

        let sql  = `SELECT * FROM TBL_CHAT WHERE M_ID = ?`;
        DB.query(sql,[m_id], (err, pastMessage) => {
            if(err) {
                console.log("과거 메시지 들고오기 실패!");
                return res.status(500).send({err : '채팅방 생성에 오류가 발생했습니다.'});
            } else {
                res.status(200).json({ pastMessage })
            }
        })
    },

    getUnreadCount: (req, res) => {
        let m_id = req.body.chatRoomId;
        console.log("m_id---->", m_id);
        
        if (!m_id) {
            return res.status(400).send({ err: 'chatRoomId가 전달되지 않았습니다.' });
        }
    
        // SQL 쿼리 수정: `count` 결과를 직접적으로 반환하도록
        let sql = `SELECT COUNT(*) AS unreadCount 
                    FROM TBL_CHAT 
                    WHERE m_id = ? 
                    AND CHAT_IS_READ = 0 
                    AND A_ID IS NULL;`;
    
        DB.query(sql, m_id, (err, result) => {
            if (err) {
                return res.status(500).send({ err: '읽지 않은 메시지 개수 조회 실패.', details: err });
            }
    
            // 결과가 없으면 0을 반환하고, 있으면 그 값을 반환
            if (!result || result.length === 0 || result[0].unreadCount === undefined) {
                return res.status(200).json({ unreadCount: 0 });
            }
    
            // 성공적으로 unreadCount 값을 반환
            const unreadCount = result[0].unreadCount;
            console.log("Unread Count: ", unreadCount);
            return res.status(200).json({ unreadCount });
        });
    },
    updateUnreadCount: (req, res) => {
        let m_id = req.body.chatRoomId; // 사용자 ID (M_ID)
        let chatRoomId = req.body.chatRoomId; // 채팅방 ID (CHAT_ROOM_ID)
        
        let sql = `UPDATE TBL_CHAT SET CHAT_IS_READ = 1 WHERE M_ID = ?`;
    
        // 쿼리 실행
        DB.query(sql, [m_id, chatRoomId], (err, result) => {
            if (err) {
                console.log("안읽은 메시지 업데이트 실패!", err);
                return res.status(500).send({ err: '안읽은 메시지 업데이트에 오류가 발생했습니다.' });
            } else {
                console.log("성공적으로 안읽은 메시지 업데이트 했습니다.");
                res.status(200).json({ result });
            }
        });
    },
    


    deleteRooms: (req, res) => {
        let sql1 = `
        DELETE TBL_CHAT, TBL_CHAT_ROOM
        FROM TBL_CHAT
        JOIN TBL_CHAT_ROOM ON TBL_CHAT.CH_ROOM_ID = TBL_CHAT_ROOM.CH_ROOM_ID
        WHERE TBL_CHAT.CH_ROOM_ID IN (?);
    `;
    
    let sql2 = `
        DELETE FROM TBL_CHAT_ROOM
        WHERE CH_ROOM_ID IN (?) AND CH_ROOM_ID NOT IN (SELECT CH_ROOM_ID FROM TBL_CHAT);
    `;
    
    let status = req.body;  // 예를 들어 ['kwon', 'gildong']
    
    // 첫 번째 쿼리 실행
    DB.query(sql1, [status], (err, result) => {
        if (err) {
            console.log('err', err);
        } else {
            // 첫 번째 쿼리가 완료된 후 두 번째 쿼리 실행
            DB.query(sql2, [status], (err, result) => {
                if (err) {
                    console.log('err', err);
                } else {
                    res.status(200).json(result);
                }
            });
        }
    });
    
    },

    saveRoomColor : (req, res) => {
        let id = req.body.roomId;
        let color = req.body.color;
        console.log("CH_ROOM_COLOR", id)
        console.log("CH_ROOM_ID", color)
        let status = [color, id]
        let sql = `UPDATE TBL_CHAT_ROOM SET CH_ROOM_COLOR =? WHERE CH_ROOM_ID = ?`;
        
        DB.query(sql, status, (err, result) => {
            if (err) {
                console.log("색깔 업데이트 실패", err);
                res.status(500).json({ message: "색깔 업데이트 실패", error: err });
            } else {
                console.log("색깔 업데이트 성공", result);
                res.status(200).json({ message: "색깔 업데이트 성공", result: result });
            }
        });
        
    },

    getRoomColor : (req, res) => {
        let CH_ROOM_ID = req.body.roomId;
        console.log("###확인###", req.body);
        console.log("CH_ROOM_ID", CH_ROOM_ID);
        const sql = 'SELECT CH_ROOM_COLOR FROM TBL_CHAT_ROOM WHERE CH_ROOM_ID = ?';
        DB.query(sql, [CH_ROOM_ID], (err, color) => {
            if(err) {
                console.log("err",err);
            } else {
                console.log("result----->", color);
                res.status(200).json(color);
            }
        })
    },
    updateRoomColorAgain : (req, res) => {
        let id = req.body.chatRoomId;
        let color = req.body.color;
        console.log("CH_ROOM_COLOR", id)
        console.log("CH_ROOM_ID", color)
        let status = [color, id]
        let sql = `UPDATE TBL_CHAT_ROOM SET CH_ROOM_COLOR =? WHERE CH_ROOM_ID = ?`;
        
        DB.query(sql, status, (err, result) => {
            if (err) {
                console.log("색깔 업데이트 실패", err);
                res.status(500).json({ message: "색깔 업데이트 실패", error: err });
            } else {
                console.log("색깔 업데이트 성공", result);
                res.status(200).json({ message: "색깔 업데이트 성공", result: result });
            }
        });
        
    },
    
    

};

module.exports = chatDao;