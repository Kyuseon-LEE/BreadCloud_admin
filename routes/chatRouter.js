const router = require('express').Router();
const req = require('express/lib/request');
const chatService = require('../lib/chat/chatService.js');
const upload = require('../lib/chat/imgService.js');

router.get('/chat', (req, res) => {
    chatService.chatHome(req, res);
});
router.post('/getChatRooms', (req, res) => {
    chatService.getChatRooms(req, res);
})
router.get('/chatRoom', (req, res) => {
    chatService.renderChatRoom(req ,res);
}),
router.post('/saveMessage', upload.single('imageFile'), (req, res) => {
    chatService.saveMessage(req, res);
})


module.exports = router;