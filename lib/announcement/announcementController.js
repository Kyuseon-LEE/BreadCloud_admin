const CLASS_NAME = '[announcementController]';
const announcementService = require('./announcementService');

const announcementController = {

    // 공지사항 리스트
    list: (req, res) => {
        console.log(CLASS_NAME.concat('list()'));

        res.render('announcement/announcement_list');

    },
    // 공지사항 등록
    write: (req, res) => {
        console.log(CLASS_NAME.concat('write()'));

        res.render('announcement/announcement_write');
    },

    writeConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('writeConfirm()'));

        let result = await announcementService.writeConfirm(req);

        if (result > 0)
            res.render('announcement/write_success');

        else
            res.render('announcement/write_fail');

    },
    modify: (req, res) => {
        console.log(CLASS_NAME.concat('modify()'));

        announcementService.getAnnounceDetail(req)
            .then(result => {
                res.render('announcement/announcement_modify', {board: result})

            })
            .catch(err => {
                console.log(err);
                res.render('error/error');

            });
    },
    modifyConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('modifyConfirm()'));

        let result = await announcementService.modifyConfirm(req);

        if (result > 0)
            res.render('announcement/modify_success');

        else
            res.render('announcement/modify_fail');

    },


    getList: (req, res) => {

        console.log(CLASS_NAME.concat('getList()'));

        announcementService.getAllAnnouncement(req)
            .then(announcements => {
                if (announcements)
                    res.json(announcements);

                else
                    res.json({message: 'NO_DATA'});

            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});

            });
    },

    detail: (req, res) => {
        console.log(CLASS_NAME.concat('detail()'));

        announcementService.getAnnounceDetail(req)
            .then(announcement => {
                if (announcement) {
                    console.log(announcement)
                    res.render('announcement/announcement_detail', {announcement: announcement});
                }
                else
                    res.render('error/error');
            });
    },

    search: (req, res) => {
        console.log(CLASS_NAME.concat('search()'));

        announcementService.getSearchAnnouncement(req)
            .then(announcements => {
                if (announcements)
                    res.json(announcements);

                else
                    res.json({message: 'NO_DATA'});
            });
    },

    delete: (req, res) => {
        console.log(CLASS_NAME.concat('delete()'));

        announcementService.deleteConfirm(req)
            .then(result => {
                if (result > 0)
                    res.json({message: 'SUCCESS'});

                else
                    res.json({message: 'ERROR'});

            })
            .catch(err => {
                res.json({message: 'DB_ERROR'});

            });
    }
}

module.exports = announcementController;