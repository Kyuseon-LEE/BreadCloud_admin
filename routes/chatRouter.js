const router = require('express').Router();
const req = require('express/lib/request');
const chatService = require('../lib/chat/chatService.js');

router.get('/chat', (req, res) => {
    chatService.chatHome(req, res);
});

module.exports = router;