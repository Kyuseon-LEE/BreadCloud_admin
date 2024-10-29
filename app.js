const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const app = express();
const homeRouter = require('./routes/homeRouter');
const memberRouter = require('./routes/memberRouter');
const productRouter = require('./routes/prodcutRouter');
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
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(session(sessionObj));
passportConfigure(app);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(compression());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', homeRouter);
app.use('/member', memberRouter);
app.use('/product', productRouter);


//test
app.use('/uploads', express.static(path.join('c:\\bread\\upload')));

app.listen(3001, ()=> {
  console.log('Running ON PORT 3001');
});
