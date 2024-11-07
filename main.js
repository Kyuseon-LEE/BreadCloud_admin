const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const main = express();
const homeRouter = require('./routes/homeRouter');
const memberRouter = require('./routes/memberRouter');
const productRouter = require('./routes/prodcutRouter');
const chatRouter = require('./routes/chatRouter');
const boardRouter = require('./routes/boardRouter');
const notionRouter = require('./routes/notionRouter');
const session = require("express-session");
const Memorystore = require('memorystore')(session);
const compression = require('compression');
const { passportConfigure, passport } = require('./config/passportConfigure');
const cors = require('cors');
const http = require('http'); 
const { Server } = require('socket.io');
const ioClient = require('socket.io-client');

// Session 설정
const maxAge = 1000 * 60 * 30;
const sessionObj = {
  secret: 'green!@#$%^',
  resave: false,
  saveUninitialized: true,
  store: new Memorystore({ checkPeriod: maxAge }),
  cookie: {
    maxAge: maxAge,
  }
};

// View Engine 설정
main.set('views', path.join(__dirname, 'views'));
main.set('view engine', 'ejs');

main.use(session(sessionObj));
passportConfigure(main);
main.use(express.json());
main.use(express.urlencoded({ extended: false }));
main.use(cookieParser());
main.use(compression());
main.use(express.static(path.join(__dirname, 'public')));
main.use('/', homeRouter);
main.use('/member', memberRouter);
main.use('/product', productRouter);
main.use('/chat', chatRouter);
main.use('/board', boardRouter);
main.use('/notion', notionRouter);

// Express 서버 설정
const server = http.createServer(main);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:3001"], // 두 클라이언트 포트 허용
    methods: ['GET', 'POST'],
    credentials: true,
  }
});

// 관리자 서버가 4000번 소켓 서버에 연결
const adminSocket = ioClient("http://localhost:4000");  

// 관리자 서버가 메시지를 수신하고 이를 다른 클라이언트로 전송
adminSocket.on('chat message', (msg) => {
  console.log("유저 메시지 수신:", msg);
  io.emit('chat message', msg); // 3001번 클라이언트에 브로드캐스트
});

// 메시지 전송
main.post('/sendMessage', (req, res) => {
  const message = req.body.message;
  console.log('관리자 메시지:', message);
  adminSocket.emit('chat message', message); // 4000번 포트로 메시지 전송
  res.send('Message sent to user');
});

// 3001번에서 관리자 서버 실행
server.listen(3001, () => {
  console.log('관리자 서버가 포트 3001에서 실행 중입니다.');
});
