const chatDao = require('./chatDao');

const chatService = {
    chatHome: (req, res) => res.render('chat/chat'),

    getChatRooms: (req, res) => {
        console.log("[chatService]getChatRooms()");
        chatDao.getChatRooms(req, res);
    },

    renderChatRoom: (req, res) => {
        console.log("[chatRoom rendering]");
        res.render('chat/chatRoom');
    },
    
    saveMessage : (req, res) => {
        console.log("[chatService] saveMessage");
        chatDao.saveMessage(req, res);
    },





}

module.exports = chatService;