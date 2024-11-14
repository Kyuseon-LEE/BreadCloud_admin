const CLASS_NAME = '[announcementService]';
const announcementDao = require('./announcementDao');
const statusConfig = require("../../config/statusConfig");

const announcementService = {

    writeConfirm: async (req) => {
        console.log(CLASS_NAME.concat('writeConfirm()'));

        let post = req.body
        let state = [
            post.bd_title,
            post.bd_body,
            post.bd_prefix,
            req.filePaths[0] ? req.filePaths[0] : null,
            req.filePaths[1] ? req.filePaths[1] : null
        ];
        console.log('state ==>', state);

        try {
            return await announcementDao.insertNewBoard(state);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }

    },
    modifyConfirm: async (req) => {
        console.log(CLASS_NAME.concat('modifyConfirm()'));

        let post = req.body
        let state = [
            post.bd_title,
            post.bd_body,
            req.filePaths[0] ? req.filePaths[0] : null,
            req.filePaths[1] ? req.filePaths[1] : null,
            post.bd_no,
        ];
        console.log('state ==>', state);

        try {
            return await announcementDao.updateBoard(state);

        } catch (err) {
            return statusConfig.DB_ERROR;

        }

    },

    getAllAnnouncement: async (req) => {
        console.log(CLASS_NAME.concat('getAllAnnouncement()'));

        const { itemsPerPage = 10, currentPage = 1 } = req.query;
        const offset = (currentPage - 1) * itemsPerPage;


        try {
            const announcements = await announcementDao.selectAllAnnouncement(itemsPerPage, offset);
            const announcementCount = await announcementDao.selectAllAnnouncementCount();

            return { announcements, announcementCount };

        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;
        }
    },

    getAnnounceDetail: async (req) => {
        console.log(CLASS_NAME.concat('getAnnounceDetail()'));

        let bd_no = req.query.bd_no;
        console.log('bd_no ==>', bd_no)
        try {
            return await announcementDao.selectAnnouncement(bd_no);

        } catch (err) {
            console.log(CLASS_NAME.concat(err));
            return err;

        }

    },

    getSearchAnnouncement: async (req) => {
        console.log(CLASS_NAME.concat('getSearchAnnouncement()'));

        let bd_title = `%${req.query.searchItem}%`;

        try {
            return await announcementDao.selectAnnouncementByBdTitle(bd_title);

        } catch (err) {
            console.log(err);
            return err;

        }

    },
    deleteConfirm: async (req) => {
        console.log(CLASS_NAME.concat('deleteConfirm()'));

        try {
            let state = [req.body.bd_no];
            return await announcementDao.deleteBoardByBdNo(state);
        } catch (err) {
            console.log(err);
            throw err;
        }
    }
}

module.exports = announcementService;