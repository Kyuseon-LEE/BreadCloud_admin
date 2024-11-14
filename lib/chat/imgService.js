const multer = require('multer')
const path = require('path');

// 저장경로와 파일명 설정
const storage = multer.diskStorage({
    destination: function (req, res, cb) {
        cb(null, path.join(__dirname, '../../public/messageImg'));
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));  // 파일 이름을 현재 시간으로 설정
    }
});

// 파일 필터: 이미지만 업로드 가능하도록 설정
const fileFilter = (req, file, cb) => {
    const allowType = ['image/jpeg', 'image/png', 'image/gif'];
    if(allowType.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invail file type. Only JPEG, PNG, GIF are allowed'), false);
    }
};

const upload = multer({
    storage : storage,
    fileFilter: fileFilter,
    limits: {fileSize: 1024 * 1024}
});

module.exports = upload;

