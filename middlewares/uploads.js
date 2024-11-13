const multer = require('multer');
const SFTPClient = require('ssh2-sftp-client');
const { Readable } = require('stream');
const uuid4 = require('uuid4');
const path = require('path');

const uploads = {
    UPLOAD_BREAD_IMG_MIDDLEWARE: () => {
        const upload = multer({
            storage: multer.memoryStorage(),
            limits: { fileSize: 100 * 1024 * 1024 },
        });

        return async (req, res, next) => {
            await upload.fields([
                { name: 'b_img_name1', maxCount: 1 },
                { name: 'b_img_name2', maxCount: 1 },
                { name: 'b_img_name3', maxCount: 1 },
                { name: 'b_img_name4', maxCount: 1 },
                { name: 'b_img_name5', maxCount: 1 },
                { name: 'b_img_name6', maxCount: 1 },
                { name: 'b_img_name7', maxCount: 1 },
                { name: 'b_img_name8', maxCount: 1 },
            ])(req, res, async (err) => {
                if (err) return next(err);

                const sftp = new SFTPClient();

                try {
                    await sftp.connect({
                        host: process.env.SFTP_HOST,
                        port: process.env.SFTP_PORT,
                        username: process.env.SFTP_USER,
                        password: process.env.SFTP_PASSWORD,
                    });

                    req.filePaths = [];

                    const fileFields = [
                        'b_img_name1', 'b_img_name2', 'b_img_name3', 'b_img_name4',
                        'b_img_name5', 'b_img_name6', 'b_img_name7', 'b_img_name8'
                    ];

                    for (const field of fileFields) {
                        const file = req.files[field]?.[0];
                        if (file) {
                            const uuid = uuid4();
                            const extName = path.extname(file.originalname);
                            const remoteFileName = `${uuid}${extName}`;
                            const remoteFilePath = `/home/bread/${remoteFileName}`;

                            // Buffer를 사용하여 파일을 SFTP 서버로 전송
                            await sftp.put(file.buffer, remoteFilePath);

                            // 각 파일의 URL 형식 경로를 저장
                            const fileUrl = `http://breadcloud.ddns.net/bread/${remoteFileName}`;
                            req.filePaths.push({ field, url: fileUrl });
                        }  else if (req.body[`existing_${field}`]) {
                            req.filePaths.push({ field, url: req.body[`existing_${field}`] });
                        }
                    }

                    await sftp.end();
                    next();
                } catch (sftpErr) {
                    await sftp.end();
                    return next(sftpErr);
                }
            });
        };
    },

    UPLOAD_BREAD_DETAIL_IMG : () => {
        const upload = multer({
            storage: multer.memoryStorage(),
            limits: { fileSize: 100 * 1024 * 1024 },
        });

        return async (req, res, next) => {
            await upload.single('upload')(req, res, async (err) => {
                if (err) return next(err);

                const sftp = new SFTPClient();

                try {
                    await sftp.connect({
                        host: process.env.SFTP_HOST,
                        port: 22,
                        username: process.env.SFTP_USER,
                        password: process.env.SFTP_PASSWORD,
                    });

                    if (req.file) {
                        const uuid = uuid4();
                        const extName = path.extname(req.file.originalname);
                        const remoteFileName = `${uuid}${extName}`;
                        const remoteFilePath = `/home/bread/${remoteFileName}`;

                        // Buffer를 사용하여 파일을 SFTP 서버로 전송
                        await sftp.put(req.file.buffer, remoteFilePath);

                        // 파일의 URL 형식 경로를 저장
                        req.filePath = `http://breadcloud.ddns.net/bread/${remoteFileName}`;
                    }

                    await sftp.end();
                    next();
                } catch (sftpErr) {
                    await sftp.end();
                    return next(sftpErr);
                }
            });
        };
    },

    UPLOAD_ATTACH_FILE : () => {
        const upload = multer({
            storage: multer.memoryStorage(),
            limits: { fileSize: 100 * 1024 * 1024 },
        });

        return async (req, res, next) => {
            await upload.array('attach_files', 2)(req, res, async (err) => {
                if (err) {
                    console.error("Multer error:", err);
                    return next(err);
                }


                const sftp = new SFTPClient();

                try {
                    console.log("Connecting to SFTP...");
                    await sftp.connect({
                        host: process.env.SFTP_HOST,
                        port: 22,
                        username: process.env.SFTP_USER,
                        password: process.env.SFTP_PASSWORD,
                    });
                    req.filePaths = [];

                    if (req.files && req.files.length > 0) {
                        console.log("Uploading files to SFTP...");
                        for (const file of req.files) {
                            const uuid = uuid4();
                            const extName = path.extname(file.originalname);
                            const remoteFileName = `${uuid}${extName}`;
                            const remoteFilePath = `/home/board/${remoteFileName}`;

                            await sftp.put(file.buffer, remoteFilePath);
                            console.log(`File uploaded to: ${remoteFilePath}`);

                            req.filePaths.push(`http://breadcloud.ddns.net/board/${remoteFileName}`);
                        }
                    }
                    await sftp.end();
                    console.log("SFTP connection closed.");
                    next();
                } catch (sftpErr) {
                    console.error("SFTP error:", sftpErr);
                    await sftp.end();
                    return next(sftpErr);
                }
            });
        };
    }, 
    CHAT_IMG_UPLOAD: () => {
        const upload = multer({
            storage: multer.memoryStorage(),
            limits: { fileSize: 100 * 1024 * 1024 },
        });
    
        return async (req, res, next) => {
            await upload.single('img')(req, res, async (err) => {
                if (err) {
                    console.error("Multer error:", err);
                    return next(err);
                }
    
                const sftp = new SFTPClient();
    
                try {
                    console.log("Connecting to SFTP...");
                    await sftp.connect({
                        host: process.env.SFTP_HOST,
                        port: 22,
                        username: process.env.SFTP_USER,
                        password: process.env.SFTP_PASSWORD,
                    });
    
                    // 단일 파일 업로드를 위해 req.file로 접근
                    if (req.file) {
                        const extName = Date.now() + path.extname(req.file.originalname);
                        // const remoteFileName = `${uuid}${extName}`;
                        const remoteFilePath = `/home/chat/${extName}`;
    
                        // 파일을 SFTP 서버로 업로드
                        await sftp.put(req.file.buffer, remoteFilePath);
                        console.log(`File uploaded to: ${remoteFilePath}`);
    
                        // 파일 URL을 req.filePaths에 저장
                        req.filePath = `http://breadcloud.ddns.net/chat/${extName}`;
                    }
    
                    await sftp.end();
                    console.log("SFTP connection closed.");
                    next();
                } catch (sftpErr) {
                    console.error("SFTP error:", sftpErr);
                    await sftp.end();
                    return next(sftpErr);
                }
            });
        };
    },
};



module.exports = uploads;