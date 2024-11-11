const CLASS_NAME = '[memberController]';
const memberService = require('./memberService');
const statusConfig = require('../../config/statusConfig');

const memberController = {
    signup: async (req, res) => {
        console.log(CLASS_NAME.concat('signup()'));
        let selectData = await memberService.getPartAndPositionData();

        res.render('member/signup', {selectData: selectData});
    },

    signupConfirm: async (req, res) => {
        console.log(CLASS_NAME.concat('signupConfirm()'));

        let result = await memberService.signupConfirm(req);
        console.log('result ==>', result);
        if (result === statusConfig.DB_ERROR) {
            res.render('member/fail');

        } else if (result === statusConfig.EXIST_ID) {
            res.render('member/fail');

        } else if (result === statusConfig.JOIN_SUCCESS) {
            res.render('member/success');

        } else {
            res.render('member/fail')
        }
    },

    login: (req, res) => {
        console.log(CLASS_NAME.concat('login()'));

        res.render('member/login');
    },

    logout: (req, res, next) => {
        console.log(CLASS_NAME.concat('logout()'));

        req.logout((err) => {
            if (err) {
                return next(err);
            }

            req.session.destroy((err) => {
                if (err) {
                    return next(err);
                }
                res.redirect('/');
            });
        });

    },
    adminManagement: async (req, res) => {
        console.log(CLASS_NAME.concat('management'));
        res.render('member/admin_management');
    },

    getAdminCount: async (req, res) => {
        console.log(CLASS_NAME.concat('getAdminCount()'));

        let adminCount = await memberService.getAdminCount();
        if (adminCount === statusConfig.DB_ERROR)
            res.render('error/error');

        else
            res.json({ adminCount });

    },

    managementPage: async (req, res) => {
        console.log(CLASS_NAME.concat('managementPage'));

        let data = await memberService.managementPage(req);

        res.json(data);

    },

    getMetadata: async (req, res) => {
        console.log(CLASS_NAME.concat('getMetaData()'));

        let metadata = await memberService.getMetadata();
        if (metadata === statusConfig.DB_ERROR)
            res.json({message: 'error'});
        else
            res.json({ metadata });

    },

    updatePart: async (req, res) => {
        console.log(CLASS_NAME.concat('updatePart'));

        let result = await memberService.updatePart(req);
        if (result > 0)
            res.send('SUCCESS');

        else
            res.send('DB_ERROR');

    },
    updatePosition: async (req, res) => {
        console.log(CLASS_NAME.concat('updatePosition'));

        let result = await memberService.updatePosition(req);
        if (result > 0)
            res.send('SUCCESS');

        else
            res.send('DB_ERROR');

    },
    updateStatus: async (req, res) => {
        console.log(CLASS_NAME.concat('updateStatus'));

        let result = await memberService.updateStatus(req);
        if (result > 0)
            res.send('SUCCESS');

        else
            res.send('DB_ERROR');

    },

    gradeList: (req, res) => {
        console.log(CLASS_NAME.concat('grade()'));

        memberService.getMemberGradeList()
            .then(result => {
                res.render('member/grade_list', {grades: result});

            })
            .catch(err => {
                res.render('error/error');

            });
    },

    gradeAddPage: (req, res) => {
        console.log(CLASS_NAME.concat('gradeAddConfirm()'));

        res.render('member/grade_add');

    },

    gradeAddConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('gradeAddConfirm()'));

        memberService.gradeAddConfirm(req)
            .then(result => {
                res.render('member/grade_add_success');

            })
            .catch(err => {
                res.render('member/grade_add_fail');

            });
    },

    gradeModifyPage: (req, res) => {
        console.log(CLASS_NAME.concat('gradeModifyPage()'));

        memberService.getGradeData(req)
            .then(result => {
                res.render('member/grade_modify', {grade: result});

            })
            .catch(err => {
                res.render('error/error');

            });
    },

    gradeModifyConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('gradeModifyConfirm()'));

        memberService.gradeModifyConfirm(req)
            .then(result => {
                res.render('member/grade_modify_success');

            })
            .catch(err => {
                res.render('member/grade_modify_fail');

            });
    },

    gradeDeleteConfirm: (req, res) => {
        console.log(CLASS_NAME.concat('gradeDeleteConfirm()'));

         memberService.gradeDeleteConfirm(req)
            .then(result => {
                res.json({message: 'SUCCESS'});

            })
            .catch(err => {
                res.json({message: 'FAIL'});
            });
    },

    userManagement: (req, res) => {
        console.log(CLASS_NAME.concat('userManagement()'));

        res.render('member/user_management');


    },

    getUserList: (req, res) => {
        console.log(CLASS_NAME.concat('getUserList()'));

        memberService.getAllUserList(req)
            .then(result => {
                if (result)
                    res.json(result);

                else
                    res.json({message: 'ERROR'});

            })
            .catch(err => {
                res.json({message: 'ERROR'});
            })
    }

}

module.exports = memberController;