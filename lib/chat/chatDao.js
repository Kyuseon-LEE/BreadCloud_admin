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


    deleteRooms: async (req, res) => {
        try {
            console.log("----->", req.body);
    
            // 트랜잭션 시작
            await new Promise((resolve, reject) => {
                DB.query('START TRANSACTION;', (err, result) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(result);
                        console.log("1");
                    }
                });
            });
    
            // TBL_CHAT 테이블에서 해당 CH_ROOM_ID로 채팅 메시지 삭제
            await new Promise((resolve, reject) => {
                DB.query('DELETE FROM TBL_CHAT WHERE CH_ROOM_ID = ?', [req.body.CH_ROOM_ID], (err, result) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(result);
                        console.log("2");
                    }
                });
            });
    
            // TBL_CHAT_ROOM 테이블에서 해당 CH_ROOM_ID로 채팅방 삭제
            await new Promise((resolve, reject) => {
                DB.query('DELETE FROM TBL_CHAT_ROOM WHERE CH_ROOM_ID = ?', [req.body.CH_ROOM_ID], (err, result) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(result);
                        console.log("3");
                    }
                });
            });
    
            // 트랜잭션 커밋
            await new Promise((resolve, reject) => {
                DB.query('COMMIT;', (err, result) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(result);
                        console.log("4");
                    }
                });
            });
    
            console.log("성공적으로 안읽은 메시지 삭제 및 채팅방 삭제!");
            // 리다이렉트
            return res.status(200).json();
            
        } catch (err) {
            console.log("오류 발생", err);
            // 오류 발생 시 롤백
            await new Promise((resolve, reject) => {
                DB.query('ROLLBACK;', (rollbackErr, result) => {
                    if (rollbackErr) {
                        console.log("롤백 중 오류 발생", rollbackErr);
                        reject(rollbackErr);
                    } else {
                        console.log("롤백 완료");
                        resolve(result);
                    }
                });
            });
    
            // 오류가 발생하면 클라이언트에 오류 메시지를 반환
            return res.status(500).send({ err: '처리 중 오류가 발생했습니다.' });
        }
    },
    checkCulomn : (req, res) => {
        let sql = `SELECT COUNT(*) AS COUNT FROM TBL_CHAT_ROOM`;
        DB.query(sql, (err, result) => {
            if(err) {
                res.status(500).send({err : '컬럼확인에 문제가 발생!'})
            } else {
                console.log("컬럼 없는거 확인!")
                res.status(200).json(result)
            }
        })
    },
    
    

};

module.exports = chatDao;