const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const main = express();
const homeRouter = require('./routes/homeRouter');
const memberRouter = require('./routes/memberRouter');
const productRouter = require('./routes/prodcutRouter');
const boardRouter = require('./routes/boardRouter');
const session = require("express-session");
const Memorystore = require('memorystore')(session);
const compression = require('compression');
const {passportConfigure, passport} = require('./config/passportConfigure');

// session
const maxAge = 1000 * 60 * 30;
const sessionObj = {
  secret: 'green!@#$%^',
  resave: false,
  saveUninitialized: true,
  store: new Memorystore({checkPeriod: maxAge}),
  cookie: {
    maxAge: maxAge,
  }
};

// view engine setup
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
main.use('/board', boardRouter);


//test
main.use('/uploads', express.static(path.join('c:\\bread\\upload')));

main.listen(3001, ()=> {
  console.log('Running ON PORT 3001');
});
