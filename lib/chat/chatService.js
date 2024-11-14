const chatDao = require('./chatDao');

const chatService = {
    chatHome: (req, res) => res.render('chat/chat', {loginedMember : req.user}),

    getChatRooms: (req, res) => {
        console.log("[chatService]getChatRooms()");
        chatDao.getChatRooms(req, res);
    },
    renderChatRoom: (req, res) => {
        console.log("[chatRoom rendering]");
        res.render('chat/chatRoom', {loginedMember : req.user});
    },   
    saveMessage : (req, res) => {
        console.log("[chatService] saveMessage");
        let filePath = req.filePath;
        console.log('filePath',filePath);
        
        chatDao.saveMessage(req, res);
    },
    getPastMessage : (req, res) => {
        console.log("[chatService] getPastMessage()");
        let filePath = req.filePath;
        console.log('filePath',filePath);
        
        chatDao.getPastMessage(req, res);
    },
    getUnreadCount: (req, res) => {
        console.log("[chatService] getUnreadCount");
        chatDao.getUnreadCount(req, res);
    },
    updateUnreadCount: (req, res) => {
        chatDao.updateUnreadCount(req, res);
    },
    deleteRooms : (req, res) => {
        chatDao.deleteRooms(req ,res);
    },
    checkCulomn : (req, res) => {
        chatDao.checkCulomn(req ,res);
    },
    saveRoomColor : (req, res) => {
        chatDao.saveRoomColor(req, res);
    },
    getRoomColor : (req, res) => {
        chatDao.getRoomColor(req, res);
    },
    updateRoomColorAgain : (req, res)=> {
        chatDao.updateRoomColorAgain(req, res);
    }


    
}

module.exports = chatService;