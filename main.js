const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const main = express();
const homeRouter = require('./routes/homeRouter');
const memberRouter = require('./routes/memberRouter');
const productRouter = require('./routes/prodcutRouter');
const chatRouter = require('./routes/chatRouter');
const notionRouter = require('./routes/notionRouter');
const announcementRouter = require('./routes/announcementRouter');
const saleRouter = require('./routes/saleRouter');
const PDFDocument = require('pdfkit');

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
  name: 'admin',
  secret: 'green!@#$%^1',
  resave: false,
  saveUninitialized: true,
  store: new Memorystore({ checkPeriod: maxAge }),
  cookie: {
    maxAge: maxAge,
    secure: false 
  }
};

main.use(session(sessionObj));
passportConfigure(main);

main.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.render('member/login');
  }
  next();
}

// View Engine 설정
main.set('views', path.join(__dirname, 'views'));
main.set('view engine', 'ejs');
main.use(express.json());
main.use(express.urlencoded({ extended: false }));
main.use(cookieParser());
main.use(compression());
main.use(express.static(path.join(__dirname, 'public')));


main.use('/', homeRouter);
main.use('/member', memberRouter);
main.use('/product', productRouter);
main.use('/chat', chatRouter);
main.use('/notion', notionRouter);
main.use('/announcement', announcementRouter);
main.use('/sale', saleRouter);
main.use(requireAuth);
// Express 서버 설정
const server = http.createServer(main);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:3001"],
    methods: ['GET', 'POST'],
    transports: ['websocket'],
  }
});

// 3001번에서 관리자 서버 실행
server.listen(3001, () => {
  console.log('관리자 서버가 포트 3001에서 실행 중입니다.');
});
