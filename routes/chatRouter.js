const router = require('express').Router();
const chatService = require('../lib/chat/chatService.js');
const {CHAT_IMG_UPLOAD} = require('../middlewares/uploads');

router.get('/chat', (req, res) => {
    chatService.chatHome(req, res);
});
router.post('/getChatRooms', (req, res) => {
    chatService.getChatRooms(req, res);
})
router.get('/chatRoom', (req, res) => {
    chatService.renderChatRoom(req ,res);
}),
router.post('/saveMessage',  CHAT_IMG_UPLOAD(), chatService.saveMessage);  
router.post('/getPastMessage', CHAT_IMG_UPLOAD(), chatService.getPastMessage);
router.post('/getUnreadCount',(req, res) => {
    chatService.getUnreadCount(req, res);
})
router.post('/updateUnreadCount', (req, res) => {
    chatService.updateUnreadCount(req, res);
})
router.post('/deleteRooms', (req, res) => {
    chatService.deleteRooms(req, res);
})
router.post('/checkCulomn', (req, res) => {
    chatService.checkCulomn(req, res);
})


module.exports = router;